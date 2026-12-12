import test from 'node:test';
import assert from 'node:assert/strict';
import nodemailer from 'nodemailer';
import handler from '../api/signup.mjs';

function resMock() {
  return {
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

function request(body) {
  return {
    method: 'POST',
    query: { kind: 'tareas' },
    headers: { origin: 'https://www.toxi.media', 'x-vercel-forwarded-for': '192.0.2.1' },
    body,
  };
}

test('preserves signup and university routing alongside tareas', async () => {
  for (const kind of [undefined, 'university']) {
    const req = request({});
    req.query = { kind };
    const res = resMock();
    await handler(req, res);
    assert.equal(res.statusCode, 400);
    assert.deepEqual(res.body, { error: 'Dirección de email inválida' });
  }
  const res = resMock();
  await handler({ method: 'GET' }, res);
  assert.equal(res.statusCode, 405);
});

test('validates submissions before contacting services', async () => {
  for (const body of [
    { project: 'unknown', email: 'person@example.com', result: 'Resultado' },
    { project: 'mers', email: 'person@example.com', result: '   ' },
    { project: 'advoluta', email: 'invalid', result: 'Resultado' },
    { project: 'advoluta', email: 'person@example.com', result: '   ' },
    { project: 'advoluta', email: 'person@example.com', result: 'x'.repeat(5001) },
    { project: 'advoluta', email: 'person@example.com', result: 'Resultado', website: 'spam' },
  ]) {
    const res = resMock();
    await handler(request(body), res);
    assert.equal(res.statusCode, 400);
  }
  const res = resMock();
  const req = request({});
  req.headers.origin = 'https://other.example';
  await handler(req, res);
  assert.equal(res.statusCode, 403);
});

test('sends the result to the admin with the submitter as reply-to', async () => {
  const keys = ['ZOHO_EMAIL', 'ZOHO_PASSWORD', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'];
  const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  const oldFetch = globalThis.fetch;
  const oldCreateTransport = nodemailer.createTransport;
  Object.assign(process.env, {
    ZOHO_EMAIL: 'sender@example.com',
    ZOHO_PASSWORD: 'test',
    UPSTASH_REDIS_REST_URL: 'https://redis.example.com',
    UPSTASH_REDIS_REST_TOKEN: 'test',
  });
  let message;
  globalThis.fetch = async () => new Response(JSON.stringify([{ result: 1 }]), {
    status: 200, headers: { 'Content-Type': 'application/json' },
  });
  nodemailer.createTransport = () => ({ sendMail: async mail => { message = mail; } });
  try {
    for (const [project, subject] of [
      ['advoluta', 'Resultado de tarea #1: vender Advoluta'],
      ['mers', 'Resultado de tarea #2: vender charla MERS con Alfredo Cafferata'],
    ]) {
      const res = resMock();
      await handler(request({
        project,
        email: ' person@example.com ',
        result: ' Propuesta y contacto ',
      }), res);
      assert.equal(res.statusCode, 200);
      assert.equal(message.to, 'admin@toxi.media');
      assert.equal(message.replyTo, 'person@example.com');
      assert.equal(message.subject, subject);
      assert.match(message.text, /Propuesta y contacto/);
      assert.match(message.text, /Entrega recibida: \d{4}-\d{2}-\d{2}T/);
    }

    nodemailer.createTransport = () => ({ sendMail: async () => { throw new Error('SMTP failed'); } });
    const failed = resMock();
    await handler(request({ project: 'advoluta', email: 'person@example.com', result: 'Resultado' }), failed);
    assert.equal(failed.statusCode, 500);
    assert.ok(failed.body.error);
  } finally {
    globalThis.fetch = oldFetch;
    nodemailer.createTransport = oldCreateTransport;
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});
