import type {Seg} from "./subtitle";
const tc = (s: string) => s.trim().replace(/s$/, "").replace(",", ".").split(":").map(Number).reduce((a, v) => a * 60 + v, 0);
/**
 * Parser transkrip faster-whisper apa adanya. Format baris yang didukung:
 *  [0.00s -> 3.20s] teks     [00:01.200 --> 00:03.500] teks     0.00 - 3.20 teks     00:00:01,200 --> 00:00:03,500 (SRT)
 * Hasil: segmen dalam FRAME. Teks tidak diubah.
 */
export function parseTranscript(raw: string, fps = 30, totalFrames?: number): Seg[] {
  const re = /^\s*\[?\s*(\d[\d:.,]*)\s*s?\s*(?:-->|->|–|—|-)\s*(\d[\d:.,]*)\s*s?\s*\]?\s*[:|\-]?\s*(.+?)\s*$/;
  const out: Seg[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(re);
    if (!m) continue;
    const from = Math.round(tc(m[1]) * fps);
    let to = Math.round(tc(m[2]) * fps);
    if (totalFrames) to = Math.min(to, totalFrames);
    if (to > from) out.push({text: m[3], from, to});
  }
  return out;
}
