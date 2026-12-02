import React from "react";
import {useCurrentFrame} from "remotion";
import {Scene, Enter, Float, Txt, Pill, Underline, Plane, Cloud, Sun, Route, Wave, Arrow, BigNumber, Callout, prog, along, sec, Burst, ease} from "./kit";

// CONTOH. Ganti isi scene sesuai narasi. Aturan: pakai asset kit, jangan menggambar ulang.
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sun x={880} y={330} scale={1.2} progress={prog(f, 4, 20)} />
      <Float ax={20} ay={10}><Cloud x={220} y={420} scale={1.1} progress={prog(f, 10, 20)} /></Float>
      <Txt text="Bagaimana pesawat bisa terbang?" y={620} size={84} weight={900} hi={["terbang?"]} progress={prog(f, 8, 30)} />
      <Underline x={540} y={800} w={520} wavy progress={prog(f, 36, 20)} />
      <Float ay={16}><Plane x={540} y={1060} scale={2.1} rotate={-8} progress={prog(f, 14, 24)} /></Float>
    </>
  );
};
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const path: [number, number][] = [[140, 1240], [420, 1050], [700, 900], [940, 700]];
  const p = along(path, prog(f, 10, 70, ease.inOut));
  return (
    <>
      <Txt text="Rahasianya: sayap dan kecepatan" y={420} size={76} weight={900} hi={["sayap", "kecepatan"]} progress={prog(f, 4, 26)} />
      <Route pts={path} progress={prog(f, 4, 60)} />
      <Plane x={p.x} y={p.y} rotate={p.rotate} scale={1.6} />
      <Callout text="Sayap" x={300} y={820} tx={p.x - 20} ty={p.y} progress={prog(f, 50, 20)} />
      <Wave x={540} y={1760} />
    </>
  );
};
const S3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Txt text="Makin cepat, makin besar gaya angkat" y={420} size={76} weight={900} progress={prog(f, 4, 26)} />
      <BigNumber value={900} suffix=" km/j" y={760} size={150} progress={prog(f, 12, 50)} />
      <Burst x={540} y={760} r0={280} r1={420} progress={prog(f, 60, 20)} />
      <Enter from="left" at={20}><Plane x={540} y={1000} scale={2} /></Enter>
      <Arrow from={[300, 1160]} to={[800, 1160]} progress={prog(f, 30, 24)} />
      <Pill text="Gaya angkat naik" y={1250} progress={prog(f, 50, 16, ease.back)} />
    </>
  );
};

/** Susun scene: from/dur dalam frame. dur = lama tampil (frame); tr = lama transisi (tumpang tindih). */
export const Scenes: React.FC = () => (
  <>
    <Scene i={0} from={0} dur={sec(3.5)} enter="zoom" exit="left"><S1 /></Scene>
    <Scene i={1} from={sec(3.5)} dur={sec(3.5)} enter="left" exit="wipe"><S2 /></Scene>
    <Scene i={2} from={sec(7)} dur={sec(5)} enter="wipe" last><S3 /></Scene>
  </>
);
