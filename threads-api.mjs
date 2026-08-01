// Helper bersama untuk Threads Graph API.
// Token dipakai langsung sebagai kredensial — tidak butuh OAuth/callback URL.

const BASE = 'https://graph.threads.net/v1.0';

export const TOKEN = process.env.THREADS_ACCESS_TOKEN;

export function requireToken() {
  if (!TOKEN) {
    console.error('THREADS_ACCESS_TOKEN belum diisi. Jalankan dengan: node --env-file=.env <script> <perintah>');
    process.exit(1);
  }
}

export async function call(path, { method = 'GET', params = {}, base = BASE } = {}) {
  const url = new URL(base + path);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  }
  url.searchParams.set('access_token', TOKEN);

  const res = await fetch(url, { method, headers: { connection: 'close' } });
  const raw = await res.text();

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    body = raw;
  }

  if (!res.ok) {
    const err = body?.error;
    const detail = err ? `${err.type ?? 'Error'} (code ${err.code}): ${err.message}` : raw;
    const error = new Error(`HTTP ${res.status} — ${detail}`);
    error.code = err?.code;
    throw error;
  }
  return body;
}

let cachedUserId = null;

export async function resolveUserId() {
  if (cachedUserId) return cachedUserId;
  cachedUserId = process.env.THREADS_USER_ID || (await call('/me', { params: { fields: 'id' } })).id;
  return cachedUserId;
}

// THREADS_USER_ID gampang tertukar dengan App ID; kalau ID dari .env ditolak,
// ambil ID asli lewat /me lalu ulangi sekali.
export async function withUserId(fn) {
  const configured = await resolveUserId();
  try {
    return await fn(configured);
  } catch (err) {
    if (err.code !== 100 || !process.env.THREADS_USER_ID) throw err;

    const actual = (await call('/me', { params: { fields: 'id' } })).id;
    if (actual === configured) throw err;

    console.warn(`Peringatan: THREADS_USER_ID di .env (${configured}) salah — ID yang benar ${actual}. Perbaiki agar tidak melambat.`);
    cachedUserId = actual;
    return fn(actual);
  }
}

export async function tokenInfo() {
  const { data } = await call('/debug_token', {
    params: { input_token: TOKEN },
  });
  return data;
}
