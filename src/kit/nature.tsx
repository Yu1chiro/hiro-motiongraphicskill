import React from "react";
import {mk, uid} from "./core";

export const Sun = mk((k) => (
  <g>
    <g transform={`rotate(${k.frame * 0.6})`}>{Array.from({length: 12}, (_, i) => <rect key={i} x="-6" y="-118" width="12" height="30" rx="6" fill={k.a} transform={`rotate(${i * 30})`} />)}</g>
    <circle r="68" fill={k.a} /><circle r="68" fill="none" stroke={k.paper} strokeOpacity=".35" strokeWidth="8" />
  </g>
));
export const Moon = mk((k) => (
  <g>
    <path d="M30 -100 A100 100 0 1 0 30 100 A130 130 0 0 1 30 -100Z" fill={k.a} />
    {[[70, -60, 8], [90, 20, 5], [50, 70, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * (0.8 + 0.2 * Math.sin(k.frame / 8 + i))} fill={k.a} />)}
  </g>
));
export const Cloud = mk((k) => (
  <g filter="url(#hshadow)" transform={`translate(${Math.sin(k.frame / 50) * 8} 0)`}>
    <rect x="-110" y="0" width="220" height="56" rx="28" fill={k.paper} /><circle cx="-42" cy="-6" r="44" fill={k.paper} /><circle cx="26" cy="-24" r="56" fill={k.paper} /><circle cx="76" cy="10" r="34" fill={k.paper} />
    <rect x="-110" y="40" width="220" height="16" rx="8" fill={k.soft} opacity=".7" />
  </g>
));
export const RainCloud = mk((k) => (
  <g>
    <g transform="translate(0 -30)"><rect x="-100" y="0" width="200" height="50" rx="25" fill={k.mute} /><circle cx="-36" cy="-4" r="40" fill={k.mute} /><circle cx="26" cy="-20" r="50" fill={k.mute} /></g>
    {Array.from({length: 7}, (_, i) => { const p = ((k.frame * 2 + i * 13) % 50) / 50; return <line key={i} x1={-76 + i * 25} y1={34 + p * 60} x2={-84 + i * 25} y2={54 + p * 60} stroke={k.c} strokeWidth="7" strokeLinecap="round" opacity={1 - p} />; })}
  </g>
));
export const Mountain = mk<{snow?: boolean}>((k, p) => (
  <g>
    <path d="M-150 100 L-40 -80 L70 100Z" fill={k.c} /><path d="M-10 100 L80 -30 L170 100Z" fill={k.mute} opacity=".85" />
    {p.snow !== false && <path d="M-40 -80 L-72 -26 L-52 -34 L-40 -18 L-24 -34 L-8 -26Z" fill={k.paper} />}
    <path d="M-40 -80 L-40 100 L70 100Z" fill={k.ink} opacity=".12" />
  </g>
));
export const Tree = mk((k) => (
  <g>
    <rect x="-12" y="20" width="24" height="84" rx="6" fill={k.ink} opacity=".75" />
    <circle cy="-30" r="62" fill={k.c} /><circle cx="-46" cy="14" r="46" fill={k.c} /><circle cx="46" cy="14" r="46" fill={k.c} /><circle cx="-18" cy="-44" r="18" fill={k.paper} opacity=".18" />
  </g>
));
export const Wave = mk<{w?: number; h?: number}>((k, p) => {
  const w = p.w ?? 1080, n = Math.ceil((w + 320) / 80), id = "wv" + uid(React.useId());
  const seg = Array.from({length: n}, () => "t80 0").join(" ");
  return (
    <g>
      <clipPath id={id}><rect x={-w / 2} y={-80} width={w} height={(p.h ?? 160) + 80} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${-w / 2 - 160} 0 q40 -${28 - i * 6} 80 0 ${seg} V400 H${-w / 2 - 160}Z`} transform={`translate(${((k.frame * (1 + i * 0.5) * (i % 2 ? -1 : 1)) % 160)} ${i * 22 - 20})`} fill={i === 0 ? k.soft : k.c} opacity={0.5 + i * 0.25} />)}
      </g>
    </g>
  );
});
export const Star = mk((k) => (
  <path d="M0 -100 L29 -34 L100 -28 L46 18 L62 90 L0 52 L-62 90 L-46 18 L-100 -28 L-29 -34Z" fill={k.a} transform={`rotate(${Math.sin(k.frame / 20) * 6})`} strokeLinejoin="round" stroke={k.a} strokeWidth="10" />
));
export const Flower = mk((k) => (
  <g>
    <path d="M0 20 V110" stroke={k.c} strokeWidth="10" strokeLinecap="round" /><path d="M0 80 Q-40 60 -52 84 Q-20 100 0 80Z" fill={k.c} />
    <g transform={`rotate(${Math.sin(k.frame / 25) * 5} 0 110)`}>{Array.from({length: 6}, (_, i) => <ellipse key={i} cy="-38" rx="26" ry="42" fill={k.a} opacity=".92" transform={`rotate(${i * 60})`} />)}<circle r="26" fill={k.ink} opacity=".8" /></g>
  </g>
));
export const Sakura = mk((k) => (
  <g transform={`rotate(${Math.sin(k.frame / 30) * 8})`}>
    {Array.from({length: 5}, (_, i) => <path key={i} d="M0 0 C-34 -40 -30 -92 0 -100 C30 -92 34 -40 0 0Z M0 -100 L-8 -88 L0 -92 L8 -88Z" fill={k.a} transform={`rotate(${i * 72})`} />)}
    <circle r="12" fill={k.paper} />{Array.from({length: 5}, (_, i) => <circle key={i} cy="-26" r="4" fill={k.c} transform={`rotate(${i * 72 + 36})`} />)}
  </g>
));
export const Ground = mk<{w?: number}>((k, p) => (
  <g><rect x={-(p.w ?? 1080) / 2} y="0" width={p.w ?? 1080} height="400" fill={k.c} /><rect x={-(p.w ?? 1080) / 2} y="0" width={p.w ?? 1080} height="18" fill={k.a} opacity=".7" /></g>
));
