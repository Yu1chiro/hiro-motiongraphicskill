import React from "react";
import {mk, rnd} from "./core";

const SKINS = ["#F2C6A0", "#E8B088", "#C98E66", "#8D5A3C"];
type PP = {role?: "plain" | "student" | "teacher" | "worker" | "doctor"; pose?: "stand" | "wave" | "point" | "think" | "cheer"; skin?: string};
/** Orang flat. color = baju, accent = aksesori. */
export const Person = mk<PP>((k, p) => {
  const skin = p.skin ?? SKINS[0], pose = p.pose ?? "stand", f = k.frame, role = p.role ?? "plain";
  const bob = Math.sin(f / 18) * 2;
  const arm = (x1: number, y1: number, x2: number, y2: number) => <g><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={k.c} strokeWidth="22" strokeLinecap="round" /><circle cx={x2} cy={y2} r="11" fill={skin} /></g>;
  const w = Math.sin(f / 4) * 14;
  return (
    <g transform={`translate(0 ${bob})`}>
      <rect x="-26" y="70" width="22" height="64" rx="8" fill={k.ink} /><rect x="4" y="70" width="22" height="64" rx="8" fill={k.ink} />
      <rect x="-40" y="-14" width="80" height="102" rx="28" fill={k.c} />
      {role === "doctor" && <rect x="-8" y="-6" width="16" height="70" fill={k.paper} opacity=".6" />}
      {role === "teacher" && <path d="M-8 -14 L0 14 L8 -14Z" fill={k.a} />}
      {arm(-40, 2, -54, 64)}
      {pose === "wave" && arm(40, 2, 66, -30 + w)}{pose === "cheer" && <>{arm(40, 2, 62, -44 + w)}{arm(-40, 2, -62, -44 - w)}</>}
      {pose === "point" && arm(40, 2, 100, 6)}{pose === "think" && arm(40, 2, 20, -26)}{(pose === "stand") && arm(40, 2, 54, 64)}
      <circle cy="-52" r="38" fill={skin} /><path d="M-40 -56 Q-38 -96 0 -94 Q40 -96 40 -56 Q20 -76 -4 -70 Q-26 -66 -40 -56Z" fill={k.ink} />
      <circle cx="-13" cy="-48" r="4.5" fill={k.ink} /><circle cx="13" cy="-48" r="4.5" fill={k.ink} /><path d="M-10 -32 Q0 -24 10 -32" stroke={k.ink} strokeWidth="4" fill="none" strokeLinecap="round" />
      {role === "student" && <path d="M-34 -84 L0 -102 L34 -84 L0 -68Z" fill={k.a} />}
      {role === "worker" && <path d="M-42 -76 A42 38 0 0 1 42 -76Z" fill={k.a} />}
      {role === "teacher" && <g fill="none" stroke={k.ink} strokeWidth="4"><circle cx="-14" cy="-50" r="11" /><circle cx="14" cy="-50" r="11" /><path d="M-3 -50 H3" /></g>}
      {role === "doctor" && <rect x="-14" y="-90" width="28" height="10" rx="3" fill={k.paper} />}
    </g>
  );
});
/** Kerumunan kecil: n orang berjajar (warna baju bervariasi dari seed tetap). */
export const Crowd = mk<{n?: number; gap?: number}>((k, p) => {
  const n = p.n ?? 4, gap = p.gap ?? 120, cols = [k.c, k.a, k.mute, k.ink];
  return <g>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${(i - (n - 1) / 2) * gap} ${(i % 2) * 14}) scale(.6)`}><g transform={`translate(0 ${Math.sin(k.frame / 14 + i * 2) * 4})`}>
    <rect x="-26" y="70" width="22" height="64" rx="8" fill={k.ink} /><rect x="4" y="70" width="22" height="64" rx="8" fill={k.ink} /><rect x="-40" y="-14" width="80" height="102" rx="28" fill={cols[i % 4]} />
    <circle cy="-52" r="38" fill={SKINS[Math.floor(rnd(i + 3) * 4)]} /><path d="M-40 -56 Q-38 -96 0 -94 Q40 -96 40 -56 Q20 -76 -4 -70 Q-26 -66 -40 -56Z" fill={k.ink} /></g></g>)}</g>;
});
