import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import { AnalyticsCtaScene } from "./scenes/analytics/AnalyticsCtaScene";
import { AnalyticsHookScene } from "./scenes/analytics/AnalyticsHookScene";
import { AnalyticsPainScene } from "./scenes/analytics/AnalyticsPainScene";
import { AnalyticsSolutionScene } from "./scenes/analytics/AnalyticsSolutionScene";
import analyticsWords from "./analytics_words.json";

export const GoFastBioAnalyticsReel: React.FC = () => {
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
      <Audio src={staticFile("audio/gfb_analytics_voiceover.wav")} />

      {/* Part 1: Hook (0 - 192) */}
      <Sequence from={0} durationInFrames={192} name="Analytics Hook">
        <AnalyticsHookScene />
      </Sequence>

      {/* Part 2: Pain (192 - 433) */}
      <Sequence from={192} durationInFrames={241} name="Analytics Pain">
        <AnalyticsPainScene />
      </Sequence>

      {/* Part 3: Solution (433 - 718) */}
      <Sequence from={433} durationInFrames={285} name="Analytics Solution">
        <AnalyticsSolutionScene />
      </Sequence>

      {/* Part 4: CTA (718 - 830) */}
      <Sequence from={718} durationInFrames={112} name="Analytics CTA">
        <AnalyticsCtaScene />
      </Sequence>

      <KineticCaptions captions={analyticsWords} offsetY={1380} />
    </div>
  );
};
