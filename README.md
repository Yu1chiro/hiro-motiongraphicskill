# hiro-remotion-kit

Template proyek Remotion 9:16 (1080×1920, 30 fps) berisi library asset SVG siap pakai (±100 asset: transportasi, bangunan, edukasi, alam, orang, objek, diagram, efek), subtitle gaya CapCut, parser transkrip faster-whisper, dan scene transisi. Claude cukup mengisi `src/data.ts` + `src/scenes.tsx`.

## Render sendiri (di komputer Anda)
```bash
npm install
# taruh narasi di public/narration.mp3, lalu di src/data.ts: AUDIO = "narration.mp3"
npm run dev        # preview di Remotion Studio (pilih komposisi "Video")
npm run render     # hasil: out/video.mp4  (H.264, 1080x1920, 30fps)
```
Perlu Node 18+. Render pertama mengunduh Chromium otomatis dan font Poppins dari Google Fonts (butuh internet).

## Lihat semua asset
`npm run dev` → komposisi `Gallery-Transport-1`, `Gallery-Buildings-1`, `Gallery-Education-1`, dst. Daftar props: `ASSET_INDEX.md`.

## Struktur
```
src/data.ts      <- durasi, transkrip, kata kunci, tema (diubah tiap video)
src/scenes.tsx   <- susunan scene (diubah tiap video)
src/Root.tsx     <- komposisi + audio + subtitle (jangan diubah)
src/kit/         <- library (jangan diubah, jangan dibaca)
ASSET_INDEX.md   <- satu-satunya referensi asset
```
Zona subtitle ada di y≈1330–1500: jangan taruh elemen penting di sana.
