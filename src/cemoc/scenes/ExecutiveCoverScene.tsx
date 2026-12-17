import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CEMOC_COLORS, CEMOC_FONTS, CemocLogoMark } from "../theme";

const PILLS = [
  "01 · Diagnóstico",
  "02 · Demo en vivo",
  "03 · Enlace interactivo",
] as const;

/**
 * Crisp 2.5-second (75 frames) executive opener with zero dead time.
 */
export const ExecutiveCoverScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const brandSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const lineWidth = interpolate(frame, [10, 34], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtleZoom = interpolate(frame, [0, durationInFrames], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, #07211C 0%, ${CEMOC_COLORS.forestDeep} 48%, #0E3C34 100%)`,
        fontFamily: CEMOC_FONTS.body,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(77, 212, 188, 0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "46px 46px",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -150,
          right: -120,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(77, 212, 188, 0.24) 0%, rgba(7, 33, 28, 0) 70%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "160px 76px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 48,
          scale: `${subtleZoom}`,
        }}
      >
        {/* Prepared-for lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            opacity: interpolate(brandSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(brandSpring, [0, 1], [24, 0])}px`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 12,
              padding: "11px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(77, 212, 188, 0.14)",
              border: "1.5px solid rgba(77, 212, 188, 0.4)",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: CEMOC_COLORS.mintGlow,
              }}
            />
            <span
              style={{
                color: CEMOC_COLORS.mintGlow,
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              PROPUESTA WEB · PREPARADA PARA CEMOC
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <CemocLogoMark light size={76} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: CEMOC_FONTS.display,
                  fontSize: 52,
                  fontWeight: 800,
                  color: CEMOC_COLORS.white,
                  lineHeight: 1,
                }}
              >
                CEMOC
              </span>
              <span style={{ fontSize: 24, color: "rgba(255,255,255,0.75)" }}>
                Centro de Especialidades Médicas · San Cristóbal
              </span>
            </div>
          </div>
        </div>

        {/* Direct Punchy Value Hook */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 26,
            opacity: interpolate(titleSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(titleSpring, [0, 1], [32, 0])}px`,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -1.8,
              color: CEMOC_COLORS.white,
            }}
          >
            Cómo convertir búsquedas en{" "}
            <span style={{ color: CEMOC_COLORS.mintGlow }}>
              citas médicas 24/7
            </span>
          </h1>

          <div
            style={{
              width: "100%",
              height: 4,
              backgroundColor: "rgba(255,255,255,0.12)",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${lineWidth}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${CEMOC_COLORS.mintGlow}, ${CEMOC_COLORS.tealPrimary})`,
              }}
            />
          </div>
        </div>

        {/* Fast 3-part agenda chips */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {PILLS.map((label, idx) => {
            const s = spring({
              frame: Math.max(0, frame - (16 + idx * 6)),
              fps,
              config: { damping: 16, stiffness: 180 },
            });
            return (
              <div
                key={label}
                style={{
                  padding: "14px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(77, 212, 188, 0.28)",
                  color: CEMOC_COLORS.white,
                  fontSize: 22,
                  fontWeight: 700,
                  opacity: interpolate(s, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(s, [0, 1], [20, 0])}px`,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
