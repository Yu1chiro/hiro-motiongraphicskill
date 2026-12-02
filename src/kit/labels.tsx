import React from "react";
import {useCurrentFrame} from "remotion";
import {clamp01, ease, prog, useTheme} from "./core";

const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const num = (v: number, d: number) => v.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** Blok teks (wrap otomatis). x,y = titik tengah kotak. progress 0..1 memunculkan kata demi kata; hi = kata yang di-highlight. */
export const Txt: React.FC<{text: string; x?: number; y?: number; w?: number; size?: number; weight?: number; color?: string; align?: "left" | "center" | "right"; progress?: number; hi?: string[]; hiColor?: string; lh?: number; spacing?: number; opacity?: number}> = ({text, x = 540, y = 960, w = 800, size = 64, weight = 800, color, align = "center", progress = 1, hi = [], hiColor, lh = 1.15, spacing = 0, opacity = 1}) => {
  const t = useTheme();
  const words = text.split(" "), n = words.length, H = 900;
  const hs = new Set(hi.map(norm));
  return (
    <foreignObject x={x - w / 2} y={y - H / 2} width={w} height={H} opacity={opacity}>
      <div style={{width: w, height: H, display: "flex", alignItems: "center", justifyContent: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center", textAlign: align, fontFamily: t.font, fontWeight: weight, fontSize: size, lineHeight: lh, letterSpacing: spacing, color: color ?? t.text}}>
        <div>
          {words.map((wd, i) => {
            const wp = clamp01((progress - (i / n) * 0.65) / 0.35), on = hs.has(norm(wd));
            return (
              <span key={i} style={{display: "inline-block", marginRight: "0.26em", opacity: wp, transform: `translateY(${(1 - ease.out(wp)) * 24}px)`, overflowWrap: "anywhere", backgroundImage: on ? `linear-gradient(${hiColor ?? t.accent},${hiColor ?? t.accent})` : undefined, backgroundRepeat: "no-repeat", backgroundPosition: "0 88%", backgroundSize: on ? `${clamp01((progress - 0.5) * 2.2) * 100}% 38%` : undefined}}>{wd}</span>
            );
          })}
        </div>
      </div>
    </foreignObject>
  );
};

/** Pill/badge dengan teks (1 baris). */
export const Pill: React.FC<{text: string; x?: number; y?: number; size?: number; color?: string; textColor?: string; progress?: number; outline?: boolean}> = ({text, x = 540, y = 960, size = 44, color, textColor, progress = 1, outline}) => {
  const t = useTheme(), p = clamp01(progress), w = text.length * size * 0.58 + size * 1.8, h = size * 1.9, s = 0.6 + 0.4 * ease.back(p);
  if (p <= 0) return null;
  return (
    <g opacity={Math.min(1, p * 4)} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={outline ? "#fff" : color ?? t.primary} stroke={outline ? color ?? t.primary : "none"} strokeWidth={4} filter="url(#hshadow)" />
      <text textAnchor="middle" dominantBaseline="central" y={2} fontSize={size} fontWeight={800} fill={textColor ?? (outline ? color ?? t.primary : "#fff")}>{text}</text>
    </g>
  );
};

/** Label kecil (caption) tanpa kotak, mis. nama di bawah asset. */
export const Label: React.FC<{text: string; x?: number; y?: number; size?: number; color?: string; weight?: number; progress?: number; anchor?: "start" | "middle" | "end"}> = ({text, x = 540, y = 960, size = 38, color, weight = 700, progress = 1, anchor = "middle"}) => {
  const t = useTheme(), p = clamp01(progress);
  return <text x={x} y={y + (1 - ease.out(p)) * 16} opacity={p} textAnchor={anchor} dominantBaseline="central" fontSize={size} fontWeight={weight} fill={color ?? t.text}>{text}</text>;
};

/** Angka besar hitung naik. Pakai HANYA angka yang ada di narasi/sumber. */
export const BigNumber: React.FC<{value: number; from?: number; x?: number; y?: number; size?: number; prefix?: string; suffix?: string; decimals?: number; color?: string; progress?: number}> = ({value, from = 0, x = 540, y = 960, size = 200, prefix = "", suffix = "", decimals = 0, color, progress = 1}) => {
  const t = useTheme(), p = clamp01(progress), v = from + (value - from) * ease.out(p);
  return <text x={x} y={y} opacity={Math.min(1, p * 5)} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={900} fill={color ?? t.primary} style={{fontVariantNumeric: "tabular-nums"}}>{prefix}{num(v, decimals)}{suffix}</text>;
};

/** Garis bawah tergambar (opsional bergelombang). */
export const Underline: React.FC<{x?: number; y?: number; w?: number; color?: string; thickness?: number; wavy?: boolean; progress?: number}> = ({x = 540, y = 960, w = 500, color, thickness = 14, wavy, progress = 1}) => {
  const t = useTheme(), a = x - w / 2;
  const d = wavy ? `M${a} ${y} q${w / 8} -16 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0` : `M${a} ${y} L${a + w} ${y}`;
  return <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(progress)} fill="none" stroke={color ?? t.accent} strokeWidth={thickness} strokeLinecap="round" />;
};

/** Panah/konektor tergambar. head=false untuk garis biasa. curve = lengkung (px). */
export const Arrow: React.FC<{from: [number, number]; to: [number, number]; curve?: number; color?: string; width?: number; head?: boolean; dashed?: boolean; progress?: number}> = ({from, to, curve = 0, color, width = 10, head = true, dashed, progress = 1}) => {
  const t = useTheme(), p = clamp01(progress), c = color ?? t.text;
  const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2, dx = to[0] - from[0], dy = to[1] - from[1], L = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / L) * curve, cy = my + (dx / L) * curve;
  const ang = (Math.atan2(to[1] - cy, to[0] - cx) * 180) / Math.PI;
  return (
    <g>
      <path d={`M${from[0]} ${from[1]} Q${cx} ${cy} ${to[0]} ${to[1]}`} pathLength={1} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "0.02 0.02" : 1} strokeDashoffset={dashed ? 0 : 1 - p} opacity={dashed ? p : 1} />
      {head && p > 0.85 && <path d="M0 0 L-30 -18 M0 0 L-30 18" transform={`translate(${to[0]} ${to[1]}) rotate(${ang})`} stroke={c} strokeWidth={width} strokeLinecap="round" fill="none" opacity={clamp01((p - 0.85) * 7)} />}
    </g>
  );
};

