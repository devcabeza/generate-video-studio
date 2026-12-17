import React from "react";
import { Audio, staticFile } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AnimatedTechBackground } from "./components/AnimatedTechBackground";
import { KineticCaptions } from "./components/KineticCaptions";
import { SafeZoneOverlay } from "./components/SafeZoneOverlay";
import {
  NewsConflictData,
  NewsConflictScene,
  NewsCtaData,
  NewsCtaScene,
  NewsHookData,
  NewsHookScene,
  NewsPillarItem,
  NewsPillarsScene,
} from "./scenes/news/NewsScenes";
import { SAFE_ZONE, THEME } from "./theme";
import { CaptionWord } from "./types";

export interface NewsReelTemplateProps {
  audioFile: string;
  musicFile?: string;
  musicVolume?: number;
  captions: CaptionWord[];
  accentColor?: string;
  backgroundColor?: string;
  highlightKeywords?: string[];
  showCaptions?: boolean;
  showSafeZones?: boolean;
  durations: {
    hook: number;
    conflict: number;
    pillars: number;
    cta: number;
  };
  hook: NewsHookData;
  conflict: NewsConflictData;
  pillarsHeading: string;
  pillars: NewsPillarItem[];
  cta: NewsCtaData;
}

const TRANSITION_FRAMES = 10;

export const NewsReelTemplate: React.FC<NewsReelTemplateProps> = ({
  audioFile,
  musicFile,
  musicVolume = 0.09,
  captions,
  accentColor = THEME.colors.accent,
  backgroundColor = THEME.colors.bg,
  highlightKeywords = [],
  showCaptions = false,
  showSafeZones = false,
  durations,
  hook,
  conflict,
  pillarsHeading,
  pillars,
  cta,
}) => {
  return (
    <div
      style={{
        position: "relative",
        width: SAFE_ZONE.width,
        height: SAFE_ZONE.height,
        backgroundColor,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioFile)} />
      {musicFile ? <Audio src={staticFile(musicFile)} volume={musicVolume} loop /> : null}

      <AnimatedTechBackground
        accentColor={accentColor}
        backgroundColor={backgroundColor}
        showProgressBar
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durations.hook + TRANSITION_FRAMES}>
          <NewsHookScene data={hook} accentColor={accentColor} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={durations.conflict + TRANSITION_FRAMES}>
          <NewsConflictScene data={conflict} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={durations.pillars + TRANSITION_FRAMES}>
          <NewsPillarsScene
            heading={pillarsHeading}
            pillars={pillars}
            accentColor={accentColor}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={durations.cta}>
          <NewsCtaScene data={cta} accentColor={accentColor} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {showCaptions ? (
        <KineticCaptions
          captions={captions}
          offsetY={SAFE_ZONE.captionsOffsetY}
          highlightKeywords={highlightKeywords}
        />
      ) : null}

      <SafeZoneOverlay visible={showSafeZones} />
    </div>
  );
};
