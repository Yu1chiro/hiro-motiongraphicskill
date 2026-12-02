import React from "react";
import {clamp01, mk, Pal, uid, useTheme} from "./core";
import {useCurrentFrame} from "remotion";

const Wheel = ({cx, cy, r, k, spin = 14}: {cx: number; cy: number; r: number; k: Pal; spin?: number}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${k.frame * spin})`}>
    <circle r={r} fill={k.ink} /><circle r={r * 0.55} fill={k.soft} /><circle r={r * 0.15} fill={k.ink} />
    <rect x={-r * 0.07} y={-r * 0.55} width={r * 0.14} height={r * 1.1} fill={k.ink} /><rect x={-r * 0.55} y={-r * 0.07} width={r * 1.1} height={r * 0.14} fill={k.ink} />
  </g>
);
const win = (n: number, x0: number, dx: number, y: number, w: number, h: number, fill: string, rx = 6) => Array.from({length: n}, (_, i) => <rect key={i} x={x0 + i * dx} y={y} width={w} height={h} rx={rx} fill={fill} />);

export const Plane = mk((k) => (
  <g>
    <path d="M-85 -10 L-118 -56 L-88 -56 L-50 -10Z" fill={k.a} />
    <path d="M-10 6 L-48 64 L-14 64 L38 6Z" fill={k.a} />
    <ellipse rx="108" ry="24" fill={k.c} />
    <path d="M70 -16 Q104 -10 106 4 L66 4Z" fill={k.soft} />
    {[-50, -26, -2, 22, 46].map((x) => <circle key={x} cx={x} cy={-4} r={5.5} fill={k.soft} />)}
    <path d="M-100 8 H100" stroke={k.paper} strokeOpacity=".35" strokeWidth="4" />
  </g>
));
export const Car = mk((k) => (
  <g>
    <path d="M-104 22 L-104 -4 Q-104 -16 -88 -19 L-58 -24 L-36 -58 Q-30 -64 -20 -64 L40 -64 Q50 -64 56 -56 L76 -24 L96 -17 Q106 -14 106 -2 L106 22Z" fill={k.c} />
    <path d="M-34 -24 L-20 -54 L12 -54 L12 -24Z M24 -24 L24 -54 L42 -54 L58 -24Z" fill={k.soft} />
    <circle cx="98" cy="-4" r="7" fill={k.a} /><rect x="-104" y="-4" width="10" height="12" rx="3" fill={k.a} />
    <Wheel cx={-60} cy={26} r={25} k={k} /><Wheel cx={62} cy={26} r={25} k={k} />
  </g>
));
export const Bus = mk((k) => (
  <g>
    <rect x="-112" y="-62" width="224" height="104" rx="18" fill={k.c} />
    {win(5, -98, 40, -50, 32, 36, k.soft)}<rect x="-112" y="14" width="224" height="10" fill={k.a} />
    <rect x="82" y="-50" width="20" height="62" rx="4" fill={k.soft} /><circle cx="104" cy="-2" r="5" fill={k.a} />
    <Wheel cx={-66} cy={44} r={21} k={k} /><Wheel cx={62} cy={44} r={21} k={k} />
  </g>
));
export const Train = mk((k) => (
  <g>
    <path d="M-122 36 L-122 -34 Q-122 -56 -100 -56 L38 -56 Q100 -56 126 -8 L126 36Z" fill={k.c} />
    {win(4, -100, 40, -40, 30, 28, k.soft)}<path d="M62 -40 L96 -40 L112 -10 L62 -10Z" fill={k.soft} />
    <rect x="-122" y="8" width="248" height="10" fill={k.a} />
    {[-90, -50, 50, 90].map((x) => <circle key={x} cx={x} cy={46} r={14} fill={k.ink} />)}
    <rect x="-130" y="58" width="260" height="6" rx="3" fill={k.mute} />
  </g>
));
export const Ship = mk((k) => (
  <g>
    <g transform={`translate(0 ${Math.sin(k.frame / 14) * 4}) rotate(${Math.sin(k.frame / 18) * 1.6})`}>
      <rect x="-50" y="-52" width="100" height="56" rx="8" fill={k.paper} />{win(3, -38, 30, -38, 22, 20, k.soft, 10)}
      <rect x="-24" y="-80" width="30" height="30" rx="4" fill={k.a} />
      <path d="M-120 4 L120 4 L84 56 L-84 56Z" fill={k.c} /><rect x="-108" y="18" width="216" height="8" fill={k.a} opacity=".8" />
    </g>
    <path d={`M-150 64 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} transform={`translate(${-(k.frame * 1.6) % 80} 0)`} stroke={k.soft} strokeWidth="7" fill="none" strokeLinecap="round" />
  </g>
));
export const Truck = mk((k) => (
  <g>
    <rect x="-118" y="-60" width="148" height="92" rx="10" fill={k.c} />
    <path d="M38 32 L38 -34 L84 -34 L112 0 L112 32Z" fill={k.a} /><path d="M48 -26 L80 -26 L98 -4 L48 -4Z" fill={k.soft} />
    <Wheel cx={-76} cy={38} r={22} k={k} /><Wheel cx={-22} cy={38} r={22} k={k} /><Wheel cx={78} cy={38} r={22} k={k} />
  </g>
));
export const Motorbike = mk((k) => (
  <g>
    <Wheel cx={-70} cy={30} r={32} k={k} /><Wheel cx={72} cy={30} r={32} k={k} />
    <path d="M-70 30 L-20 -20 L40 -20 L72 30 M10 -20 L-10 -50 L30 -50" stroke={k.c} strokeWidth="14" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <rect x="-34" y="-32" width="62" height="22" rx="10" fill={k.a} /><path d="M40 -20 L56 -56 L84 -56" stroke={k.ink} strokeWidth="10" fill="none" strokeLinecap="round" />
  </g>
));
export const Bicycle = mk((k) => (
  <g>
    <g fill="none" stroke={k.ink} strokeWidth="9"><circle cx="-62" cy="28" r="40" /><circle cx="64" cy="28" r="40" /></g>
    <path d="M-62 28 L-10 -28 L40 -28 L64 28 M-10 -28 L10 28 L-62 28 M10 28 L40 -28" stroke={k.c} strokeWidth="9" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-22 -40 H4 M40 -28 L34 -56 H58" stroke={k.ink} strokeWidth="9" fill="none" strokeLinecap="round" /><circle cx="10" cy="28" r="9" fill={k.a} />
  </g>
));
export const Rocket = mk((k) => (
  <g>
    <path d={`M-22 80 Q0 ${130 + Math.sin(k.frame / 2) * 18} 22 80Z`} fill={k.a} />
    <path d="M-50 40 L-84 90 L-30 70Z M50 40 L84 90 L30 70Z" fill={k.a} />
    <path d="M0 -130 Q60 -60 50 70 L-50 70 Q-60 -60 0 -130Z" fill={k.c} />
    <circle cy="-28" r="26" fill={k.paper} /><circle cy="-28" r="17" fill={k.soft} /><rect x="-50" y="44" width="100" height="14" fill={k.a} opacity=".9" />
  </g>
));
/** Rute tergambar (putus-putus mengalir). pts = titik polyline (koordinat layar). */
export const Route: React.FC<{pts: [number, number][]; progress?: number; color?: string; width?: number; dashed?: boolean; dots?: boolean}> = ({pts, progress = 1, color, width = 10, dashed = true, dots = true}) => {
  const t = useTheme(), f = useCurrentFrame(), p = clamp01(progress), c = color ?? t.primary, id = "rt" + uid(React.useId());
  const d = pts.map((q, i) => (i ? "L" : "M") + q[0] + " " + q[1]).join(" ");
  return (
    <g>
      <mask id={id}><path d={d} fill="none" stroke="#fff" strokeWidth={width * 3} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - p)} /></mask>
      <path d={d} mask={`url(#${id})`} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? `${width * 1.6} ${width * 1.6}` : undefined} strokeDashoffset={dashed ? -f * 1.2 : 0} />
      {dots && [pts[0], pts[pts.length - 1]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={16 * (i === 0 ? clamp01(p * 4) : clamp01((p - 0.9) * 10))} fill={i ? t.accent : c} stroke="#fff" strokeWidth={5} />)}
    </g>
  );
};
