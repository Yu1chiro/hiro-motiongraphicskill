import React from "react";
import {useCurrentFrame} from "remotion";
import {clamp01, ease, prog, rnd, useTheme} from "./core";

/** Ledakan garis radial sesaat (pakai progress dari prog()). */
export const Burst: React.FC<{x?: number; y?: number; n?: number; r0?: number; r1?: number; progress?: number; color?: string; width?: number}> = ({x = 540, y = 960, n = 14, r0 = 120, r1 = 260, progress = 1, color, width = 10}) => {
  const t = useTheme(), p = ease.out(clamp01(progress)), o = 1 - Math.abs(progress * 2 - 1) * 0.0 - clamp01((progress - 0.6) / 0.4);
  return <g transform={`translate(${x} ${y})`} opacity={o}>{Array.from({length: n}, (_, i) => <line key={i} x1={r0 + (r1 - r0) * p * 0.5} x2={r0 + (r1 - r0) * p} stroke={color ?? t.accent} strokeWidth={width} strokeLinecap="round" transform={`rotate(${(360 / n) * i})`} />)}</g>;
};
/** Sorotan lembut radial. */
export const Spotlight: React.FC<{x?: number; y?: number; r?: number; color?: string; opacity?: number}> = ({x = 540, y = 960, r = 420, color, opacity = 0.55}) => {
  const t = useTheme(), f = useCurrentFrame(), id = "sp" + Math.round(x + y);
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={color ?? t.accent} stopOpacity={opacity} /><stop offset="1" stopColor={color ?? t.accent} stopOpacity="0" /></radialGradient></defs><circle cx={x} cy={y} r={r * (1 + 0.04 * Math.sin(f / 20))} fill={`url(#${id})`} /></g>;
};
/** Kilau bintang 4 sisi berkedip. */
export const Sparkle: React.FC<{x?: number; y?: number; size?: number; delay?: number; color?: string}> = ({x = 540, y = 960, size = 50, delay = 0, color}) => {
  const f = useCurrentFrame(), t = useTheme(), s = Math.max(0, Math.sin((f + delay) / 9));
  return <path d="M0 -1 Q.12 -.12 1 0 Q.12 .12 0 1 Q-.12 .12 -1 0 Q-.12 -.12 0 -1Z" transform={`translate(${x} ${y}) scale(${size * s}) rotate(${s * 30})`} fill={color ?? t.accent} />;
};
/** Confetti jatuh deterministik. start = frame mulai (lokal). */
export const Confetti: React.FC<{n?: number; start?: number; dur?: number}> = ({n = 40, start = 0, dur = 90}) => {
  const f = useCurrentFrame(), t = useTheme(), cols = [t.primary, t.accent, t.text, t.muted];
  const p = clamp01((f - start) / dur);
  if (f < start) return null;
  return <g opacity={1 - clamp01((p - 0.8) / 0.2)}>{Array.from({length: n}, (_, i) => {
    const x = rnd(i) * 1080, v = 0.6 + rnd(i + 50) * 0.8, y = -80 + p * 2100 * v, r = (f - start) * (4 + rnd(i + 9) * 8);
    return <rect key={i} x={x + Math.sin(f / 10 + i) * 30} y={y} width={16} height={26} rx={3} fill={cols[i % 4]} transform={`rotate(${r} ${x} ${y})`} />;
  })}</g>;
};
/** Riak melebar (gelombang lingkaran). */
export const Ripple: React.FC<{x?: number; y?: number; count?: number; r?: number; color?: string; period?: number}> = ({x = 540, y = 960, count = 3, r = 300, color, period = 90}) => {
  const f = useCurrentFrame(), t = useTheme();
  return <g>{Array.from({length: count}, (_, i) => { const p = ((f + (i * period) / count) % period) / period; return <circle key={i} cx={x} cy={y} r={r * p} fill="none" stroke={color ?? t.primary} strokeWidth={10 * (1 - p)} opacity={1 - p} />; })}</g>;
};
export {prog};
