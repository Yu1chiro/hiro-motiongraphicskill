import React from "react";
import {Sequence, useCurrentFrame} from "remotion";
import {ease, prog, uid} from "./core";
import {SceneBg, BgProps} from "./bg";

export type Dir = "fade" | "up" | "down" | "left" | "right" | "zoom" | "wipe" | "none";
type SP = {from: number; dur: number; i?: number; enter?: Dir; exit?: Dir; tr?: number; last?: boolean; bg?: BgProps | false; children?: React.ReactNode};

/** Scene: from & dur dalam frame. Bagian ke scene berikutnya tumpang tindih `tr` frame. */
export const Scene: React.FC<SP> = (p) => {
  const tr = p.tr ?? 12;
  return (
    <Sequence from={p.from} durationInFrames={p.dur + (p.last ? 0 : tr)} layout="none">
      <Inner {...p} tr={tr} />
    </Sequence>
  );
};

const Inner: React.FC<SP & {tr: number}> = ({dur, i = 0, enter = "fade", exit = "fade", tr, last, bg, children}) => {
  const f = useCurrentFrame();
  const id = "w" + uid(React.useId());
  const qa = enter === "none" ? 0 : 1 - prog(f, 0, tr, ease.inOut);
  const qb = last || exit === "none" ? 0 : prog(f, dur, tr, ease.inOut);
  let dx = 0, dy = 0, sc = 1, op = 1, clip: [number, number] | null = null;
  const apply = (d: Dir, q: number, out: boolean) => {
    if (q <= 0) return;
    const s = out ? -1 : 1;
    if (d === "fade") op *= 1 - q;
    if (d === "up") { dy += s * q * 420; op *= 1 - q * 0.7; }
    if (d === "down") { dy -= s * q * 420; op *= 1 - q * 0.7; }
    if (d === "left") { dx += s * q * 640; op *= 1 - q * 0.6; }
    if (d === "right") { dx -= s * q * 640; op *= 1 - q * 0.6; }
    if (d === "zoom") { sc *= out ? 1 + q * 0.25 : 0.8 + 0.2 * (1 - q); op *= 1 - q; }
    if (d === "wipe") clip = out ? [1080 * q, 1080] : [0, 1080 * (1 - q)];
  };
  apply(enter, qa, false);
  apply(exit, qb, true);
  const wipe = clip as [number, number] | null;
  return (
    <g opacity={op} transform={`translate(${dx} ${dy}) translate(540 960) scale(${sc}) translate(-540 -960)`} clipPath={wipe ? `url(#${id})` : undefined}>
      {wipe && <clipPath id={id}><rect x={wipe[0]} y={0} width={Math.max(0, wipe[1] - wipe[0])} height={1920} /></clipPath>}
      {bg !== false && <SceneBg scene={i} {...(bg || {})} />}
      {children}
    </g>
  );
};
