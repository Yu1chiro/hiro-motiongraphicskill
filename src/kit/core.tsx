import React, {createContext, useContext} from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

/* ---------- Tema ---------- */
export type Theme = {bg: string; primary: string; accent: string; text: string; muted: string; soft: string; font: string};
export const defaultTheme: Theme = {
  bg: "#F4F7FB", primary: "#2F5BEA", accent: "#FFB703", text: "#14213D", muted: "#8D99AE", soft: "#DCE6F7",
  font: '"Poppins","Noto Sans JP","Noto Sans",system-ui,sans-serif',
};
const Ctx = createContext<Theme>(defaultTheme);
export const useTheme = () => useContext(Ctx);

/* ---------- Helper gerak (deterministik) ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ease = {
  out: Easing.out(Easing.cubic), inOut: Easing.inOut(Easing.cubic),
  back: Easing.out(Easing.back(1.7)), expo: Easing.out(Easing.exp), lin: (t: number) => t,
};
/** progress 0..1 dari frame lokal: prog(frame, mulai, durasi) */
export const prog = (frame: number, start: number, dur = 18, fn: (t: number) => number = ease.out) =>
  interpolate(frame, [start, start + Math.max(1, dur)], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: fn});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const sec = (s: number, fps = 30) => Math.round(s * fps);
/** pseudo-random tetap dari indeks (pengganti Math.random) */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** titik di sepanjang polyline: along([[x,y],...], 0..1) -> {x,y,rotate} */
export const along = (pts: [number, number][], t: number) => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0) || 1;
  let d = clamp01(t) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const u = segs[i] ? clamp01(d / segs[i]) : 0, [a, b] = [pts[i], pts[i + 1]];
      return {x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), rotate: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI};
    }
    d -= segs[i];
  }
  return {x: pts[0][0], y: pts[0][1], rotate: 0};
};
export const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, "");

/* ---------- Stage: kanvas 1080x1920 + tema ---------- */
export const Stage: React.FC<{theme?: Partial<Theme>; children?: React.ReactNode; overlay?: React.ReactNode; breathe?: boolean}> = ({theme, children, overlay, breathe = true}) => {
  const f = useCurrentFrame();
  const t = {...defaultTheme, ...theme};
  const s = breathe ? 1.012 + 0.008 * Math.sin(f / 38) : 1;
  return (
    <Ctx.Provider value={t}>
      <AbsoluteFill style={{background: t.bg, fontFamily: t.font}}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: "absolute", inset: 0}}>
          <defs>
            <filter id="hshadow" x="-20%" y="-20%" width="140%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0B1B3A" floodOpacity="0.16" />
            </filter>
          </defs>
          <g transform={`translate(540 960) scale(${s}) translate(-540 -960)`}>{children}</g>
        </svg>
        {overlay}
      </AbsoluteFill>
    </Ctx.Provider>
  );
};

/* ---------- Pembungkus gerak ---------- */
type Dir4 = "up" | "down" | "left" | "right";
export const Enter: React.FC<{at?: number; dur?: number; from?: Dir4 | "zoom" | "pop" | "fade"; dist?: number; children?: React.ReactNode}> = ({at = 0, dur = 18, from = "up", dist = 70, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur, from === "pop" ? ease.back : ease.out), q = 1 - p;
  const dx = from === "left" ? -dist * q : from === "right" ? dist * q : 0;
  const dy = from === "up" ? dist * q : from === "down" ? -dist * q : 0;
  const sc = from === "zoom" ? 0.8 + 0.2 * p : from === "pop" ? 0.4 + 0.6 * p : 1;
  return <g opacity={Math.min(1, p * 3)} style={{transformBox: "fill-box", transformOrigin: "center", transform: `translate(${dx}px,${dy}px) scale(${sc})`}}>{children}</g>;
};
export const Float: React.FC<{ax?: number; ay?: number; period?: number; phase?: number; children?: React.ReactNode}> = ({ax = 0, ay = 12, period = 40, phase = 0, children}) => {
  const f = useCurrentFrame();
  const a = f / period + phase;
  return <g transform={`translate(${ax * Math.sin(a * 0.8)} ${ay * Math.sin(a)})`}>{children}</g>;
};
export const Pulse: React.FC<{amp?: number; period?: number; children?: React.ReactNode}> = ({amp = 0.05, period = 24, children}) => {
  const f = useCurrentFrame();
  return <g style={{transformBox: "fill-box", transformOrigin: "center", transform: `scale(${1 + amp * Math.sin(f / period * Math.PI)})`}}>{children}</g>;
};
export const Shake: React.FC<{at?: number; dur?: number; amp?: number; children?: React.ReactNode}> = ({at = 0, dur = 20, amp = 8, children}) => {
  const f = useCurrentFrame() - at;
  const d = f < 0 || f > dur ? 0 : (1 - f / dur) * amp * Math.sin(f * 1.9);
  return <g style={{transformBox: "fill-box", transformOrigin: "center", transform: `translateX(${d}px) rotate(${d * 0.3}deg)`}}>{children}</g>;
};

/* ---------- Dasar semua asset ---------- */
export type AP = {x?: number; y?: number; scale?: number; rotate?: number; progress?: number; color?: string; accent?: string; opacity?: number; flip?: boolean; shadow?: boolean};
export const G: React.FC<AP & {children?: React.ReactNode}> = ({x = 540, y = 960, scale = 1, rotate = 0, progress = 1, opacity = 1, flip, shadow, children}) => {
  const p = clamp01(progress);
  if (p <= 0) return null;
  const s = scale * (0.7 + 0.3 * ease.back(p));
  return <g filter={shadow ? "url(#hshadow)" : undefined} opacity={opacity * Math.min(1, p * 4)} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -s : s} ${s})`}>{children}</g>;
};
export type Pal = {c: string; a: string; ink: string; soft: string; mute: string; paper: string; frame: number};
/** pabrik asset: mk((k, props) => <svg ... />) ; digambar di kotak ±120 berpusat (0,0) */
export function mk<E extends object = {}>(draw: (k: Pal, e: E & AP) => React.ReactNode): React.FC<AP & E> {
  const C: React.FC<AP & E> = (props) => {
    const t = useTheme(), frame = useCurrentFrame();
    const k: Pal = {c: props.color ?? t.primary, a: props.accent ?? t.accent, ink: t.text, soft: t.soft, mute: t.muted, paper: "#FFFFFF", frame};
    return <G {...props}>{draw(k, props as E & AP)}</G>;
  };
  return C;
}
