import React, {useMemo} from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {ease, prog, useTheme} from "./core";

export type Word = {text: string; from: number; to: number};
export type Seg = {text: string; from: number; to: number; keywords?: string[]; words?: Word[]};
type Chunk = {text: string; from: number; to: number; words?: Word[]; kw?: string[]};

const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

function chunkSeg(s: Seg, maxChars: number, maxWords: number): Chunk[] {
  if (s.words?.length) {
    const out: Chunk[] = []; let cur: Word[] = [];
    const flush = () => { if (cur.length) { out.push({text: cur.map((w) => w.text).join(" "), from: cur[0].from, to: cur[cur.length - 1].to, words: cur, kw: s.keywords}); cur = []; } };
    for (const w of s.words) { if (cur.length >= maxWords || cur.map((x) => x.text).join(" ").length + w.text.length > maxChars) flush(); cur.push(w); }
    flush(); return out;
  }
  let parts = s.text.trim().split(/\s+/);
  if (parts.length === 1 && parts[0].length > 10) parts = parts[0].match(/.{1,8}/gu) ?? parts; // teks tanpa spasi (Jepang)
  const groups: string[] = []; let cur: string[] = [];
  for (const w of parts) {
    if (cur.length >= maxWords || (cur.join(" ").length + w.length > maxChars && cur.length)) { groups.push(cur.join(" ")); cur = []; }
    cur.push(w);
  }
  if (cur.length) groups.push(cur.join(" "));
  const total = groups.reduce((a, g) => a + g.length, 0) || 1, span = s.to - s.from;
  let t = s.from;
  return groups.map((g, i) => { const d = i === groups.length - 1 ? s.to - t : Math.round((g.length / total) * span); const c = {text: g, from: t, to: t + d, kw: s.keywords}; t += d; return c; });
}

/** Subtitle gaya CapCut: putih tebal + outline hitam, 1 potongan pendek, kata kunci berwarna aksen. Taruh di prop overlay <Stage>. */
export const SubtitleTrack: React.FC<{segments: Seg[]; keywords?: string[]; bottom?: number; size?: number; maxChars?: number; maxWords?: number; color?: string}> = ({segments, keywords = [], bottom = 440, size = 76, maxChars = 16, maxWords = 4, color}) => {
  const f = useCurrentFrame();
  const t = useTheme();
  const accent = color ?? t.accent;
  const chunks = useMemo(() => {
    const sorted = [...segments].sort((a, b) => a.from - b.from).map((s, i, arr) => ({...s, to: Math.min(s.to, arr[i + 1]?.from ?? s.to)}));
    return sorted.flatMap((s) => chunkSeg(s, maxChars, maxWords));
  }, [segments, maxChars, maxWords]);
  const c = chunks.find((x) => f >= x.from && f < x.to);
  if (!c) return null;
  const lf = f - c.from, p = prog(lf, 0, 6, ease.back), out = 1 - prog(f, c.to - 3, 3, ease.lin);
  const kws = new Set([...(c.kw ?? []), ...keywords].map(norm));
  const words = c.text.split(" ");
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <div style={{position: "absolute", left: 140, width: 800, bottom, display: "flex", justifyContent: "center", textAlign: "center", opacity: out, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: "50% 100%"}}>
        <div style={{fontFamily: t.font, fontWeight: 900, fontSize: size, lineHeight: 1.12, color: "#fff", WebkitTextStroke: `${Math.round(size * 0.13)}px #000`, paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,.55), 0 10px 22px rgba(0,0,0,.45)", letterSpacing: 0.5}}>
          {words.map((w, i) => {
            const word = c.words?.[i];
            const active = word ? f >= word.from && f < word.to : false;
            const hit = kws.has(norm(w)) || active;
            return <span key={i} style={{color: hit ? accent : "#fff", marginRight: i < words.length - 1 ? "0.26em" : 0, display: "inline-block"}}>{w}</span>;
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
