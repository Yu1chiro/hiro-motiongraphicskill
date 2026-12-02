import React from "react";
import {Audio, Composition, staticFile} from "remotion";
import {loadFont} from "@remotion/google-fonts/Poppins";
import {Stage, SubtitleTrack, parseTranscript} from "./kit";
import {AUDIO, FPS, KEYWORDS, THEME, TOTAL, TRANSCRIPT} from "./data";
import {Scenes} from "./scenes";
import {CATS, Gallery} from "./gallery";

loadFont("normal", {weights: ["600", "800", "900"], subsets: ["latin", "latin-ext"]});
const SEGMENTS = parseTranscript(TRANSCRIPT, FPS, TOTAL);

const Video: React.FC = () => (
  <>
    <Stage theme={THEME} overlay={<SubtitleTrack segments={SEGMENTS} keywords={KEYWORDS} />}>
      <Scenes />
    </Stage>
    {AUDIO && <Audio src={staticFile(AUDIO)} />}
  </>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    {Object.keys(CATS).flatMap((cat) =>
      Array.from({length: Math.ceil(CATS[cat].length / 12)}, (_, pg) => (
        <Composition key={cat + pg} id={`Gallery-${cat}-${pg + 1}`} component={Gallery} defaultProps={{cat, page: pg}} durationInFrames={120} fps={FPS} width={1080} height={1920} />
      ))
    )}
  </>
);
