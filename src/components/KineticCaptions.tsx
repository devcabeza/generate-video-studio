import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_ZONE, THEME } from "../theme";
import { CaptionWord } from "../types";

interface KineticCaptionsProps {
  captions: CaptionWord[];
  offsetY?: number;
  highlightKeywords?: string[];
  accentColor?: string;
}

export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  captions,
  offsetY = SAFE_ZONE.captionsOffsetY,
  highlightKeywords = [],
  accentColor = THEME.colors.warning,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  // Find active word
  const activeIndex = captions.findIndex(
    (c) => currentTimeMs >= c.startMs && currentTimeMs <= c.endMs
  );

  // If no word is currently active, find closest previous or upcoming within 300ms
  const targetIndex =
    activeIndex !== -1
      ? activeIndex
      : captions.findIndex((c) => c.startMs > currentTimeMs);

  const resolvedIndex =
    activeIndex !== -1
      ? activeIndex
      : targetIndex > 0 && currentTimeMs - captions[targetIndex - 1].endMs < 600
      ? targetIndex - 1
      : -1;

  if (resolvedIndex === -1) {
    return null;
  }

  // Display a window of 3 to 4 words centered around the active word
  const windowSize = 3;
  const chunkStart = Math.floor(resolvedIndex / windowSize) * windowSize;
  const currentChunk = captions.slice(chunkStart, chunkStart + windowSize);

  return (
    <div
      style={{
        position: "absolute",
        top: offsetY,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 40px",
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "14px 18px",
          maxWidth: 960,
          backgroundColor: "rgba(18, 16, 15, 0.88)",
          backdropFilter: "blur(14px)",
          padding: "20px 34px",
          borderRadius: 24,
          border: "2px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.4)",
        }}
      >
        {currentChunk.map((word, idx) => {
          const globalIdx = chunkStart + idx;
          const isCurrent = globalIdx === activeIndex;
          const cleanWord = word.text.replace(/[.,!?¡¿:;]/g, "").toLowerCase();
          const isKeyword =
            /\d+%/.test(word.text) ||
            highlightKeywords.some((kw) => kw.toLowerCase() === cleanWord);

          const wordProgress = spring({
            frame: isCurrent ? frame - Math.floor((word.startMs / 1000) * fps) : 0,
            fps,
            config: { damping: 12, mass: 0.5, stiffness: 180 },
          });

          const scale = isCurrent ? interpolate(wordProgress, [0, 1], [0.95, 1.1]) : 1;
          const color = isCurrent
            ? accentColor
            : isKeyword
            ? THEME.colors.accent
            : "#f5f5f4";

          return (
            <span
              key={`${word.text}-${globalIdx}`}
              style={{
                fontFamily: THEME.fonts.sans,
                fontSize: 48,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color,
                transform: `scale(${scale})`,
                transition: "color 0.1s ease",
                textShadow: isCurrent
                  ? `0 0 24px ${accentColor}99`
                  : "0 2px 8px rgba(0, 0, 0, 0.5)",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
