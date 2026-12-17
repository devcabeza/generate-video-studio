import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { PainScene } from "./scenes/PainScene";
import { SolutionScene } from "./scenes/SolutionScene";
import rawWords from "./words.json";

export const GoFastBioReel: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        backgroundColor: "#0d0c0b",
        overflow: "hidden",
      }}
    >
      {/* Voiceover Audio */}
      <Audio src={staticFile("audio/gofastbio_voiceover.wav")} />

      {/* Sequential Scenes */}
      <Sequence from={0} durationInFrames={218} name="Hook Scene">
        <HookScene />
      </Sequence>

      <Sequence from={218} durationInFrames={137} name="Pain Scene">
        <PainScene />
      </Sequence>

      <Sequence from={355} durationInFrames={364} name="Solution Scene">
        <SolutionScene />
      </Sequence>

      <Sequence from={719} durationInFrames={106} name="CTA Scene">
        <CtaScene />
      </Sequence>

      {/* Persistent Kinetic Captions (Always synchronized across scenes) */}
      <KineticCaptions captions={rawWords} offsetY={1380} />
    </div>
  );
};
