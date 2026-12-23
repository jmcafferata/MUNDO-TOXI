#!/usr/bin/env node
// Usage: node mux-upload.mjs "<video path>" "<title>" [--env <path to mux.env>]
// Uploads a local video to Mux (public playback) and prints JSON: { assetId, playbackId, duration }.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const envIdx = args.indexOf('--env');
const envPath = envIdx >= 0 ? args.splice(envIdx, 2)[1] : 'C:\\Users\\JM\\Desktop\\FELIZ AÑO TOXI\\mux.env';
const [file, title] = args;
if (!file || !title || !existsSync(file)) {
  console.error('Usage: node mux-upload.mjs "<video path>" "<title>" [--env <mux.env>]');
  process.exit(1);
}

const env = { ...process.env };
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([^#=\s]+)\s*=\s*(.*)$/);
    if (m) env[m[1]] = m[2].trim().replace(/^"|"$/g, '');
  }
}
if (!env.MUX_TOKEN_ID || !env.MUX_TOKEN_SECRET) {
  console.error('Missing MUX_TOKEN_ID / MUX_TOKEN_SECRET');
  process.exit(1);
}

const auth = 'Basic ' + Buffer.from(`${env.MUX_TOKEN_ID}:${env.MUX_TOKEN_SECRET}`).toString('base64');
const api = async (path, init = {}) => {
  const res = await fetch(`https://api.mux.com/video/v1${path}`, {
    ...init,
    headers: { Authorization: auth, 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
  return (await res.json()).data;
};

const upload = await api('/uploads', {
  method: 'POST',
  body: JSON.stringify({
    cors_origin: '*',
    new_asset_settings: { playback_policies: ['public'], video_quality: 'basic', meta: { title } },
  }),
});

console.error(`Uploading ${(statSync(file).size / 1e6).toFixed(0)} MB...`);
const put = spawnSync('curl.exe', ['-sS', '--fail', '-X', 'PUT', '-T', file, upload.url], { stdio: ['ignore', 'ignore', 'inherit'] });
if (put.status !== 0) {
  console.error('Upload failed');
  process.exit(1);
}

let assetId;
for (let i = 0; i < 120 && !assetId; i++) {
  assetId = (await api(`/uploads/${upload.id}`)).asset_id;
  if (!assetId) await new Promise((r) => setTimeout(r, 5000));
}
let asset;
for (let i = 0; i < 360; i++) {
  asset = await api(`/assets/${assetId}`);
  if (asset.status !== 'preparing') break;
  await new Promise((r) => setTimeout(r, 10000));
}
if (asset.status !== 'ready') {
  console.error(`Asset status: ${asset.status}`);
  process.exit(1);
}
console.log(JSON.stringify({ assetId, playbackId: asset.playback_ids[0].id, duration: asset.duration }));
