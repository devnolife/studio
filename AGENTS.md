<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# studio — landing page "devnolife studio"

Next.js 16 + React 19 + TypeScript + Tailwind v3 (App Router). Kode di `src/`, dev di port 3001.
Sections: Navbar, Hero, Services, Process, Work, Faq, Cta, Footer. Data proyek/work-experience STATIS
di `src/lib/github.ts` (jangan fetch GitHub saat render — dulu bikin dev server freeze).

## Job apply SUDAH PINDAH
Semua berkas lamaran kerja (CV, resume, surat lamaran, profil copy-paste, berkas per-perusahaan,
persiapan interview/latihan logika, dan `portfolio-data/`) sudah dipindah ke project
`D:\devnolife\tools-ai-data\karirku` di folder `applications/`. Fakta portofolio + aturan
proposal/lamaran ada di `karirku/AGENTS.md`. Jangan buat ulang di sini.

Sistem Hunter (otomasi cari kerja) juga ada di `karirku` — `node hunter/run.js ...`, DB `data/hunter.db`.

## Aturan git
- JANGAN sertakan trailer "Co-authored-by: Copilot" di commit message — user tidak mau Copilot muncul di riwayat git.
