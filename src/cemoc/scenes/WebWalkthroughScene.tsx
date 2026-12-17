import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CemocFullWebPage } from "../CemocFullWebPage";
import { CEMOC_COLORS, CEMOC_FONTS, CemocLogoMark } from "../theme";

type SolutionChapter = {
  readonly id: string;
  readonly shortLabel: string;
  readonly start: number;
  readonly end: number;
  readonly headline: string;
  readonly highlight: string;
  readonly impact: string;
};

/**
 * 640 frames (~21.33s @ 30fps, global 21.67s..43.0s) synced directly to the
 * user's voiceover:
 *   0..310  (21.7s..32.0s): "En portada elige especialidad, Cardiología, horarios hoy en menos de 1 minuto"
 *   310..425 (32.0s..35.8s): "Tiene directorios médicos con filtros"
 *   425..515 (35.8s..38.8s): "tarifas claras para decidir rápido"
 *   515..640 (38.8s..43.0s): "botón de emergencia 24h y acceso directo a Google Maps"
 */
const CHAPTERS: readonly SolutionChapter[] = [
  {
    id: "booking",
    shortLabel: "01 Citas 24/7",
    start: 0,
    end: 297,
    headline: "Agenda en línea ",
    highlight: "en 1 minuto",
    impact: "Reservas 24/7 sin depender del teléfono de recepción.",
  },
  {
    id: "specialists",
    shortLabel: "02 Médicos",
    start: 297,
    end: 412,
    headline: "Directorio médico ",
    highlight: "con filtros vivos",
    impact: "Horarios, consultorios y reserva directa por especialista.",
  },
  {
    id: "pricing",
    shortLabel: "03 Tarifas",
    start: 412,
    end: 502,
    headline: "Tarifas claras ",
    highlight: "desde el clic 1",
    impact: "Menos preguntas repetitivas y pacientes decididos.",
  },
  {
    id: "clinic",
    shortLabel: "04 Respaldo 24h",
    start: 502,
    end: 627,
    headline: "Emergencias 24h ",
    highlight: "y Google Maps",
    impact: "Respaldo clínico oficial en todo San Cristóbal.",
  },
];

const easeInOutCubic = Easing.bezier(0.45, 0, 0.25, 1);

