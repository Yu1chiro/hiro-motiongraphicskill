import React from "react";
import {clamp01, ease, useTheme} from "./core";

const wrap = (s: string, max: number) => { const out: string[] = []; let c = ""; for (const w of s.split(" ")) { if (c && (c + " " + w).length > max) { out.push(c); c = w; } else c = c ? c + " " + w : w; } if (c) out.push(c); return out; };
const Tx: React.FC<{s: string; x: number; y: number; size: number; fill: string; max?: number; weight?: number}> = ({s, x, y, size, fill, max = 14, weight = 800}) => {
  const L = wrap(s, max);
  return <text textAnchor="middle" fontSize={size} fontWeight={weight} fill={fill}>{L.map((l, i) => <tspan key={i} x={x} y={y + (i - (L.length - 1) / 2) * size * 1.2} dominantBaseline="central">{l}</tspan>)}</text>;
};
const stag = (p: number, i: number, n: number) => clamp01(p * (n + 1) - i);

/** Rantai langkah (vertikal "v" atau horizontal "h") dengan panah. */
export const FlowChain: React.FC<{items: string[]; x?: number; y?: number; w?: number; h?: number; gap?: number; dir?: "v" | "h"; progress?: number; color?: string; size?: number}> = ({items, x = 540, y = 960, w = 640, h = 130, gap = 70, dir = "v", progress = 1, color, size = 42}) => {
  const t = useTheme(), c = color ?? t.primary, n = items.length;
  const bw = dir === "h" ? Math.min(w, (940 - gap * (n - 1)) / n) : w, step = dir === "v" ? h + gap : bw + gap, total = step * n - gap;
  return (
    <g>{items.map((s, i) => {
      const p = ease.back(stag(progress, i, n)), pos = -total / 2 + i * step + (dir === "v" ? h : bw) / 2;
      const cx = dir === "v" ? x : x + pos, cy = dir === "v" ? y + pos : y;
      return (
        <g key={i}>
          {i > 0 && <path d={dir === "v" ? `M${cx} ${cy - h / 2 - gap + 12} V${cy - h / 2 - 12} m-16 -18 l16 18 l16 -18` : `M${cx - bw / 2 - gap + 12} ${cy} H${cx - bw / 2 - 12} m-18 -16 l18 16 l-18 16`} stroke={t.muted} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={p} />}
          <g transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * p})`} opacity={clamp01(p * 3)}>
            <rect x={-bw / 2} y={-h / 2} width={bw} height={h} rx="28" fill={i % 2 ? "#fff" : c} stroke={c} strokeWidth="6" filter="url(#hshadow)" />
            <Tx s={s} x={0} y={0} size={size} fill={i % 2 ? c : "#fff"} max={dir === "h" ? 8 : 18} />
          </g>
        </g>
      );
    })}</g>
  );
};
/** Siklus melingkar. */
export const Cycle: React.FC<{items: string[]; x?: number; y?: number; r?: number; progress?: number; center?: string; size?: number}> = ({items, x = 540, y = 960, r = 300, progress = 1, center, size = 38}) => {
  const t = useTheme(), n = items.length;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={t.soft} strokeWidth="14" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(progress * 1.2)} transform={`rotate(-90 ${x} ${y})`} />
      {center && <Tx s={center} x={x} y={y} size={size * 1.3} fill={t.text} max={12} />}
      {items.map((s, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2, p = ease.back(stag(progress, i, n)), w = Math.max(160, s.length * size * 0.55 + 50);
        return <g key={i} transform={`translate(${x + r * Math.cos(a)} ${y + r * Math.sin(a)}) scale(${0.5 + 0.5 * p})`} opacity={clamp01(p * 3)}><rect x={-w / 2} y={-size} width={w} height={size * 2} rx={size} fill={i % 2 ? t.accent : t.primary} filter="url(#hshadow)" /><text textAnchor="middle" dominantBaseline="central" y="2" fontSize={size} fontWeight="800" fill={i % 2 ? t.text : "#fff"}>{s}</text></g>;
      })}
    </g>
  );
};
/** Piramida bertingkat (item pertama = puncak). */
export const Pyramid: React.FC<{items: string[]; x?: number; y?: number; w?: number; h?: number; progress?: number; size?: number}> = ({items, x = 540, y = 960, w = 760, h = 640, progress = 1, size = 40}) => {
  const t = useTheme(), n = items.length, lh = h / n;
  return (
    <g>{items.map((s, i) => {
      const p = ease.out(stag(progress, n - 1 - i, n)), y0 = y - h / 2 + i * lh, wt = (i * w) / n * 0 + (w * (i + 0.0)) / n, wb = (w * (i + 1)) / n;
      return (
        <g key={i} opacity={clamp01(p * 3)} transform={`translate(0 ${(1 - p) * 40})`}>
          <path d={`M${x - wt / 2 + 4} ${y0 + 4} L${x + wt / 2 - 4} ${y0 + 4} L${x + wb / 2 - 4} ${y0 + lh - 4} L${x - wb / 2 + 4} ${y0 + lh - 4}Z`} fill={t.primary} opacity={0.45 + 0.55 * (i / Math.max(1, n - 1))} />
          <Tx s={s} x={x} y={y0 + lh / 2 + 4} size={size} fill="#fff" max={18} />
        </g>
      );
    })}</g>
  );
};
/** Diagram Venn dua lingkaran. */
export const Venn: React.FC<{a: string; b: string; both?: string; x?: number; y?: number; r?: number; progress?: number; size?: number}> = ({a, b, both, x = 540, y = 960, r = 250, progress = 1, size = 44}) => {
  const t = useTheme(), p = ease.out(clamp01(progress)), d = r * 0.62 * p;
  return (
    <g>
      <circle cx={x - d} cy={y} r={r} fill={t.primary} opacity=".78" /><circle cx={x + d} cy={y} r={r} fill={t.accent} opacity=".78" style={{mixBlendMode: "multiply"}} />
      <g opacity={clamp01(progress * 2 - 0.6)}><Tx s={a} x={x - d - r * 0.45} y={y} size={size} fill="#fff" max={9} /><Tx s={b} x={x + d + r * 0.45} y={y} size={size} fill={t.text} max={9} />{both && <Tx s={both} x={x} y={y} size={size * 0.85} fill={t.text} max={8} />}</g>
    </g>
  );
};
/** Perbandingan dua kolom. */
export const Compare: React.FC<{left: {title: string; items: string[]}; right: {title: string; items: string[]}; x?: number; y?: number; w?: number; progress?: number; size?: number}> = ({left, right, x = 540, y = 960, w = 920, progress = 1, size = 38}) => {
  const t = useTheme(), cw = (w - 30) / 2, rows = Math.max(left.items.length, right.items.length), H = 130 + rows * 96 + 30, p = ease.out(clamp01(progress));
  return (
    <g>{[left, right].map((s, i) => {
      const cx = x + (i ? 1 : -1) * (cw / 2 + 15), q = ease.out(clamp01(progress * 1.4 - i * 0.3));
      return (
        <g key={i} opacity={q} transform={`translate(0 ${(1 - q) * 40})`}>
          <rect x={cx - cw / 2} y={y - H / 2} width={cw} height={H} rx="32" fill="#fff" stroke={i ? t.accent : t.primary} strokeWidth="6" filter="url(#hshadow)" />
          <path d={`M${cx - cw / 2} ${y - H / 2 + 100} V${y - H / 2 + 32} a32 32 0 0 1 32 -32 H${cx + cw / 2 - 32} a32 32 0 0 1 32 32 V${y - H / 2 + 100}Z`} fill={i ? t.accent : t.primary} />
          <text x={cx} y={y - H / 2 + 52} textAnchor="middle" dominantBaseline="central" fontSize={size * 1.15} fontWeight="900" fill={i ? t.text : "#fff"}>{s.title}</text>
          {s.items.map((it, j) => <Tx key={j} s={it} x={cx} y={y - H / 2 + 100 + 66 + j * 96} size={size} fill={t.text} max={13} weight={700} />)}
        </g>
      );
    })}<circle cx={x} cy={y} r={34 * p} fill={t.text} /><text x={x} y={y + 2} textAnchor="middle" dominantBaseline="central" fontSize="26" fontWeight="900" fill="#fff" opacity={p}>VS</text></g>
  );
};
/** Bar chart. Pakai HANYA data dari narasi/sumber. */
export const BarChart: React.FC<{data: {label: string; value: number}[]; x?: number; y?: number; w?: number; h?: number; max?: number; progress?: number; unit?: string; size?: number}> = ({data, x = 540, y = 960, w = 840, h = 560, max, progress = 1, unit = "", size = 34}) => {
  const t = useTheme(), n = data.length, m = max ?? Math.max(...data.map((d) => d.value)), bw = Math.min(150, (w / n) * 0.6);
  return (
    <g>
      <line x1={x - w / 2} x2={x + w / 2} y1={y + h / 2} y2={y + h / 2} stroke={t.muted} strokeWidth="6" strokeLinecap="round" />
      {data.map((d, i) => {
        const p = ease.out(stag(progress, i, n)) , bh = (d.value / m) * h * p, cx = x - w / 2 + (w / n) * (i + 0.5);
        return (
          <g key={i}>
            <rect x={cx - bw / 2} y={y + h / 2 - bh} width={bw} height={bh} rx="16" fill={i === data.findIndex((q) => q.value === m) ? t.accent : t.primary} />
            <text x={cx} y={y + h / 2 - bh - 28} textAnchor="middle" fontSize={size} fontWeight="900" fill={t.text} opacity={clamp01(p * 2 - 0.5)}>{Math.round(d.value * p).toLocaleString("id-ID")}{unit}</text>
            <text x={cx} y={y + h / 2 + 46} textAnchor="middle" fontSize={size * 0.85} fontWeight="700" fill={t.text}>{d.label}</text>
          </g>
        );
      })}
    </g>
  );
};
/** Line chart sederhana. */
export const LineChart: React.FC<{values: number[]; labels?: string[]; x?: number; y?: number; w?: number; h?: number; progress?: number; color?: string}> = ({values, labels, x = 540, y = 960, w = 840, h = 480, progress = 1, color}) => {
  const t = useTheme(), c = color ?? t.primary, mn = Math.min(...values), mx = Math.max(...values), n = values.length;
  const pts = values.map((v, i) => [x - w / 2 + (w / (n - 1)) * i, y + h / 2 - ((v - mn) / (mx - mn || 1)) * h] as const);
  const d = pts.map((q, i) => (i ? "L" : "M") + q[0] + " " + q[1]).join(" ");
  return (
    <g>
      <line x1={x - w / 2} x2={x + w / 2} y1={y + h / 2 + 30} y2={y + h / 2 + 30} stroke={t.muted} strokeWidth="6" strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(progress)} />
      {pts.map((q, i) => <g key={i} opacity={clamp01(progress * (n - 1) - i + 1)}><circle cx={q[0]} cy={q[1]} r="16" fill="#fff" stroke={c} strokeWidth="8" />{labels?.[i] && <text x={q[0]} y={y + h / 2 + 80} textAnchor="middle" fontSize="30" fontWeight="700" fill={t.text}>{labels[i]}</text>}</g>)}
    </g>
  );
};
/** Cincin persentase (value 0..1). */
export const Ring: React.FC<{value: number; x?: number; y?: number; r?: number; progress?: number; label?: string; color?: string}> = ({value, x = 540, y = 960, r = 180, progress = 1, label, color}) => {
  const t = useTheme(), p = ease.out(clamp01(progress));
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={t.soft} strokeWidth="44" /><circle cx={x} cy={y} r={r} fill="none" stroke={color ?? t.primary} strokeWidth="44" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - value * p} transform={`rotate(-90 ${x} ${y})`} />
      <text x={x} y={y - (label ? 14 : 0)} textAnchor="middle" dominantBaseline="central" fontSize={r * 0.55} fontWeight="900" fill={t.text}>{Math.round(value * p * 100)}%</text>
      {label && <text x={x} y={y + r * 0.34} textAnchor="middle" dominantBaseline="central" fontSize={r * 0.2} fontWeight="700" fill={t.muted}>{label}</text>}
    </g>
  );
};
/** Mind map: 1 pusat + cabang. */
export const MindMap: React.FC<{center: string; items: string[]; x?: number; y?: number; r?: number; progress?: number; size?: number}> = ({center, items, x = 540, y = 960, r = 330, progress = 1, size = 36}) => {
  const t = useTheme(), n = items.length;
  return (
    <g>
      {items.map((s, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2, p = stag(progress, i, n), ex = x + r * Math.cos(a), ey = y + r * 0.9 * Math.sin(a), w = Math.max(190, s.length * size * 0.56 + 56);
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x + (ex - x) * ease.out(p)} y2={y + (ey - y) * ease.out(p)} stroke={t.muted} strokeWidth="8" strokeLinecap="round" />
            <g transform={`translate(${ex} ${ey}) scale(${0.4 + 0.6 * ease.back(p)})`} opacity={clamp01(p * 3)}><rect x={-w / 2} y={-size} width={w} height={size * 2} rx={size} fill="#fff" stroke={t.primary} strokeWidth="6" filter="url(#hshadow)" /><text textAnchor="middle" dominantBaseline="central" y="2" fontSize={size} fontWeight="800" fill={t.text}>{s}</text></g>
          </g>
        );
      })}
      <circle cx={x} cy={y} r={105 * ease.back(clamp01(progress * 3))} fill={t.primary} filter="url(#hshadow)" /><Tx s={center} x={x} y={y} size={38} fill="#fff" max={9} />
    </g>
  );
};
/** Garis waktu vertikal dengan peristiwa dari narasi. */
export const Timeline: React.FC<{events: {label: string; sub?: string}[]; x?: number; y?: number; h?: number; progress?: number; size?: number}> = ({events, x = 540, y = 960, h = 900, progress = 1, size = 40}) => {
  const t = useTheme(), n = events.length, y0 = y - h / 2, gap = h / Math.max(1, n - 1);
  return (
    <g>
      <line x1={x} x2={x} y1={y0} y2={y0 + h * clamp01(progress)} stroke={t.primary} strokeWidth="10" strokeLinecap="round" />
      {events.map((e, i) => {
        const p = ease.back(clamp01(progress * n - i * 0.9 - 0.2)), cy = y0 + gap * i, side = i % 2 ? 1 : -1;
        return (
          <g key={i} opacity={clamp01(p * 3)}>
            <circle cx={x} cy={cy} r={26 * p} fill={t.accent} stroke="#fff" strokeWidth="8" />
            <text x={x + side * 54} y={cy - (e.sub ? 14 : 0)} textAnchor={side > 0 ? "start" : "end"} dominantBaseline="central" fontSize={size} fontWeight="900" fill={t.text}>{e.label}</text>
            {e.sub && <text x={x + side * 54} y={cy + 28} textAnchor={side > 0 ? "start" : "end"} dominantBaseline="central" fontSize={size * 0.7} fontWeight="600" fill={t.muted}>{e.sub}</text>}
          </g>
        );
      })}
    </g>
  );
};
