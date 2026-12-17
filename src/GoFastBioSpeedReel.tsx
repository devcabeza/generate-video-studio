import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import { SpeedCtaScene } from "./scenes/speed/SpeedCtaScene";
import { SpeedHookScene } from "./scenes/speed/SpeedHookScene";
import { SpeedPainScene } from "./scenes/speed/SpeedPainScene";
import { SpeedSolutionScene } from "./scenes/speed/SpeedSolutionScene";
import speedWords from "./speed_words.json";

export const GoFastBioSpeedReel: React.FC = () => {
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
      {/* Human Voiceover Audio from recordings/GofastBioSpeedReel.mp3 */}
      <Audio src={staticFile("audio/gfb_speed_voiceover.wav")} />

      {/* Part 1: Hook (0 - 198) ~6.6s */}
      <Sequence from={0} durationInFrames={198} name="Speed Hook">
        <SpeedHookScene />
      </Sequence>

      {/* Part 2: Pain (198 - 498) ~10.0s */}
      <Sequence from={198} durationInFrames={300} name="Speed Pain">
        <SpeedPainScene />
      </Sequence>

      {/* Part 3: Solution (498 - 895) ~13.2s */}
      <Sequence from={498} durationInFrames={397} name="Speed Solution">
        <SpeedSolutionScene />
      </Sequence>

      {/* Part 4: CTA (895 - 1086) ~6.4s */}
      <Sequence from={895} durationInFrames={191} name="Speed CTA">
        <SpeedCtaScene />
      </Sequence>

      {/* Synchronized Kinetic Captions from Human Voice */}
      <KineticCaptions captions={speedWords} offsetY={1380} />
    </div>
  );
};
