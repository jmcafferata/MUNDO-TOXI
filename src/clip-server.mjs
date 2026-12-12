import { timingSafeEqual } from 'node:crypto';

// Recortes de video para el equipo: crea un clip en Mux (asset nuevo con MP4 descargable),
// informa cuándo está listo y lo borra una vez descargado.
// Requiere MUX_TOKEN_ID, MUX_TOKEN_SECRET y CLIP_ADMIN_KEY (clave que se manda en x-clip-key).
const MUX_API = 'https://api.mux.com/video/v1';
const CLIP_TAG = 'toxi-clip';
const ID_PATTERN = /^[A-Za-z0-9]{10,100}$/;

function authorized(req) {
  const expected = process.env.CLIP_ADMIN_KEY;
  const received = req.headers['x-clip-key'];
  if (!expected || typeof received !== 'string') return false;
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function mux(method, path, body) {
  const { MUX_TOKEN_ID, MUX_TOKEN_SECRET } = process.env;
  const response = await fetch(`${MUX_API}${path}`, {
    method,
    headers: {
      Authorization: `Basic ${Buffer.from(`${MUX_TOKEN_ID}:${MUX_TOKEN_SECRET}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data: data.data, error: data.error };
}

async function readClipAsset(assetId) {
  const asset = await mux('GET', `/assets/${assetId}`);
  if (!asset.ok || asset.data?.passthrough !== CLIP_TAG) return null;
  return asset.data;
}

async function createClip(req, res) {
  const { playbackId, start, end } = req.body || {};
  if (!ID_PATTERN.test(String(playbackId))) return res.status(400).json({ error: 'Video inválido' });
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) {
    return res.status(400).json({ error: 'Los tiempos IN/OUT no son válidos' });
  }

  const source = await mux('GET', `/playback-ids/${playbackId}`);
  const sourceAssetId = source.data?.object?.id;
  if (!source.ok || source.data?.object?.type !== 'asset' || !sourceAssetId) {
    return res.status(404).json({ error: 'No se encontró el video en Mux' });
  }

  const sourceAsset = await mux('GET', `/assets/${sourceAssetId}`);
  const videoTitle = typeof sourceAsset.data?.meta?.title === 'string'
    ? sourceAsset.data.meta.title.trim()
    : '';

  const clip = await mux('POST', '/assets', {
    inputs: [{ url: `mux://assets/${sourceAssetId}`, start_time: start, end_time: end }],
    playback_policies: ['public'],
    video_quality: 'basic',
    static_renditions: [{ resolution: 'highest' }],
    passthrough: CLIP_TAG,
    meta: { title: videoTitle ? `${videoTitle} - Recorte` : 'Recorte TOXI' },
  });
  if (!clip.ok) {
    console.error('Mux clip creation failed:', clip.status, clip.error);
    return res.status(502).json({ error: clip.error?.messages?.[0] || 'Mux no pudo crear el recorte' });
  }
  return res.status(200).json({ assetId: clip.data.id, title: videoTitle });
}

async function clipStatus(assetId, res) {
  const asset = await readClipAsset(assetId);
  if (!asset) return res.status(404).json({ error: 'Recorte no encontrado' });
  if (asset.status === 'errored') return res.status(200).json({ status: 'errored' });

  const file = asset.static_renditions?.files?.find(f => f.ext === 'mp4');
  if (file?.status === 'errored') return res.status(200).json({ status: 'errored' });
  const playbackId = asset.playback_ids?.[0]?.id;
  if (file?.status === 'ready' && playbackId) {
    return res.status(200).json({ status: 'ready', url: `https://stream.mux.com/${playbackId}/${file.name}` });
  }
  return res.status(200).json({ status: 'preparing' });
}

async function deleteClip(assetId, res) {
  if (!(await readClipAsset(assetId))) return res.status(404).json({ error: 'Recorte no encontrado' });
  const result = await mux('DELETE', `/assets/${assetId}`);
  return res.status(result.ok ? 200 : 502).json({ ok: result.ok });
}

export async function handleClip(req, res) {
  if (!process.env.MUX_TOKEN_ID || !process.env.MUX_TOKEN_SECRET || !process.env.CLIP_ADMIN_KEY) {
    console.error('Missing MUX_TOKEN_ID, MUX_TOKEN_SECRET or CLIP_ADMIN_KEY environment variables');
    return res.status(500).json({ error: 'Error de configuración del servidor' });
  }
  if (!authorized(req)) return res.status(401).json({ error: 'Clave incorrecta' });

  try {
    if (req.method === 'POST') return await createClip(req, res);
    if (req.method === 'GET' || req.method === 'DELETE') {
      const assetId = String(req.query?.assetId || '');
      if (!ID_PATTERN.test(assetId)) return res.status(400).json({ error: 'Recorte inválido' });
      return req.method === 'GET' ? await clipStatus(assetId, res) : await deleteClip(assetId, res);
    }
    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (error) {
    console.error('Clip endpoint error:', error);
    return res.status(500).json({ error: 'No se pudo procesar el recorte' });
  }
}
