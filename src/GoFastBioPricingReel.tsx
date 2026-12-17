import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import { PricingCtaScene } from "./scenes/pricing/PricingCtaScene";
import { PricingHookScene } from "./scenes/pricing/PricingHookScene";
import { PricingPainScene } from "./scenes/pricing/PricingPainScene";
import { PricingSolutionScene } from "./scenes/pricing/PricingSolutionScene";
import pricingWords from "./pricing_words.json";

export const GoFastBioPricingReel: React.FC = () => {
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
      <Audio src={staticFile("audio/gfb_pricing_voiceover.wav")} />

      {/* Part 1: Hook (0 - 280) */}
      <Sequence from={0} durationInFrames={280} name="Pricing Hook">
        <PricingHookScene />
      </Sequence>

      {/* Part 2: Pain (280 - 660) */}
      <Sequence from={280} durationInFrames={380} name="Pricing Pain">
        <PricingPainScene />
      </Sequence>

      {/* Part 3: Solution (660 - 1050) */}
      <Sequence from={660} durationInFrames={390} name="Pricing Solution">
        <PricingSolutionScene />
      </Sequence>

      {/* Part 4: CTA (1050 - 1225) */}
      <Sequence from={1050} durationInFrames={175} name="Pricing CTA">
        <PricingCtaScene />
      </Sequence>

      <KineticCaptions captions={pricingWords} offsetY={1380} />
    </div>
  );
};
