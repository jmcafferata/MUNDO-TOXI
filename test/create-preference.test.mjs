import test from 'node:test';
import assert from 'node:assert/strict';
import { Preference } from 'mercadopago';
import handler from '../api/create-preference.mjs';
import { findCreditPack } from '../src/credits-config.mjs';

function resMock() {
  return {
    status(value) { this.statusCode = value; return this; },
    json(value) { this.body = value; return this; },
  };
}

test('payment endpoint loads as ESM and preserves checkout responses', async (t) => {
  const oldToken = process.env.MP_ACCESS_TOKEN;
  const calls = [];
  t.mock.method(Preference.prototype, 'create', async ({ body }) => {
    calls.push(body);
    return { id: 'test-preference', init_point: 'https://www.mercadopago.com.ar/checkout/test' };
  });

  try {
    await t.test('rejects GET with JSON instead of failing at startup', async () => {
      const res = resMock();
      await handler({ method: 'GET' }, res);
      assert.equal(res.statusCode, 405);
      assert.deepEqual(res.body, { error: 'Method not allowed' });
    });

    await t.test('reports missing server credentials as JSON', async () => {
      delete process.env.MP_ACCESS_TOKEN;
      const res = resMock();
      await handler({ method: 'POST', body: {} }, res);
      assert.equal(res.statusCode, 500);
      assert.deepEqual(res.body, { error: 'MP_ACCESS_TOKEN missing on server' });
    });

    process.env.MP_ACCESS_TOKEN = 'test-token';

    for (const [title, price] of [['Pase diario TOXI', 100], ['Instalar App TOXI', 1000]]) {
      await t.test(`creates checkout for ${title}`, async () => {
        const res = resMock();
        const returnUrl = 'https://www.toxi.media/';
        await handler({
          method: 'POST',
          headers: { host: 'www.toxi.media' },
          body: { successUrl: returnUrl, failUrl: returnUrl, title, price },
        }, res);
        assert.equal(res.statusCode, 200);
        assert.deepEqual(res.body, {
          preferenceId: 'test-preference',
          initPoint: 'https://www.mercadopago.com.ar/checkout/test',
        });
        const preference = calls.at(-1);
        assert.deepEqual(preference.items, [{ title, quantity: 1, currency_id: 'ARS', unit_price: price }]);
        assert.deepEqual(preference.back_urls, { success: returnUrl, failure: returnUrl, pending: returnUrl });
      });
    }

    await t.test('uses shared ESM credit configuration for credit purchases', async () => {
      const res = resMock();
      const pack = findCreditPack('10');
      await handler({
        method: 'POST',
        headers: { host: 'www.toxi.media' },
        body: { purpose: 'creditos', pack: pack.id, returnPath: '/content' },
      }, res);
      assert.equal(res.statusCode, 200);
      assert.deepEqual(res.body, { initPoint: 'https://www.mercadopago.com.ar/checkout/test' });
      assert.equal(calls.at(-1).items[0].unit_price, pack.price);
      assert.match(calls.at(-1).external_reference, /^toxi_credits_10_/);
    });
  } finally {
    if (oldToken === undefined) delete process.env.MP_ACCESS_TOKEN;
    else process.env.MP_ACCESS_TOKEN = oldToken;
  }
});
