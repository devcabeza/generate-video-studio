import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import rawWords from "./manifesto_words.json";
import { ManifestoAuthorityScene } from "./scenes/manifesto/ManifestoAuthorityScene";
import { ManifestoCtaScene } from "./scenes/manifesto/ManifestoCtaScene";
import { ManifestoHookScene } from "./scenes/manifesto/ManifestoHookScene";
import { ManifestoPivotScene } from "./scenes/manifesto/ManifestoPivotScene";

export const ManifestoReel: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        backgroundColor: "#090a0f",
        overflow: "hidden",
      }}
    >
      {/* Manifesto Voiceover Audio */}
      <Audio src={staticFile("audio/manifesto_voiceover.wav")} />

      {/* Sequential Scenes */}
      <Sequence from={0} durationInFrames={176} name="Hook Scene">
        <ManifestoHookScene />
      </Sequence>

      <Sequence from={176} durationInFrames={230} name="Authority Scene">
        <ManifestoAuthorityScene />
      </Sequence>

      <Sequence from={406} durationInFrames={230} name="Pivot Scene">
        <ManifestoPivotScene />
      </Sequence>

      <Sequence from={636} durationInFrames={219} name="CTA Scene">
        <ManifestoCtaScene />
      </Sequence>

      {/* Persistent Kinetic Captions */}
      <KineticCaptions captions={rawWords} offsetY={1380} />
    </div>
  );
};