export const WebWalkthroughScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chapterIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => frame >= c.start && frame < c.end)
  );
  const activeChapter =
    CHAPTERS[chapterIndex === -1 ? CHAPTERS.length - 1 : chapterIndex];
  const localFrame = Math.max(0, frame - activeChapter.start);

  const titleSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 17, stiffness: 150 },
  });

  const chapterExitOpacity = interpolate(
    frame,
    [activeChapter.end - 10, activeChapter.end],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const isLastChapter = activeChapter.id === "clinic";
  const headerOpacity = isLastChapter
    ? interpolate(titleSpring, [0, 1], [0, 1])
    : Math.min(interpolate(titleSpring, [0, 1], [0, 1]), chapterExitOpacity);

  const browserEntry = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 115 },
  });

  // Dramatic 1.46x zoom on the Booking Widget while narrating Cardiología & horarios,
  // then 1.16x full-width framing across Specialists, Pricing, Emergencies & Google Maps.
  const webScale = interpolate(
    frame,
    [0, 26, 282, 312, 627],
    [1.16, 1.46, 1.46, 1.16, 1.16],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeInOutCubic,
    }
  );

  // Pan right onto Booking Widget during 1.46x zoom, then dead-center (0px) for full-width sections
  const webPanX = interpolate(
    frame,
    [0, 26, 282, 312, 627],
    [0, -155, -155, 0, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeInOutCubic,
    }
  );

  // Voice-synced vertical scroll calibrated to 1016x1313 viewport @ 1.16x scale
  const scrollY = interpolate(
    frame,
    [0, 26, 282, 317, 402, 432, 492, 522, 562, 597, 627],
    [40, 125, 125, 580, 580, 1185, 1185, 1740, 1770, 2320, 2365],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeInOutCubic,
    }
  );

  // Interactive UI states synced to exact spoken words:
  //   frame 145 (~26.5s): "por ejemplo, Cardiología"
  //   frame 210 (~28.7s): "y ve horarios disponibles hoy en menos de un minuto"
  //   frame 342 (~33.1s): "directorios médicos con filtros"
  //   frame 447 (~36.6s): "tarifas claras para decidir rápido"
  const bookingSpecialty = frame >= 145 ? "Cardiología" : "Medicina Interna";
  const bookingHighlighted = frame >= 210 && frame < 297;
  const activeSpecialtyFilter = frame >= 342 && frame < 412 ? 2 : 0;
  const highlightedRateRow =
    frame >= 437 && frame < 467 ? 0 : frame >= 467 && frame < 502 ? 1 : -1;

  const scrollbarTop = interpolate(scrollY, [40, 2365], [18, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, #07211C 0%, ${CEMOC_COLORS.forestDeep} 48%, #0E3730 100%)`,
        fontFamily: CEMOC_FONTS.body,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(77, 212, 188, 0.11) 1.5px, transparent 1.5px)",
          backgroundSize: "44px 44px",
          opacity: 0.5,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "76px 32px 68px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* Streamlined Top Header (no redundant problem box -> +25% bigger web viewport) */}
        <div
          style={{
            padding: "0 24px",
            minHeight: 230,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <CemocLogoMark light size={34} />
              <span
                style={{
                  fontFamily: CEMOC_FONTS.display,
                  fontSize: 21,
                  fontWeight: 800,
                  color: CEMOC_COLORS.mintGlow,
                  letterSpacing: 1.6,
                }}
              >
                02 · TU NUEVA WEB EN VIVO
              </span>
            </div>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.16)",
                color: "rgba(255,255,255,0.84)",
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              cemoc.com.ve
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              opacity: headerOpacity,
              translate: `0px ${interpolate(titleSpring, [0, 1], [22, 0])}px`,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: CEMOC_FONTS.display,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: -1.4,
                color: CEMOC_COLORS.white,
              }}
            >
              {activeChapter.headline}
              <span style={{ color: CEMOC_COLORS.mintGlow }}>
                {activeChapter.highlight}
              </span>
            </h2>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 25,
                fontWeight: 500,
                color: "#CCFBF1",
              }}
            >
              <span style={{ color: CEMOC_COLORS.mintGlow, fontWeight: 900 }}>✓</span>
              <span>{activeChapter.impact}</span>
            </div>
          </div>
        </div>

        {/* Enlarged Full-Width Browser Showcase (+25% larger, 134%-148% zoom inside) */}
        <div
          style={{
            position: "relative",
            width: 1016,
            height: 1365,
            borderRadius: 30,
            backgroundColor: "#142925",
            border: "2px solid rgba(255, 255, 255, 0.2)",
            boxShadow:
              "0 44px 100px rgba(0, 0, 0, 0.54), 0 0 0 1px rgba(77, 212, 188, 0.16)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            opacity: interpolate(browserEntry, [0, 1], [0, 1]),
            translate: `0px ${interpolate(browserEntry, [0, 1], [50, 0])}px`,
          }}
        >
          {/* Compact Browser Chrome */}
          <div
            style={{
              height: 52,
              backgroundColor: "#F1F5F4",
              borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
              padding: "0 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", gap: 9, alignItems: "center" }}>
              <div style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#F87171" }} />
              <div style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#FBBF24" }} />
              <div style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#34D399" }} />
            </div>

            <div
              style={{
                width: 480,
                height: 32,
                borderRadius: 9,
                backgroundColor: CEMOC_COLORS.white,
                border: `1px solid ${CEMOC_COLORS.borderLight}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontSize: 16,
                fontWeight: 600,
                color: CEMOC_COLORS.inkSecondary,
              }}
            >
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                <rect x="5" y="11" width="14" height="10" rx="2" stroke={CEMOC_COLORS.tealPrimary} strokeWidth="2.2" />
                <path d="M8 11V7a4 4 0 1 1 8 0v4" stroke={CEMOC_COLORS.tealPrimary} strokeWidth="2.2" />
              </svg>
              <span>cemoc.com.ve</span>
            </div>

            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: CEMOC_COLORS.tealPrimary,
                backgroundColor: CEMOC_COLORS.mintSoft,
                padding: "5px 12px",
                borderRadius: 8,
              }}
            >
              DEMO EN VIVO
            </div>
          </div>

          {/* High-Legibility Zoomed Web Viewport */}
          <div
            style={{
              position: "relative",
              flex: 1,
              backgroundColor: CEMOC_COLORS.white,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: 1016,
                display: "flex",
                justifyContent: "center",
                transformOrigin: "center top",
                translate: `${webPanX}px ${-scrollY}px`,
                scale: `${webScale}`,
              }}
            >
              <CemocFullWebPage
                bookingSpecialty={bookingSpecialty}
                bookingHighlighted={bookingHighlighted}
                activeSpecialtyFilter={activeSpecialtyFilter}
                highlightedRateRow={highlightedRateRow}
              />
            </div>

            <div
              style={{
                position: "absolute",
                right: 7,
                top: 0,
                width: 6,
                height: 150,
                borderRadius: 999,
                backgroundColor: "rgba(15, 36, 32, 0.22)",
                translate: `0px ${scrollbarTop}px`,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Compact 4-Step Tracker */}
        <div
          style={{
            margin: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 18,
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {CHAPTERS.map((chap, idx) => {
            const isCurrent = chap.id === activeChapter.id;
            const isPassed = idx < chapterIndex;
            return (
              <div
                key={chap.id}
                style={{
                  flex: 1,
                  padding: "10px 8px",
                  borderRadius: 12,
                  backgroundColor: isCurrent
                    ? CEMOC_COLORS.mintGlow
                    : isPassed
                      ? "rgba(77, 212, 188, 0.18)"
                      : "transparent",
                  color: isCurrent
                    ? CEMOC_COLORS.forestDeep
                    : isPassed
                      ? CEMOC_COLORS.mintGlow
                      : "rgba(255,255,255,0.55)",
                  textAlign: "center",
                  fontSize: 18,
                  fontWeight: isCurrent ? 800 : 600,
                }}
              >
                {chap.shortLabel}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
