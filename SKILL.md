---
name: hiro-motiongraphic-zip
description: Buat proyek video motion graphic portrait 9:16 (Remotion + React + TypeScript, 1080x1920, 30fps) dari prompt "Durasi / Format / FPS / Transcript" faster-whisper, lalu serahkan sebagai ZIP siap render. User merender sendiri di komputernya. Claude TIDAK me-render, TIDAK mengecek visual, TIDAK menggambar asset; hanya menyusun scene dari library asset yang sudah jadi. Panggil dengan durasi + transkrip.
---

# Hiro Motion Graphic — mode ZIP (hemat token)

## Prinsip
User merender sendiri. Tugas Claude: menyusun scene dari library, lalu mengirim ZIP. **Jangan** render, jangan mengambil screenshot, jangan menulis ulang asset, jangan membaca `src/kit/*`.

## Input (format prompt user)
```
Durasi : <detik atau MM:SS>
Format : 9:16 potrait
FPS    : 30 fps
Transcript : <teks faster-whisper bertimestamp>
```
Hanya itu yang dibutuhkan; langsung kerjakan tanpa bertanya. Format selalu 1080×1920, FPS 30.

## Langkah (urut, sesedikit mungkin tool call)

1. **Ambil kit** (satu kali):
```bash
git clone --depth 1 https://github.com/Yu1chiro/hiro-remotion-kit /home/claude/video && rm -rf /home/claude/video/.git
```
   Gagal (jaringan)? Beri tahu user dan minta unggah ZIP kit; jangan menulis ulang library.
2. **Baca hanya** `/home/claude/video/ASSET_INDEX.md`.
3. **Rencana**: tulis 1 baris tema (palet + metafora) dan 1 baris per scene: `mm:ss–mm:ss | asset+props | masuk/keluar`. Segmen satu ide digabung jadi satu scene. Tanpa minta persetujuan.
4. **Tulis 2 file saja** (sekali tulis, lengkap):
   - `src/data.ts`: `DURATION_SEC`, `TRANSCRIPT` (tempel transkrip user **apa adanya**, 1 segmen per baris, format `[0.00s -> 3.50s] teks`; ubah baris jika formatnya beda tapi isi teks tidak boleh berubah), `KEYWORDS` (kata kunci yang diaksen warna), `THEME`, `AUDIO = "narration.mp3"`.
   - `src/scenes.tsx`: ekspor `Scenes` berisi `<Scene i from dur enter exit>` per scene; scene terakhir `last`; `from/dur` memakai `sec(detik)`; total scene = `DURATION_SEC`.
   Jangan menyunting `Root.tsx`, `src/kit/*`.
5. **Kemas**: `cd /home/claude/video && zip -rq /mnt/user-data/outputs/video-project.zip . -x "node_modules/*" "out/*"` lalu `present_files`.
6. **Balas singkat** (lihat bawah).

## Aturan scene
- Subtitle sudah otomatis (`SubtitleTrack` di Root). Jangan membuat subtitle di scene. Zona subtitle y≈1330–1500: jangan taruh elemen penting di situ; zona aman y 120–1620, x 60–1020.
- Pakai asset/label/diagram dari kit; gerak = `progress` dari `prog(f, start, dur)`. Gambar komponen baru hanya bila tidak ada padanannya (flat SVG pendek, `useTheme()`).
- Visual harus menjelaskan makna kalimat (naik → rute/naik; terhubung → Arrow/FlowChain; perbandingan → Compare/Venn; data → BarChart/LineChart/Ring — hanya angka dari narasi).
- Dua scene berurutan tidak boleh sama pola masuk/keluar/layout. Variasikan `enter/exit` dan `bg`. Tiap scene ada ≥1 gerak bermakna; tanpa layar diam.
- **Nol emoji**, tanpa `Math.random` (pakai `rnd(i)`), tanpa progress bar durasi video, tanpa timer. Teks transkrip dipakai apa adanya (kata salah eja: beri tahu user, benahi hanya teks layar).
- Teks layar pendek (kata kunci), bukan menyalin seluruh kalimat.
- Satu `Txt`/judul utama per scene sebagai focal point; 60% ruang kosong.

## Balasan akhir (tanpa rekap panjang)
```
ZIP siap: video-project.zip
Tema: <1 baris>
Cara render:  unzip → npm install → taruh narration.mp3 di public/ → npm run render  (hasil out/video.mp4)
Kata yang dikoreksi di layar: <jika ada>
```