/** Callout: pill + garis penunjuk ke target (tx,ty). */
export const Callout: React.FC<{text: string; x: number; y: number; tx: number; ty: number; size?: number; color?: string; progress?: number}> = ({text, x, y, tx, ty, size = 40, color, progress = 1}) => {
  const t = useTheme(), c = color ?? t.primary;
  return (
    <g>
      <Arrow from={[x, y]} to={[tx, ty]} head={false} width={6} color={c} progress={clamp01(progress * 1.6)} />
      <circle cx={tx} cy={ty} r={12 * clamp01(progress * 3)} fill={c} />
      <Pill text={text} x={x} y={y} size={size} color={c} progress={clamp01(progress * 2 - 0.3)} />
    </g>
  );
};

/** Lingkaran bernomor (langkah 1,2,3). */
export const Step: React.FC<{n: number | string; x?: number; y?: number; r?: number; color?: string; progress?: number}> = ({n, x = 540, y = 960, r = 52, color, progress = 1}) => {
  const t = useTheme(), p = clamp01(progress);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * ease.back(p)})`} opacity={Math.min(1, p * 4)}>
      <circle r={r} fill={color ?? t.accent} filter="url(#hshadow)" />
      <text textAnchor="middle" dominantBaseline="central" y={3} fontSize={r * 1.1} fontWeight={900} fill={t.text}>{n}</text>
    </g>
  );
};

/** Panel kartu (latar untuk teks/asset). */
export const Card: React.FC<{x?: number; y?: number; w?: number; h?: number; r?: number; fill?: string; stroke?: string; progress?: number; shadow?: boolean}> = ({x = 540, y = 960, w = 800, h = 400, r = 40, fill = "#fff", stroke, progress = 1, shadow = true}) => {
  const p = clamp01(progress);
  if (p <= 0) return null;
  return <rect x={x - w / 2} y={y - h / 2 + (1 - ease.out(p)) * 40} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={stroke ? 4 : 0} opacity={Math.min(1, p * 3)} filter={shadow ? "url(#hshadow)" : undefined} />;
};

/** Reveal teks per huruf, tepat di frame (untuk judul pendek). */
export const Typewriter: React.FC<{text: string; x?: number; y?: number; size?: number; color?: string; at?: number; speed?: number; anchor?: "start" | "middle"}> = ({text, x = 540, y = 960, size = 72, color, at = 0, speed = 1.2, anchor = "middle"}) => {
  const f = useCurrentFrame(), t = useTheme();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) * speed)));
  return <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fontWeight={800} fill={color ?? t.text}>{text.slice(0, n)}{n < text.length && f % 16 < 8 ? "|" : ""}</text>;
};
export {prog};
