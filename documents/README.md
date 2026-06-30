# Studio — Workspace

Persiapan kerja & latihan ngoding.

## Struktur

| Path                                   | Isi                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------ |
| `practice/`                            | **Ruang latihan logika** — tempel soal HackerRank, kerjakan, minta hint (bukan jawaban). |
| `codeforge/`                           | Platform latihan full-stack (Laravel + React + auto-grader Python/PHP).               |
| `docs/`                                | Catatan & dokumen lamaran (resume md, survey, desain, lamaran).                        |
| `index.html` + `1-4.mp4` + `4-1.mp4`   | Halaman portfolio + video.                                                             |
| `persiapan-test.html`                  | Materi persiapan tes (Python) — sumber soal CodeForge.                                 |
| `bootcamp-php.html`                    | Materi PHP — sumber soal CodeForge.                                                    |
| `resume.html`, `resume.pdf`, `foto.jpeg` | Berkas resume.                                                                       |

## Mulai cepat

**Latihan logika (mentor cuma kasih hint, bukan jawaban):**

```powershell
cd practice
.\new.ps1 nama-soal      # lalu isi problem.md, input.txt, expected.txt
.\run.ps1 nama-soal      # PASS / FAIL + diff
```

Aturan mentoring lengkap: [practice/README.md](practice/README.md).

**Jalankan CodeForge:**

```powershell
cd codeforge/backend;  php artisan serve --port=8800   # backend
cd codeforge/frontend; npm run dev                     # frontend -> http://localhost:5180
```

Detail: [codeforge/README.md](codeforge/README.md).

## Catatan

- `foto.jpeg` belum dirujuk file mana pun (kemungkinan aset resume yang belum dipasang).
