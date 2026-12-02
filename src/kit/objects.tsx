import React from "react";
import {clamp01, mk} from "./core";

export const Phone = mk<{text?: string}>((k, p) => (
  <g>
    <rect x="-62" y="-110" width="124" height="220" rx="24" fill={k.ink} /><rect x="-54" y="-98" width="108" height="196" rx="14" fill={k.soft} />
    <rect x="-18" y="-104" width="36" height="8" rx="4" fill={k.ink} />
    {p.text ? <text textAnchor="middle" dominantBaseline="central" fontSize="30" fontWeight="800" fill={k.c}>{p.text}</text> : <g><rect x="-40" y="-76" width="80" height="50" rx="10" fill={k.c} /><rect x="-40" y="-14" width="80" height="12" rx="6" fill={k.paper} /><rect x="-40" y="8" width="56" height="12" rx="6" fill={k.paper} /><circle cx="0" cy="62" r="18" fill={k.a} /></g>}
  </g>
));
export const Laptop = mk((k) => (
  <g>
    <rect x="-88" y="-76" width="176" height="116" rx="12" fill={k.ink} /><rect x="-78" y="-66" width="156" height="96" rx="6" fill={k.soft} />
    <rect x="-60" y="-50" width="60" height="10" rx="5" fill={k.c} /><rect x="-60" y="-30" width="100" height="10" rx="5" fill={k.paper} /><rect x="-60" y="-10" width="76" height="10" rx="5" fill={k.paper} /><circle cx="52" cy="6" r="14" fill={k.a} />
    <path d="M-116 44 H116 L100 62 H-100Z" fill={k.mute} />
  </g>
));
export const Coin = mk<{symbol?: string}>((k, p) => (
  <g style={{transformBox: "fill-box"}}>
    <ellipse rx={Math.abs(Math.cos(k.frame / 18)) * 86 + 6} ry="86" fill={k.a} /><ellipse rx={Math.abs(Math.cos(k.frame / 18)) * 68 + 4} ry="68" fill="none" stroke={k.paper} strokeOpacity=".5" strokeWidth="6" />
    <text textAnchor="middle" dominantBaseline="central" fontSize="76" fontWeight="900" fill={k.ink} opacity={Math.abs(Math.cos(k.frame / 18))} transform={`scale(${Math.abs(Math.cos(k.frame / 18))} 1)`}>{p.symbol ?? "$"}</text>
  </g>
));
export const Gear = mk((k) => (
  <g transform={`rotate(${k.frame * 1.5})`}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x="-14" y="-104" width="28" height="38" rx="6" fill={k.c} transform={`rotate(${i * 45})`} />)}
    <circle r="78" fill={k.c} /><circle r="34" fill={k.paper} />
  </g>
));
export const Lock = mk<{open?: boolean}>((k, p) => (
  <g>
    <path d={p.open ? "M-44 -20 V-56 A44 44 0 0 1 44 -56" : "M-44 -20 V-56 A44 44 0 0 1 44 -56 V-20"} fill="none" stroke={k.ink} strokeWidth="18" strokeLinecap="round" />
    <rect x="-70" y="-26" width="140" height="112" rx="20" fill={k.c} /><circle cy="22" r="14" fill={k.a} /><rect x="-5" y="26" width="10" height="26" rx="4" fill={k.a} />
  </g>
));
export const Heart = mk((k) => (
  <path d="M0 90 C-120 10 -96 -80 -44 -80 C-18 -80 -4 -64 0 -50 C4 -64 18 -80 44 -80 C96 -80 120 10 0 90Z" fill={k.a} transform={`scale(${1 + 0.06 * Math.max(0, Math.sin(k.frame / 5))})`} />
));
export const Check = mk((k, p) => (
  <g><circle r="94" fill={k.c} /><path d="M-44 4 L-12 36 L48 -30" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(p.progress ?? 1)} stroke={k.paper} strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
));
export const Cross = mk((k) => (<g><circle r="94" fill={k.a} /><path d="M-38 -38 L38 38 M38 -38 L-38 38" stroke={k.paper} strokeWidth="22" strokeLinecap="round" /></g>));
export const Question = mk((k) => (
  <g><circle r="94" fill={k.c} /><text textAnchor="middle" dominantBaseline="central" y="6" fontSize="130" fontWeight="900" fill={k.paper}>?</text></g>
));
export const Exclaim = mk((k) => (
  <g><circle r="94" fill={k.a} /><rect x="-10" y="-60" width="20" height="74" rx="10" fill={k.ink} /><circle cy="46" r="12" fill={k.ink} /></g>
));
export const Magnifier = mk((k) => (
  <g transform={`rotate(${Math.sin(k.frame / 20) * 5})`}>
    <circle cx="-14" cy="-14" r="70" fill={k.soft} stroke={k.c} strokeWidth="16" /><path d="M38 38 L96 96" stroke={k.ink} strokeWidth="22" strokeLinecap="round" /><path d="M-52 -30 A40 40 0 0 1 -20 -56" stroke={k.paper} strokeWidth="10" fill="none" strokeLinecap="round" />
  </g>
));
export const Bell = mk((k) => (
  <g transform={`rotate(${Math.sin(k.frame / 3) * (k.frame % 60 < 24 ? 12 : 0)} 0 -90)`}>
    <path d="M0 -92 C-60 -92 -64 -20 -70 30 L-84 56 H84 L70 30 C64 -20 60 -92 0 -92Z" fill={k.a} /><circle cy="72" r="16" fill={k.ink} /><circle cy="-98" r="10" fill={k.ink} />
  </g>
));
export const Mail = mk((k) => (
  <g><rect x="-100" y="-66" width="200" height="132" rx="16" fill={k.paper} stroke={k.c} strokeWidth="8" /><path d="M-96 -58 L0 12 L96 -58" fill="none" stroke={k.c} strokeWidth="8" strokeLinejoin="round" /><circle cx="78" cy="-58" r="18" fill={k.a} /></g>
));
export const Wifi = mk((k) => (
  <g fill="none" stroke={k.c} strokeWidth="18" strokeLinecap="round">
    {[100, 66, 34].map((r, i) => <path key={r} d={`M${-r} ${40 - r * 0.2} A${r * 1.2} ${r * 1.2} 0 0 1 ${r} ${40 - r * 0.2}`} opacity={clamp01(1 - Math.max(0, (k.frame % 45) / 45 - i * 0.3) * 0.7)} transform="translate(0 -20)" />)}
    <circle cy="28" r="10" fill={k.a} stroke="none" />
  </g>
));
export const Chat = mk<{text?: string}>((k, p) => (
  <g>
    <path d="M-100 -70 H100 Q116 -70 116 -54 V30 Q116 46 100 46 H-20 L-64 86 V46 H-100 Q-116 46 -116 30 V-54 Q-116 -70 -100 -70Z" fill={k.c} />
    {p.text ? <text textAnchor="middle" dominantBaseline="central" y="-12" fontSize="36" fontWeight="800" fill={k.paper}>{p.text}</text> : [-40, 0, 40].map((x, i) => <circle key={x} cx={x} cy={-12 - Math.max(0, Math.sin(k.frame / 4 - i)) * 8} r="10" fill={k.paper} />)}
  </g>
));
export const Target = mk((k) => (
  <g>
    {[96, 66, 36].map((r, i) => <circle key={r} r={r} fill={i % 2 ? k.paper : k.c} stroke={k.c} strokeWidth="4" />)}<circle r="12" fill={k.a} />
    <path d="M10 -10 L100 -100 M72 -100 H100 V-72" stroke={k.ink} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
));
export const Flag = mk((k) => (
  <g><rect x="-60" y="-100" width="10" height="210" rx="5" fill={k.ink} />
    <path d={`M-50 -96 Q-10 ${-120 + Math.sin(k.frame / 6) * 8} 30 -96 T110 -96 V-20 Q70 ${-4 + Math.sin(k.frame / 6) * 8} 30 -20 T-50 -20Z`} fill={k.c} /></g>
));
export const Calendar = mk<{day?: string}>((k, p) => (
  <g>
    <rect x="-94" y="-86" width="188" height="176" rx="18" fill={k.paper} /><path d="M-94 -68 A18 18 0 0 1 -76 -86 H76 A18 18 0 0 1 94 -68 V-30 H-94Z" fill={k.c} />
    {[-50, 50].map((x) => <rect key={x} x={x - 6} y="-104" width="12" height="34" rx="6" fill={k.ink} />)}
    {p.day ? <text textAnchor="middle" dominantBaseline="central" y="30" fontSize="84" fontWeight="900" fill={k.c}>{p.day}</text> : Array.from({length: 12}, (_, i) => <rect key={i} x={-72 + (i % 4) * 38} y={-14 + Math.floor(i / 4) * 34} width="26" height="22" rx="5" fill={i === 6 ? k.a : k.soft} />)}
  </g>
));
export const Shield = mk((k) => (
  <g><path d="M0 -104 L88 -70 V0 Q88 70 0 106 Q-88 70 -88 0 V-70Z" fill={k.c} /><path d="M-40 4 L-10 34 L44 -28" stroke={k.paper} strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
));
export const Document = mk((k) => (
  <g><path d="M-70 -100 H30 L78 -52 V100 H-70Z" fill={k.paper} stroke={k.c} strokeWidth="8" strokeLinejoin="round" /><path d="M30 -100 V-52 H78" fill={k.soft} stroke={k.c} strokeWidth="8" strokeLinejoin="round" />
    {[-30, 0, 30, 60].map((y, i) => <rect key={y} x="-48" y={y} width={i === 3 ? 60 : 100} height="12" rx="6" fill={i === 0 ? k.a : k.soft} />)}</g>
));
export const Cat = mk((k) => (
  <g>
    <path d="M-80 -40 L-70 -104 L-24 -70Z M80 -40 L70 -104 L24 -70Z" fill={k.c} /><circle cy="0" r="86" fill={k.c} />
    {[-30, 30].map((x) => <g key={x}><ellipse cx={x} cy="-8" rx="13" ry={k.frame % 90 < 4 ? 2 : 17} fill={k.paper} /><ellipse cx={x} cy="-8" rx="6" ry={k.frame % 90 < 4 ? 1 : 11} fill={k.ink} /></g>)}
    <path d="M-8 22 H8 L0 32Z" fill={k.a} /><path d="M0 32 Q-12 46 -24 38 M0 32 Q12 46 24 38 M-60 20 H-100 M-60 34 L-96 46 M60 20 H100 M60 34 L96 46" stroke={k.ink} strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
));
export const Fish = mk((k) => (
  <g transform={`translate(0 ${Math.sin(k.frame / 14) * 6})`}>
    <path d={`M70 0 L120 ${-40 + Math.sin(k.frame / 5) * 8} V${40 + Math.sin(k.frame / 5) * 8}Z`} fill={k.a} /><ellipse rx="86" ry="54" fill={k.c} /><circle cx="-46" cy="-12" r="12" fill={k.paper} /><circle cx="-44" cy="-12" r="6" fill={k.ink} />
    <path d="M-10 -40 Q20 0 -10 40" stroke={k.paper} strokeOpacity=".5" strokeWidth="6" fill="none" />
  </g>
));
export const Apple = mk((k) => (
  <g><path d="M0 -60 C-30 -90 -108 -60 -90 10 C-80 70 -40 100 0 82 C40 100 80 70 90 10 C108 -60 30 -90 0 -60Z" fill={k.c} /><path d="M0 -60 Q4 -90 24 -104" stroke={k.ink} strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M10 -84 Q44 -110 70 -84 Q36 -64 10 -84Z" fill={k.a} /><path d="M-60 -20 Q-66 10 -52 36" stroke={k.paper} strokeOpacity=".45" strokeWidth="10" fill="none" strokeLinecap="round" /></g>
));
