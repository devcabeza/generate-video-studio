import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CemocFullWebPage } from "../CemocFullWebPage";
import {
  CEMOC_COLORS,
  CEMOC_FONTS,
  CemocLogoMark,
  StarRow,
} from "../theme";

const BEFORE_AFTER = [
  {
    before: "Citas perdidas de noche",
    after: "Agenda activa 24/7",
  },
  {
    before: "Recepción saturada",
    after: "Tarifas y médicos claros",
  },
  {
    before: "Invisible en Google",
    after: "Web móvil profesional",
  },
] as const;

const IMPLEMENTATION_STEPS = [
  { step: "1", label: "Pruebas la demo", desc: "En tu propio celular" },
  { step: "2", label: "Ajustamos datos", desc: "Médicos, tarifas y WhatsApp" },
  { step: "3", label: "Lanzamiento", desc: "Activa en tu dominio" },
] as const;

export type ProposalCloseSceneProps = {
  readonly ctaText: string;
};

/**
 * Tight 5.65-second (170 frames) closing scene with continuous micro-motion
 * and a frictionless micro-commitment CTA for WhatsApp or Email.
 */
export const ProposalCloseScene: React.FC<ProposalCloseSceneProps> = ({
  ctaText,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 150 },
  });

  const desktopSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 17, stiffness: 120 },
  });

  const phoneSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const matrixSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const floatY = Math.sin((frame / fps) * Math.PI * 1.8) * 5;
  const ctaGlow = 0.28 + 0.14 * Math.sin((frame / fps) * Math.PI * 3.2);
  const arrowNudge = Math.sin((frame / fps) * Math.PI * 4) * 5;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, #07211C 0%, ${CEMOC_COLORS.forest} 55%, #092620 100%)`,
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
          backgroundSize: "44px 44px",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 200,
          left: "50%",
          width: 780,
          height: 780,
          marginLeft: -390,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(77, 212, 188, 0.24) 0%, rgba(11, 46, 40, 0) 68%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "98px 58px 94px 58px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 22,
        }}
      >
        {/* Top Executive Summary Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
            opacity: interpolate(headerSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(headerSpring, [0, 1], [26, 0])}px`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(77, 212, 188, 0.14)",
              border: "1.5px solid rgba(77, 212, 188, 0.38)",
              color: CEMOC_COLORS.mintGlow,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 1.8,
            }}
          >
            03 · IMPACTO REAL PARA CEMOC
          </div>

          <h2
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.3,
              color: CEMOC_COLORS.white,
            }}
          >
            De invisible en Google a{" "}
            <span style={{ color: CEMOC_COLORS.mintGlow }}>
              clínica digital 24/7
            </span>
          </h2>
        </div>

        {/* Multi-Device Showcase: Desktop Browser + Smartphone */}
        <div
          style={{
            position: "relative",
            height: 540,
            width: "100%",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 12,
              width: 710,
              height: 450,
              borderRadius: 22,
              backgroundColor: CEMOC_COLORS.white,
              border: "2px solid rgba(255,255,255,0.22)",
              boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
              overflow: "hidden",
              opacity: interpolate(desktopSpring, [0, 1], [0, 1]),
              translate: `${interpolate(desktopSpring, [0, 1], [-40, 0])}px ${floatY * 0.5}px`,
            }}
          >
            <div
              style={{
                height: 34,
                backgroundColor: "#EFF4F3",
                borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
                padding: "0 14px",
                display: "flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              <div style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#F87171" }} />
              <div style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#FBBF24" }} />
              <div style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#34D399" }} />
              <span style={{ marginLeft: 10, fontSize: 12, color: CEMOC_COLORS.inkMuted, fontWeight: 600 }}>
                cemoc.com.ve
              </span>
            </div>
            <div
              style={{
                width: 920,
                transformOrigin: "top left",
                scale: `${710 / 920}`,
              }}
            >
              <CemocFullWebPage bookingSpecialty="Cardiología" bookingHighlighted />
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              right: 2,
              bottom: 0,
              width: 318,
              height: 520,
              borderRadius: 38,
              backgroundColor: "#0D1A18",
              padding: 11,
              border: "2.5px solid rgba(77, 212, 188, 0.45)",
              boxShadow: "0 34px 80px rgba(0, 0, 0, 0.58)",
              opacity: interpolate(phoneSpring, [0, 1], [0, 1]),
              translate: `0px ${interpolate(phoneSpring, [0, 1], [55, 0]) - floatY}px`,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 29,
                backgroundColor: CEMOC_COLORS.bgLight,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  backgroundColor: CEMOC_COLORS.forestDeep,
                  padding: "11px 14px 8px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  color: CEMOC_COLORS.white,
                  fontSize: 10.5,
                  fontWeight: 700,
                }}
              >
                <span>● Emergencias 24h</span>
                <span>San Cristóbal</span>
              </div>

              <div
                style={{
                  backgroundColor: CEMOC_COLORS.white,
                  padding: "10px 14px",
                  borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <CemocLogoMark size={22} />
                  <span style={{ fontFamily: CEMOC_FONTS.display, fontWeight: 800, fontSize: 14, color: CEMOC_COLORS.inkPrimary }}>
                    CEMOC
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: CEMOC_COLORS.tealPrimary,
                    color: CEMOC_COLORS.white,
                    fontSize: 10.5,
                    fontWeight: 700,
                    padding: "5px 11px",
                    borderRadius: 7,
                  }}
                >
                  Agendar
                </span>
              </div>

              <div
                style={{
                  padding: 13,
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontFamily: CEMOC_FONTS.display,
                    fontSize: 18,
                    fontWeight: 800,
                    lineHeight: 1.15,
                    color: CEMOC_COLORS.inkPrimary,
                  }}
                >
                  Especialistas médicos con citas 24/7
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ scale: "0.62", transformOrigin: "left center" }}>
                    <StarRow />
                  </div>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: CEMOC_COLORS.inkPrimary }}>
                    4.9 Google
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: CEMOC_COLORS.white,
                    borderRadius: 14,
                    padding: 12,
                    border: `1px solid ${CEMOC_COLORS.borderLight}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, color: CEMOC_COLORS.inkPrimary }}>
                    Agenda tu cita en línea
                  </span>
                  <div
                    style={{
                      height: 30,
                      borderRadius: 7,
                      backgroundColor: CEMOC_COLORS.mintSoft,
                      border: `1.5px solid ${CEMOC_COLORS.tealPrimary}`,
                      padding: "0 9px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: CEMOC_COLORS.inkPrimary,
                    }}
                  >
                    <span>Cardiología</span>
                    <span>▾</span>
                  </div>
                  <div
                    style={{
                      height: 30,
                      borderRadius: 7,
                      backgroundColor: CEMOC_COLORS.bgLight,
                      border: `1px solid ${CEMOC_COLORS.borderLight}`,
                      padding: "0 9px",
                      display: "flex",
                      alignItems: "center",
                      fontSize: 11,
                      fontWeight: 600,
                      color: CEMOC_COLORS.inkSecondary,
                    }}
                  >
                    Hoy 11 Dic · 7am – 12m
                  </div>
                  <div
                    style={{
                      height: 33,
                      borderRadius: 8,
                      backgroundColor: CEMOC_COLORS.tealPrimary,
                      color: CEMOC_COLORS.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11.5,
                      fontWeight: 700,
                    }}
                  >
                    Ver disponibilidad
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    backgroundColor: CEMOC_COLORS.coralSoft,
                    border: "1px solid rgba(217,75,56,0.28)",
                    borderRadius: 10,
                    padding: "8px 10px",
                    textAlign: "center",
                    color: CEMOC_COLORS.coralEmergency,
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  ● Emergencias 24 horas activas
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Before -> After Impact Matrix */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: interpolate(matrixSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(matrixSpring, [0, 1], [24, 0])}px`,
          }}
        >
          {BEFORE_AFTER.map((row) => (
            <div
              key={row.before}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 40px 1fr",
                alignItems: "center",
                padding: "13px 20px",
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(77, 212, 188, 0.22)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: "#FCA5A5", fontSize: 19, fontWeight: 900 }}>✕</span>
                <span style={{ fontSize: 21, color: "rgba(255,255,255,0.74)", fontWeight: 500 }}>
                  {row.before}
                </span>
              </div>
              <div style={{ textAlign: "center", color: CEMOC_COLORS.mintGlow, fontSize: 22, fontWeight: 800 }}>
                →
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: CEMOC_COLORS.mintGlow, fontSize: 20, fontWeight: 900 }}>✓</span>
                <span style={{ fontSize: 22, color: CEMOC_COLORS.white, fontWeight: 700 }}>
                  {row.after}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Step Next Steps + High-Conversion Micro-Commitment CTA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: interpolate(ctaSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(ctaSpring, [0, 1], [24, 0])}px`,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {IMPLEMENTATION_STEPS.map((st) => (
              <div
                key={st.step}
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: 16,
                  padding: "14px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      backgroundColor: CEMOC_COLORS.mintGlow,
                      color: CEMOC_COLORS.forestDeep,
                      fontFamily: CEMOC_FONTS.display,
                      fontSize: 15,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {st.step}
                  </span>
                  <span
                    style={{
                      fontFamily: CEMOC_FONTS.display,
                      fontSize: 19,
                      fontWeight: 800,
                      color: CEMOC_COLORS.white,
                    }}
                  >
                    {st.label}
                  </span>
                </div>
                <span style={{ fontSize: 16, color: "rgba(255,255,255,0.72)", lineHeight: 1.25 }}>
                  {st.desc}
                </span>
              </div>
            ))}
          </div>

          {/* Micro-commitment instruction box (NOT a passive button) */}
          <div
            style={{
              width: "100%",
              padding: "22px 28px",
              borderRadius: 22,
              backgroundColor: CEMOC_COLORS.mintGlow,
              color: CEMOC_COLORS.forestDeep,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              textAlign: "center",
              boxShadow: `0 18px 50px rgba(77, 212, 188, ${ctaGlow})`,
            }}
          >
            <span
              style={{
                fontFamily: CEMOC_FONTS.display,
                fontSize: 27,
                fontWeight: 800,
                lineHeight: 1.22,
              }}
            >
              {ctaText}
            </span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                flexShrink: 0,
                translate: `${arrowNudge}px 0px`,
              }}
            >
              →
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
