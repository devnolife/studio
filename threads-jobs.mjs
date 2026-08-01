#!/usr/bin/env node
// Pemindai lowongan kerja remote dari Threads.
//
//   node --env-file=.env threads-jobs.mjs            # target default 200 loker
//   node --env-file=.env threads-jobs.mjs 300        # target lain
//
// Butuh scope threads_keyword_search pada token (regenerate token setelah
// permission ditambahkan di App Dashboard).

import { writeFileSync } from 'node:fs';
import { call, requireToken, tokenInfo } from './threads-api.mjs';

// Modul ini juga diimpor oleh test, jadi efek samping hanya jalan saat
// dieksekusi langsung sebagai script.
const isMain = process.argv[1]?.endsWith('threads-jobs.mjs');

if (isMain) requireToken();

const TARGET = Number(process.argv[2] ?? 200);

// Kata kunci dipilih supaya menjaring post lowongan berbahasa Indonesia
// maupun Inggris. Tiap kunci dijalankan pada mode TOP dan RECENT.
const QUERIES = [
  'loker remote', 'lowongan remote', 'lowongan kerja remote', 'remote worker indonesia',
  'kerja remote', 'wfh permanent', 'lowongan wfh', 'loker wfh',
  'hiring remote', 'remote job', 'remote position', 'now hiring remote',
  'we are hiring remote', 'remote frontend', 'remote backend', 'remote fullstack',
  'remote developer', 'remote engineer', 'remote react', 'remote nodejs',
  'remote golang', 'remote python', 'remote mobile developer', 'remote react native',
  'lowongan programmer', 'lowongan developer', 'loker programmer', 'loker IT remote',
  'freelance remote', 'kontrak remote', 'remote fulltime', 'open recruitment remote',
];

// Sinyal perekrutan. Sengaja tidak memakai kata lemah seperti "kerja", "job",
// atau "karir" karena sering muncul di post curhat biasa ("enak kerja remote").
const HIRING = /\b(hiring|rekrut|recruit(ment)?|lowongan|loker|dibutuhkan|dicari|vacanc(y|ies)|job (opening|vacancy|vacancies)|opening(s)?|apply now|lamar|kualifikasi|qualification(s)?|requirement(s)?|(kirim|send|submit) (cv|resume|lamaran)|posisi|position(s)?|benefit|gaji|salary|full[- ]?time|part[- ]?time|kontrak|internship|magang)\b/i;
const REMOTE = /\b(remote|wfh|work from home|kerja dari rumah|anywhere|distributed)\b/i;
// Buang post yang cuma curhat / cari kerja, bukan menawarkan lowongan.
const SEEKING = /\b(cari kerja|butuh kerja|looking for (a )?(job|work)|open to work|need a job|lagi nganggur|nganggur|fresh graduate butuh|siapa tau ada info)\b/i;

const posts = new Map();

async function search(q, searchType) {
  let after;
  let pages = 0;

  while (posts.size < TARGET && pages < 5) {
    const params = {
      q,
      search_type: searchType,
      fields: 'id,text,permalink,username,timestamp',
      limit: 50,
    };
    if (after) params.after = after;

    let res;
    try {
      res = await call('/keyword_search', { params });
    } catch (err) {
      if (err.code === 10 || err.code === 100) throw err;
      console.warn(`  (lewati "${q}" ${searchType}: ${err.message})`);
      return;
    }

    for (const p of res.data ?? []) {
      if (!p.text || posts.has(p.id)) continue;
      posts.set(p.id, p);
    }

    after = res.paging?.cursors?.after;
    if (!after || !(res.data ?? []).length) break;
    pages++;
  }
}

export function isJobPost(text) {
  if (SEEKING.test(text)) return false;
  return HIRING.test(text) && REMOTE.test(text);
}

async function main() {
  const info = await tokenInfo();
  const scopes = info.scopes ?? [];
  if (!scopes.includes('threads_keyword_search')) {
    console.error('Token belum punya scope "threads_keyword_search".');
    console.error(`Scope sekarang: ${scopes.join(', ') || '(kosong)'}`);
    console.error('\nPerbaikan: App Dashboard > Threads API > Generate access token,');
    console.error('centang threads_keyword_search, lalu ganti THREADS_ACCESS_TOKEN di .env.');
    process.exitCode = 1;
    return;
  }

  console.log(`Memindai ${QUERIES.length} kata kunci (target ${TARGET} post)...\n`);

  for (const q of QUERIES) {
    if (posts.size >= TARGET) break;
    for (const type of ['TOP', 'RECENT']) {
      if (posts.size >= TARGET) break;
      await search(q, type);
    }
    console.log(`  ${String(posts.size).padStart(4)} terkumpul  <- "${q}"`);
  }

  const jobs = [...posts.values()]
    .filter((p) => isJobPost(p.text))
    .sort((a, b) => new Date(b.timestamp ?? 0) - new Date(a.timestamp ?? 0));

  console.log(`\n${posts.size} post terkumpul, ${jobs.length} terdeteksi lowongan remote.\n`);

  jobs.forEach((p, i) => {
    const when = p.timestamp ? new Date(p.timestamp).toLocaleDateString('id-ID') : '-';
    const text = p.text.replace(/\s+/g, ' ').slice(0, 90);
    console.log(`${String(i + 1).padStart(3)}. [${when}] @${p.username ?? '-'}`);
    console.log(`     ${text}`);
    console.log(`     ${p.permalink ?? p.id}`);
  });

  const out = 'threads-jobs.json';
  writeFileSync(out, JSON.stringify({ scannedAt: new Date().toISOString(), total: jobs.length, jobs }, null, 2));
  console.log(`\nDisimpan ke ${out}`);
}

if (isMain) {
  try {
    await main();
  } catch (err) {
    console.error(`Gagal: ${err.message}`);
    process.exitCode = 1;
  }
}
