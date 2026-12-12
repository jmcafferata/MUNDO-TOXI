import nodemailer from 'nodemailer';
import { Redis } from '@upstash/redis';

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const ALLOWED_HOSTS = ['toxi.media', 'www.toxi.media', 'localhost', '127.0.0.1'];
const TASK_SUBJECTS = new Map([
  ['advoluta', 'Resultado de tarea #1: vender Advoluta'],
  ['mers', 'Resultado de tarea #2: vender charla MERS con Alfredo Cafferata'],
]);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  try {
    const source = req.headers.origin || req.headers.referer;
    if (!source || !ALLOWED_HOSTS.includes(new URL(source).hostname)) {
      return res.status(403).json({ error: 'Origen no permitido' });
    }
  } catch {
    return res.status(403).json({ error: 'Origen no permitido' });
  }

  const { project, email, result, website } = req.body || {};
  const subject = TASK_SUBJECTS.get(project);
  if (website) return res.status(400).json({ error: 'No se pudo procesar la entrega' });
  if (!subject || typeof email !== 'string' || typeof result !== 'string') {
    return res.status(400).json({ error: 'Datos de la entrega inválidos' });
  }
  const address = email.trim();
  const details = result.trim();
  if (address.length > 254 || !EMAIL_RE.test(address) || !details || details.length > 5000) {
    return res.status(400).json({ error: 'Ingresá un email válido y un resultado de hasta 5000 caracteres' });
  }

  const { ZOHO_EMAIL, ZOHO_PASSWORD, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (!ZOHO_EMAIL || !ZOHO_PASSWORD || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) {
    console.error('Missing ZOHO or UPSTASH environment variables for tareas');
    return res.status(500).json({ error: 'El servicio de entregas no está configurado. Escribinos a admin@toxi.media.' });
  }

  try {
    const redis = new Redis({ url: UPSTASH_REDIS_REST_URL, token: UPSTASH_REDIS_REST_TOKEN });
    const forwarded = req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || '';
    const ip = String(forwarded).split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
    const ipKey = `tareas:ip:${ip}`;
    const count = await redis.incr(ipKey);
    if (count === 1) await redis.expire(ipKey, 3600);
    if (count > 5) return res.status(429).json({ error: 'Demasiados intentos. Probá más tarde.' });
    const dayKey = `tareas:global:${new Date().toISOString().slice(0, 10)}`;
    const dailyCount = await redis.incr(dayKey);
    if (dailyCount === 1) await redis.expire(dayKey, 86400);
    if (dailyCount > 300) return res.status(429).json({ error: 'Servicio saturado. Probá más tarde.' });

    const transporter = nodemailer.createTransport({
      host: 'smtp.zoho.com',
      port: 465,
      secure: true,
      auth: { user: ZOHO_EMAIL, pass: ZOHO_PASSWORD },
    });
    await transporter.sendMail({
      from: `"TOXI Media" <${ZOHO_EMAIL}>`,
      to: 'admin@toxi.media',
      replyTo: address,
      subject,
      text: `Entrega recibida: ${new Date().toISOString()}\nEmail: ${address}\n\nResultado:\n${details}`,
    });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error al procesar entrega de tarea:', error);
    return res.status(500).json({ error: 'No pudimos enviar tu resultado. Intentá de nuevo o escribinos a admin@toxi.media.' });
  }
}
