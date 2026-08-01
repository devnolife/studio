#!/usr/bin/env node
// Cetak URL otorisasi Threads untuk mendapat token dengan scope LENGKAP,
// lalu tukar `code` hasil redirect menjadi access token.
//
// Dipakai kalau tombol "Generate access token" di App Dashboard tidak memadai.
// Butuh Redirect Callback URL yang sudah terdaftar di app.
//
//   node threads-oauth.mjs url   https://situs-kamu.com/callback
//   node threads-oauth.mjs token https://situs-kamu.com/callback <CODE>
//
// .env: THREADS_APP_ID, THREADS_APP_SECRET

const APP_ID = process.env.THREADS_APP_ID;
const APP_SECRET = process.env.THREADS_APP_SECRET;

const SCOPES = [
  'threads_basic',
  'threads_content_publish',
  'threads_delete',
  'threads_keyword_search',
  'threads_manage_insights',
  'threads_manage_mentions',
  'threads_manage_replies',
  'threads_read_replies',
].join(',');

const [cmd, redirectUri, code] = process.argv.slice(2);

function needAppId() {
  if (!APP_ID) {
    console.error('THREADS_APP_ID belum diisi di .env (App Dashboard > App settings > Basic > App ID).');
    process.exit(1);
  }
}

if (cmd === 'url') {
  needAppId();
  if (!redirectUri) {
    console.error('Pemakaian: node --env-file=.env threads-oauth.mjs url <REDIRECT_URI>');
    process.exit(1);
  }

  const url = new URL('https://threads.net/oauth/authorize');
  url.searchParams.set('client_id', APP_ID);
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('scope', SCOPES);
  url.searchParams.set('response_type', 'code');

  console.log('Buka URL ini di browser, setujui semua izin:\n');
  console.log(url.toString());
  console.log('\nSetelah redirect, salin nilai ?code=... dari address bar lalu jalankan:');
  console.log(`  node --env-file=.env threads-oauth.mjs token ${redirectUri} <CODE>`);
} else if (cmd === 'token') {
  needAppId();
  if (!redirectUri || !code) {
    console.error('Pemakaian: node --env-file=.env threads-oauth.mjs token <REDIRECT_URI> <CODE>');
    process.exit(1);
  }
  if (!APP_SECRET) {
    console.error('THREADS_APP_SECRET belum diisi di .env.');
    process.exit(1);
  }

  const res = await fetch('https://graph.threads.net/oauth/access_token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', connection: 'close' },
    body: new URLSearchParams({
      client_id: APP_ID,
      client_secret: APP_SECRET,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
      // Threads mengembalikan code dengan akhiran #_ yang harus dibuang.
      code: code.replace(/#_$/, ''),
    }),
  });

  const body = await res.json();
  if (!res.ok) {
    console.error(`Gagal: ${body.error_message ?? body.error?.message ?? JSON.stringify(body)}`);
    process.exitCode = 1;
  } else {
    console.log('Token didapat. Pasang dengan:\n');
    console.log(`  node threads-set-token.mjs ${body.access_token}`);
  }
} else {
  console.log('Perintah: url <REDIRECT_URI> | token <REDIRECT_URI> <CODE>');
  process.exitCode = cmd ? 1 : 0;
}
