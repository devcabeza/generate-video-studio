import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_ZONE, THEME } from "../theme";

interface AnimatedTechBackgroundProps {
  accentColor?: string;
  backgroundColor?: string;
  showProgressBar?: boolean;
}

export const AnimatedTechBackground: React.FC<AnimatedTechBackgroundProps> = ({
  accentColor = THEME.colors.accent,
  backgroundColor = THEME.colors.bg,
  showProgressBar = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const glowX = interpolate(Math.sin(frame / 45), [-1, 1], [38, 62]);
  const glowY = interpolate(Math.cos(frame / 60), [-1, 1], [22, 36]);
  const gridOffset = (frame * 0.4) % 64;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle drifting grid */}
      <div
        style={{
          position: "absolute",
          inset: -64,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          transform: `translate3d(0, ${gridOffset}px, 0)`,
        }}
      />

      {/* Ambient drifting radial glow */}
      <div
        style={{
          position: "absolute",
          top: `${glowY}%`,
          left: `${glowX}%`,
          transform: "translate(-50%, -50%)",
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}30 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(64px)",
        }}
      />

      {/* Top progress bar inside safe zone */}
      {showProgressBar && (
        <div
          style={{
            position: "absolute",
            top: SAFE_ZONE.top - 32,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.left,
            height: 6,
            borderRadius: THEME.radii.pill,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            overflow: "hidden",
            zIndex: 60,
          }}
        >
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              borderRadius: THEME.radii.pill,
              backgroundColor: accentColor,
              boxShadow: `0 0 16px ${accentColor}`,
            }}
          />
        </div>
      )}
    </div>
  );
};
