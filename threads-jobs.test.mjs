// Uji cepat filter deteksi lowongan (tanpa memanggil API).
import { isJobPost } from './threads-jobs.mjs';

const cases = [
  ['HIRING - Remote Frontend Developer. Send CV to hr@company.com', true],
  ['Lowongan kerja remote untuk React Native developer, fulltime', true],
  ['loker WFH admin sosial media, gaji 4jt', true],
  ['We are hiring! Remote backend engineer, Golang. Apply now', true],
  ['Dibutuhkan programmer remote, kualifikasi minimal 2 tahun', true],
  ['Open recruitment remote content writer, kirim CV ke email', true],
  ['Remote Node.js engineer, salary 15-20jt, full-time. Requirements: 3y exp', true],
  ['Dicari desainer grafis WFH, part time, benefit menarik', true],
  ['cari kerja remote dong, ada info?', false],
  ['open to work, remote frontend 3 tahun pengalaman', false],
  ['lagi nganggur nih pengen kerja remote', false],
  ['enak banget ya kerja remote sambil ngopi', false],
  ['hiring barista untuk cafe di jakarta selatan', false],
  ['remote control tv ku rusak', false],
  ['kerja dari rumah itu bikin males mandi', false],
  ['butuh kerja remote banget, tolong info dong', false],
];

let pass = 0;
for (const [text, expected] of cases) {
  const got = isJobPost(text);
  const ok = got === expected;
  if (ok) pass++;
  console.log(`${ok ? 'OK  ' : 'GAGAL'} (harap ${expected}, dapat ${got})  ${text.slice(0, 55)}`);
}
console.log(`\n${pass}/${cases.length} lolos`);
process.exitCode = pass === cases.length ? 0 : 1;
