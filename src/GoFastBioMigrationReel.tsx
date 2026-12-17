import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import { MigrationCtaScene } from "./scenes/migration/MigrationCtaScene";
import { MigrationHookScene } from "./scenes/migration/MigrationHookScene";
import { MigrationPainScene } from "./scenes/migration/MigrationPainScene";
import { MigrationSolutionScene } from "./scenes/migration/MigrationSolutionScene";
import migrationWords from "./migration_words.json";

export const GoFastBioMigrationReel: React.FC = () => {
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
      <Audio src={staticFile("audio/gfb_migration_voiceover.wav")} />

      {/* Part 1: Hook (0 - 220) */}
      <Sequence from={0} durationInFrames={220} name="Migration Hook">
        <MigrationHookScene />
      </Sequence>

      {/* Part 2: Pain (220 - 605) */}
      <Sequence from={220} durationInFrames={385} name="Migration Pain">
        <MigrationPainScene />
      </Sequence>

      {/* Part 3: Solution (605 - 975) */}
      <Sequence from={605} durationInFrames={370} name="Migration Solution">
        <MigrationSolutionScene />
      </Sequence>

      {/* Part 4: CTA (975 - 1095) */}
      <Sequence from={975} durationInFrames={120} name="Migration CTA">
        <MigrationCtaScene />
      </Sequence>

      <KineticCaptions captions={migrationWords} offsetY={1380} />
    </div>
  );
};
