import React from "react";
import {mk} from "./core";

const grid = (cols: number, rows: number, x0: number, y0: number, dx: number, dy: number, w: number, h: number, fill: string) =>
  Array.from({length: cols * rows}, (_, i) => <rect key={i} x={x0 + (i % cols) * dx} y={y0 + Math.floor(i / cols) * dy} width={w} height={h} rx={3} fill={fill} />);

export const House = mk((k) => (
  <g>
    <rect x="-78" y="-8" width="156" height="98" fill={k.paper} /><path d="M-100 -4 L0 -92 L100 -4Z" fill={k.c} />
    <rect x="-18" y="30" width="40" height="60" rx="4" fill={k.a} /><rect x="-62" y="16" width="32" height="30" rx="3" fill={k.soft} /><rect x="38" y="16" width="32" height="30" rx="3" fill={k.soft} />
    <rect x="46" y="-80" width="20" height="40" fill={k.c} />
  </g>
));
export const Skyscraper = mk((k) => (
  <g>
    <rect x="-52" y="-160" width="104" height="270" rx="6" fill={k.c} /><rect x="-4" y="-196" width="8" height="40" fill={k.ink} />
    {grid(3, 9, -36, -140, 30, 28, 20, 16, k.soft)}{[0, 1].map((i) => <rect key={i} x={-36 + i * 60} y="-140" width="20" height="16" fill={k.a} />)}
  </g>
));
export const Cityscape = mk((k) => (
  <g>
    <rect x="-150" y="-30" width="70" height="140" fill={k.soft} /><rect x="-80" y="-110" width="80" height="220" fill={k.c} /><rect x="0" y="-60" width="66" height="170" fill={k.mute} /><rect x="66" y="-20" width="84" height="130" fill={k.soft} />
    {grid(2, 6, -68, -94, 34, 32, 22, 18, k.soft)}{grid(2, 4, -138, -12, 30, 32, 18, 16, k.paper)}{grid(2, 5, 12, -44, 26, 30, 16, 16, k.paper)}{grid(3, 4, 80, -4, 22, 30, 14, 16, k.paper)}
    <rect x="-170" y="110" width="340" height="10" rx="5" fill={k.ink} opacity=".25" />
  </g>
));
export const School = mk((k) => (
  <g>
    <rect x="-130" y="-30" width="260" height="120" fill={k.paper} /><rect x="-40" y="-80" width="80" height="170" fill={k.c} /><path d="M-52 -80 L0 -118 L52 -80Z" fill={k.a} />
    <circle cy="-52" r="16" fill={k.paper} /><path d="M0 -52 V-62 M0 -52 L8 -48" stroke={k.ink} strokeWidth="3" />
    <rect x="-16" y="40" width="32" height="50" rx="4" fill={k.a} />{grid(2, 2, -112, -8, 36, 40, 26, 28, k.soft)}{grid(2, 2, 56, -8, 36, 40, 26, 28, k.soft)}
    <path d="M62 -80 V-130 L100 -118 L62 -106" stroke={k.ink} strokeWidth="4" fill={k.a} />
  </g>
));
export const Hospital = mk((k) => (
  <g>
    <rect x="-100" y="-70" width="200" height="160" rx="8" fill={k.paper} /><rect x="-100" y="-70" width="200" height="22" fill={k.c} />
    <rect x="-12" y="-38" width="24" height="70" rx="5" fill={k.a} /><rect x="-35" y="-15" width="70" height="24" rx="5" fill={k.a} />
    {grid(3, 1, -82, 46, 60, 0, 36, 44, k.soft)}<rect x="-18" y="52" width="36" height="38" fill={k.c} />
  </g>
));
export const Mosque = mk((k) => (
  <g>
    <rect x="-90" y="10" width="180" height="82" fill={k.paper} /><path d="M-70 10 A70 70 0 0 1 70 10Z" fill={k.c} /><rect x="-3" y="-80" width="6" height="22" fill={k.a} />
    <path d="M10 -86 A12 12 0 1 0 10 -62 A9 9 0 1 1 10 -86" fill={k.a} />
    {[-118, 118].map((x) => <g key={x}><rect x={x - 14} y="-60" width="28" height="152" fill={k.paper} /><path d={`M${x - 18} -60 L${x} -100 L${x + 18} -60Z`} fill={k.c} /><circle cx={x} cy="-30" r="7" fill={k.soft} /></g>)}
    <path d="M-20 92 V50 A20 20 0 0 1 20 50 V92Z" fill={k.a} />{[-60, 60].map((x) => <rect key={x} x={x - 10} y="34" width="20" height="30" rx="10" fill={k.soft} />)}
  </g>
));
export const Torii = mk((k) => (
  <g>
    <path d="M-130 -80 Q0 -60 130 -80 L120 -56 L-120 -56Z" fill={k.c} /><rect x="-96" y="-44" width="192" height="16" fill={k.c} />
    <rect x="-76" y="-56" width="22" height="150" fill={k.c} /><rect x="54" y="-56" width="22" height="150" fill={k.c} /><rect x="-12" y="-72" width="24" height="30" fill={k.ink} />
  </g>
));
export const Pagoda = mk((k) => (
  <g>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${i * 66 - 60})`}><path d={`M${-90 + i * 14} 0 Q0 -22 ${90 - i * 14} 0 L${70 - i * 14} 14 L${-70 + i * 14} 14Z`} fill={k.c} /><rect x={-50 + i * 10} y="14" width={100 - i * 20} height="44" fill={k.paper} /><rect x="-10" y="26" width="20" height="26" fill={k.a} /></g>)}
    <rect x="-3" y="-120" width="6" height="40" fill={k.ink} /><circle cy="-100" r="6" fill={k.a} />
  </g>
));
export const Factory = mk((k) => (
  <g>
    <rect x="-120" y="-10" width="240" height="100" fill={k.c} /><path d="M-120 -10 L-120 -50 L-70 -10 L-70 -50 L-20 -10 L-20 -50 L30 -10Z" fill={k.c} />
    <rect x="50" y="-90" width="26" height="90" fill={k.mute} /><rect x="86" y="-70" width="22" height="70" fill={k.mute} />
    {[0, 1, 2].map((i) => { const p = ((k.frame + i * 20) % 60) / 60; return <circle key={i} cx={63 + p * 24} cy={-100 - p * 70} r={14 + p * 14} fill={k.soft} opacity={1 - p} />; })}
    {grid(4, 1, -100, 20, 52, 0, 34, 30, k.soft)}<rect x="-24" y="52" width="48" height="38" fill={k.a} />
  </g>
));
export const Bank = mk((k) => (
  <g>
    <path d="M-120 -30 L0 -100 L120 -30Z" fill={k.c} /><circle cy="-52" r="14" fill={k.a} />
    {[-80, -40, 0, 40, 80].map((x) => <rect key={x} x={x - 10} y="-24" width="20" height="82" fill={k.paper} />)}
    <rect x="-120" y="58" width="240" height="16" fill={k.c} /><rect x="-136" y="74" width="272" height="16" fill={k.ink} opacity=".8" />
  </g>
));
export const Shop = mk((k) => (
  <g>
    <rect x="-100" y="-20" width="200" height="110" fill={k.paper} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-108 + i * 36} -60 h36 l-4 40 a18 14 0 0 1 -28 0Z`} fill={i % 2 ? k.paper : k.c} stroke={k.c} strokeWidth="2" />)}
    <rect x="-78" y="16" width="86" height="56" rx="4" fill={k.soft} /><rect x="28" y="16" width="44" height="74" rx="4" fill={k.a} />
  </g>
));
