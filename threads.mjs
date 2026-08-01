#!/usr/bin/env node
// Threads API client (zero dependencies, Node 20+).
// Auth pakai access token yang sudah ada — TIDAK butuh callback URL / OAuth flow.
//
//   node --env-file=.env threads.mjs me
//   node --env-file=.env threads.mjs post "halo dari CLI"
//   node --env-file=.env threads.mjs list
//   node --env-file=.env threads.mjs exchange
//   node --env-file=.env threads.mjs refresh
//
// .env (sudah masuk .gitignore, aman dari commit):
//   THREADS_ACCESS_TOKEN=...
//   THREADS_USER_ID=...        (opsional, otomatis diambil dari /me)
//   THREADS_APP_SECRET=...     (hanya dipakai perintah `exchange`)

import { call, requireToken, resolveUserId, tokenInfo, withUserId } from './threads-api.mjs';

requireToken();

// Scope melekat pada token saat dibuat. Menambah permission di App Dashboard
// tidak mengubah token lama — token harus digenerate ulang.
const ALL_SCOPES = [
  'threads_basic',
  'threads_content_publish',
  'threads_delete',
  'threads_keyword_search',
  'threads_location_tagging',
  'threads_manage_insights',
  'threads_manage_mentions',
  'threads_manage_replies',
  'threads_profile_discovery',
  'threads_read_replies',
];

const commands = {
  async scopes() {
    const info = await tokenInfo();
    const have = info.scopes ?? [];
    const missing = ALL_SCOPES.filter((s) => !have.includes(s));

    console.log(`app     : ${info.application ?? '-'}`);
    console.log(`valid   : ${info.is_valid}`);
    if (info.expires_at) {
      console.log(`kedaluwarsa: ${new Date(info.expires_at * 1000).toLocaleString('id-ID')}`);
    }

    console.log(`\nDimiliki (${have.length}):`);
    for (const s of have) console.log(`  ada    ${s}`);

    if (!missing.length) return console.log('\nSemua scope tersedia.');

    console.log(`\nBelum ada (${missing.length}):`);
    for (const s of missing) console.log(`  kurang ${s}`);
    console.log('\nScope dikunci saat token dibuat. Generate token BARU di');
    console.log('App Dashboard > Use cases > Threads API > Generate access token,');
    console.log('centang scope yang kurang, lalu ganti THREADS_ACCESS_TOKEN di .env.');
    console.log('Catatan: perintah `refresh` hanya memperpanjang masa berlaku, scope tetap lama.');
  },

  async me() {
    const data = await call('/me', {
      params: { fields: 'id,username,name,threads_profile_picture_url,threads_biography' },
    });
    console.log('Token valid.\n');
    console.log(`  user id  : ${data.id}`);
    console.log(`  username : @${data.username ?? '-'}`);
    console.log(`  nama     : ${data.name ?? '-'}`);
    console.log(`  bio      : ${data.threads_biography ?? '-'}`);
    console.log('\nSimpan ke .env supaya request berikutnya lebih cepat:');
    console.log(`  THREADS_USER_ID=${data.id}`);
  },

  async post(...words) {
    const text = words.join(' ').trim();
    if (!text) throw new Error('Teks kosong. Contoh: node --env-file=.env threads.mjs post "halo"');
    if (text.length > 500) throw new Error(`Teks ${text.length} karakter, batas Threads 500.`);

    // Threads butuh 2 langkah: bikin container dulu, lalu publish.
    const container = await withUserId((id) =>
      call(`/${id}/threads`, { method: 'POST', params: { media_type: 'TEXT', text } }),
    );
    console.log(`container dibuat: ${container.id}`);

    const published = await call(`/${await resolveUserId()}/threads_publish`, {
      method: 'POST',
      params: { creation_id: container.id },
    });
    console.log(`terbit: ${published.id}`);

    const detail = await call(`/${published.id}`, { params: { fields: 'permalink' } });
    console.log(`link  : ${detail.permalink ?? '(belum tersedia)'}`);
  },

  async list(limit = '10') {
    const data = await withUserId((id) =>
      call(`/${id}/threads`, { params: { fields: 'id,text,permalink,timestamp', limit } }),
    );
    const posts = data.data ?? [];
    if (!posts.length) return console.log('Belum ada post.');
    for (const p of posts) {
      const when = p.timestamp ? new Date(p.timestamp).toLocaleString('id-ID') : '-';
      const text = (p.text ?? '(tanpa teks)').replace(/\s+/g, ' ').slice(0, 70);
      console.log(`  ${when}  ${text}`);
      console.log(`      ${p.permalink ?? p.id}`);
    }
  },

  // Token dari dashboard umumnya short-lived (1 jam). Tukar jadi 60 hari.
  async exchange() {
    const secret = process.env.THREADS_APP_SECRET;
    if (!secret) throw new Error('THREADS_APP_SECRET belum diisi di .env (ambil dari App settings > Basic).');

    let data;
    try {
      data = await call('/access_token', {
        base: 'https://graph.threads.net',
        params: { grant_type: 'th_exchange_token', client_secret: secret },
      });
    } catch (err) {
      // 452 di sini artinya token sudah long-lived, bukan token rusak.
      if (err.code === 452) {
        throw new Error('Token sepertinya sudah long-lived (60 hari), jadi tidak perlu ditukar. Pakai perintah `refresh` untuk memperpanjangnya.');
      }
      throw err;
    }

    const days = Math.round((data.expires_in ?? 0) / 86400);
    console.log(`Token panjang (berlaku ~${days} hari). Ganti nilai di .env:\n`);
    console.log(`THREADS_ACCESS_TOKEN=${data.access_token}`);
  },

  // Perpanjang token panjang (umur token harus >24 jam dan belum kedaluwarsa).
  async refresh() {
    const data = await call('/refresh_access_token', {
      base: 'https://graph.threads.net',
      params: { grant_type: 'th_refresh_token' },
    });
    const days = Math.round((data.expires_in ?? 0) / 86400);
    console.log(`Diperpanjang ~${days} hari. Ganti nilai di .env:\n`);
    console.log(`THREADS_ACCESS_TOKEN=${data.access_token}`);
  },
};

const [cmd, ...args] = process.argv.slice(2);
const run = commands[cmd];

if (!run) {
  console.log('Perintah: me | scopes | post "teks" | list [limit] | exchange | refresh');
  console.log('Contoh  : node --env-file=.env threads.mjs scopes');
  process.exit(cmd ? 1 : 0);
}

try {
  await run(...args);
} catch (err) {
  console.error(`Gagal: ${err.message}`);
  // process.exit() saat koneksi undici masih terbuka bikin crash libuv di Windows,
  // jadi set exit code lalu biarkan event loop selesai sendiri.
  process.exitCode = 1;
}
