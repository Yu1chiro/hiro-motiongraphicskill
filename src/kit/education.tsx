import React from "react";
import {mk} from "./core";

export const Book = mk((k) => (
  <g>
    <path d="M0 -44 Q-64 -72 -122 -48 L-122 56 Q-64 34 0 62 Q64 34 122 56 L122 -48 Q64 -72 0 -44Z" fill={k.c} />
    <path d="M0 -36 Q-58 -60 -108 -40 L-108 44 Q-58 26 0 52Z" fill={k.paper} /><path d="M0 -36 Q58 -60 108 -40 L108 44 Q58 26 0 52Z" fill={k.soft} />
    {[-14, 4, 22].map((y) => <path key={y} d={`M-92 ${y - 18} Q-50 ${y - 32} -12 ${y - 12}`} stroke={k.mute} strokeWidth="4" fill="none" strokeLinecap="round" />)}
    <rect x="-3" y="-40" width="6" height="94" fill={k.a} />
  </g>
));
export const BookStack = mk((k) => (
  <g>
    {[[k.c, 0, 120], [k.a, -1, 104], [k.ink, 1, 112]].map(([col, o, w], i) => (
      <g key={i} transform={`translate(${(o as number) * 8} ${52 - i * 42})`}><rect x={-(w as number) / 2} y="-18" width={w as number} height="36" rx="6" fill={col as string} /><rect x={-(w as number) / 2 + 12} y="-6" width={(w as number) - 24} height="6" rx="3" fill={k.paper} opacity=".6" /></g>
    ))}
  </g>
));
export const Pencil = mk((k) => (
  <g>
    <rect x="-122" y="-18" width="26" height="36" rx="6" fill={k.a} /><rect x="-96" y="-18" width="14" height="36" fill={k.mute} /><rect x="-82" y="-18" width="150" height="36" fill={k.c} />
    <path d="M68 -18 L118 0 L68 18Z" fill="#F2D2A9" /><path d="M100 -6 L118 0 L100 6Z" fill={k.ink} />
  </g>
));
export const GradCap = mk((k) => (
  <g>
    <path d="M-62 4 V50 Q0 84 62 50 V4 L0 30Z" fill={k.ink} opacity=".85" /><path d="M0 -60 L124 -12 L0 36 L-124 -12Z" fill={k.c} />
    <path d="M104 -6 V50" stroke={k.a} strokeWidth="6" /><circle cx="104" cy="54" r="10" fill={k.a} /><circle cy="-12" r="8" fill={k.a} />
  </g>
));
export const Blackboard = mk<{text?: string}>((k, p) => (
  <g>
    <rect x="-136" y="-90" width="272" height="180" rx="12" fill={k.a} /><rect x="-120" y="-74" width="240" height="148" rx="6" fill={k.ink} />
    {p.text ? <text textAnchor="middle" dominantBaseline="central" fontSize="44" fontWeight="800" fill={k.paper}>{p.text}</text> : <g stroke={k.paper} strokeWidth="5" strokeLinecap="round" opacity=".85"><path d="M-90 -40 H40 M-90 -8 H70 M-90 24 H0" /><circle cx="76" cy="28" r="14" fill="none" /></g>}
    <rect x="-136" y="90" width="272" height="10" rx="5" fill={k.mute} />
  </g>
));
export const Globe = mk((k) => (
  <g>
    <circle r="92" fill={k.soft} stroke={k.c} strokeWidth="10" /><g fill="none" stroke={k.c} strokeWidth="5"><ellipse rx={Math.abs(Math.cos(k.frame / 40)) * 92 + 4} ry="92" /><path d="M-90 0 H90 M-78 -44 H78 M-78 44 H78" /></g>
    <path d="M-40 -50 Q-10 -70 20 -50 Q10 -20 -20 -10 Q-50 -20 -40 -50Z M20 20 Q50 10 62 40 Q40 66 18 50Z" fill={k.c} opacity=".55" />
    <path d="M-66 110 H66 M0 92 V110" stroke={k.ink} strokeWidth="10" strokeLinecap="round" />
  </g>
));
export const Lightbulb = mk((k) => (
  <g>
    {Array.from({length: 8}, (_, i) => <line key={i} x1="0" y1="-28" x2="0" y2={-(106 + 8 * Math.sin(k.frame / 6 + i))} stroke={k.a} strokeWidth="8" strokeLinecap="round" opacity=".7" transform={`rotate(${i * 45 + 22.5} 0 -28)`} />).filter((_, i) => i !== 4 && i !== 3 && i !== 5)}
    <path d="M-44 -28 A44 44 0 1 1 44 -28 Q44 4 24 22 L-24 22 Q-44 4 -44 -28Z" fill={k.a} />
    <rect x="-24" y="26" width="48" height="14" rx="5" fill={k.c} /><rect x="-18" y="44" width="36" height="12" rx="5" fill={k.ink} /><path d="M-14 -4 L0 -20 L14 -4 M0 -20 V22" stroke={k.paper} strokeWidth="5" fill="none" />
  </g>
));
export const Atom = mk((k) => (
  <g>
    {[0, 60, 120].map((r, i) => { const a = k.frame / 12 + i * 2.1; return (
      <g key={r} transform={`rotate(${r})`}><ellipse rx="104" ry="38" fill="none" stroke={k.c} strokeWidth="6" /><circle cx={104 * Math.cos(a)} cy={38 * Math.sin(a)} r="11" fill={k.a} /></g>
    ); })}
    <circle r="20" fill={k.a} />
  </g>
));
export const Calculator = mk((k) => (
  <g>
    <rect x="-70" y="-100" width="140" height="200" rx="18" fill={k.c} /><rect x="-54" y="-84" width="108" height="42" rx="8" fill={k.soft} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-54 + (i % 3) * 38} y={-28 + Math.floor(i / 3) * 34} width="30" height="26" rx="6" fill={i === 11 ? k.a : k.paper} />)}
  </g>
));
export const Backpack = mk((k) => (
  <g>
    <path d="M-40 -88 Q0 -128 40 -88" stroke={k.ink} strokeWidth="10" fill="none" /><rect x="-76" y="-84" width="152" height="184" rx="44" fill={k.c} />
    <rect x="-56" y="10" width="112" height="70" rx="22" fill={k.a} /><path d="M-76 -20 H76" stroke={k.ink} strokeOpacity=".3" strokeWidth="5" /><rect x="-18" y="26" width="36" height="12" rx="6" fill={k.paper} />
  </g>
));
export const Clock = mk<{angle?: number}>((k, p) => {
  const m = p.angle ?? k.frame * 3, h = m / 12;
  return (
    <g>
      <circle r="96" fill={k.paper} stroke={k.c} strokeWidth="12" />
      {Array.from({length: 12}, (_, i) => <line key={i} x1="0" y1="-80" x2="0" y2={i % 3 ? -88 : -92} stroke={k.ink} strokeWidth={i % 3 ? 4 : 7} transform={`rotate(${i * 30})`} />)}
      <line y2="-52" stroke={k.ink} strokeWidth="9" strokeLinecap="round" transform={`rotate(${h})`} /><line y2="-76" stroke={k.a} strokeWidth="6" strokeLinecap="round" transform={`rotate(${m})`} /><circle r="8" fill={k.ink} />
    </g>
  );
});
export const Trophy = mk((k) => (
  <g>
    <path d="M-60 -90 H60 V-30 A60 60 0 0 1 -60 -30Z" fill={k.a} /><path d="M-60 -76 H-92 Q-92 -28 -52 -22 M60 -76 H92 Q92 -28 52 -22" stroke={k.a} strokeWidth="12" fill="none" />
    <rect x="-12" y="26" width="24" height="36" fill={k.a} /><rect x="-50" y="62" width="100" height="22" rx="6" fill={k.c} /><path d="M-30 -70 V-40" stroke={k.paper} strokeWidth="8" strokeLinecap="round" opacity=".7" />
  </g>
));
export const Flask = mk((k) => (
  <g>
    <path d="M-26 -100 H26 M-18 -100 V-30 L-84 70 Q-92 92 -68 92 H68 Q92 92 84 70 L18 -30 V-100" fill={k.soft} stroke={k.ink} strokeWidth="8" strokeLinejoin="round" />
    <path d="M-52 24 L52 24 L84 70 Q92 92 68 92 H-68 Q-92 92 -84 70Z" fill={k.c} />
    {[0, 1, 2].map((i) => { const p = ((k.frame + i * 14) % 42) / 42; return <circle key={i} cx={-20 + i * 20} cy={70 - p * 90} r={7 - p * 3} fill={k.paper} opacity={0.8 - p * 0.6} />; })}
  </g>
));
