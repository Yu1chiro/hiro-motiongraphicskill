import React from "react";
import {useCurrentFrame} from "remotion";
import {rnd, uid} from "./core";

export type BgProps = {scene?: number; preset?: keyof typeof PRESETS; grid?: "dots" | "lines" | "diagonal" | "perspective" | "none"; opacity?: number};
const PRESETS = {
  "pastel-sky": ["#EAF4FF", "#CFE5FF", "#9CC7FF"], sakura: ["#FFF1F5", "#FFDDE8", "#FFB8CF"], "mint-garden": ["#EFFBF3", "#CFF1DC", "#8EDDB0"],
  lavender: ["#F4F0FF", "#DED4FF", "#B7A4FF"], peach: ["#FFF4EC", "#FFDCC4", "#FFB68A"], cream: ["#FFFCF2", "#FFF1C9", "#FFD978"], sand: ["#F8F4EE", "#EADFCF", "#D3BFA2"],
} as const;
const ORDER = Object.keys(PRESETS) as (keyof typeof PRESETS)[];
const GRIDS = ["dots", "lines", "diagonal", "perspective", "none"] as const;

/** Latar pastel + grid + blob melayang. Pakai <SceneBg scene={i}/> di lapisan paling bawah tiap scene. */
export const SceneBg: React.FC<BgProps> = ({scene = 0, preset, grid, opacity = 1}) => {
  const f = useCurrentFrame();
  const id = uid(React.useId());
  const [c0, c1, c2] = PRESETS[preset ?? ORDER[scene % ORDER.length]];
  const g = grid ?? GRIDS[scene % GRIDS.length];
  const ox = (f * 0.4) % 60, oy = (f * 0.4) % 60;
  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient id={"g" + id} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient>
        <pattern id={"d" + id} width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="3" fill={c2} opacity="0.55" /></pattern>
        <pattern id={"l" + id} width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke={c2} strokeOpacity="0.35" strokeWidth="2" /></pattern>
        <pattern id={"x" + id} width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V60" stroke={c2} strokeOpacity="0.35" strokeWidth="2" /></pattern>
      </defs>
      <rect width="1080" height="1920" fill={`url(#g${id})`} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={200 + i * 340 + 40 * Math.sin(f / 70 + i * 2)} cy={380 + i * 520 + 30 * Math.cos(f / 60 + i)} r={230 + rnd(i + scene) * 90} fill={c2} opacity="0.22" />
      ))}
      {g === "dots" && <rect x={-60} y={-60} width="1200" height="2040" fill={`url(#d${id})`} transform={`translate(${ox} ${oy})`} />}
      {g === "lines" && <rect x={-60} y={-60} width="1200" height="2040" fill={`url(#l${id})`} transform={`translate(${ox} ${oy})`} />}
      {g === "diagonal" && <rect x={-60} y={-60} width="1200" height="2040" fill={`url(#x${id})`} transform={`translate(${ox} ${oy})`} />}
      {g === "perspective" && (
        <g stroke={c2} strokeOpacity="0.45" strokeWidth="2" fill="none">
          {Array.from({length: 13}, (_, i) => <line key={i} x1={540} y1={1180} x2={(i - 6) * 260 + 540} y2={1920} />)}
          {Array.from({length: 9}, (_, i) => { const y = 1180 + Math.pow((i + (f * 0.04) % 1) / 8, 2) * 740; return <line key={i} x1={0} y1={y} x2={1080} y2={y} />; })}
        </g>
      )}
    </g>
  );
};
