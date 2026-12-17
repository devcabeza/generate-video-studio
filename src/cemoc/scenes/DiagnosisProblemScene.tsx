import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CEMOC_COLORS, CEMOC_FONTS } from "../theme";

const PROBLEMS = [
  {
    num: "01",
    title: "Invisibilidad al buscar en Google",
    impact: "Quien busca especialistas en San Cristóbal no encuentra tu web oficial y elige otra clínica.",
  },
  {
    num: "02",
    title: "Citas perdidas fuera de horario",
    impact: "De noche y fines de semana nadie puede reservar si solo atiendes por llamada o WhatsApp manual.",
  },
  {
    num: "03",
    title: "Recepción saturada de preguntas",
    impact: "Tu equipo pierde horas cada día repitiendo precios, horarios de médicos y dirección.",
  },
  {
    num: "04",
    title: "Falta de respaldo inmediato en urgencias",
    impact: "En una emergencia o primera visita, no encontrar datos claros frena la decisión del paciente.",
  },
] as const;

/**
 * Brisk 4.15-second (125 frames) diagnostic cascade:
 * 4 cards enter every 18 frames (0.6s) with immediate transition to the solution.
 */
export const DiagnosisProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 170 },
  });

  const bridgeSpring = spring({
    frame: Math.max(0, frame - 505),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFA",
        fontFamily: CEMOC_FONTS.body,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -160,
          right: -140,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(217, 75, 56, 0.09) 0%, rgba(248, 250, 250, 0) 70%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "120px 68px 115px 68px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: interpolate(headerSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(headerSpring, [0, 1], [26, 0])}px`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: CEMOC_COLORS.coralSoft,
              border: "1.5px solid rgba(217, 75, 56, 0.34)",
              color: CEMOC_COLORS.coralEmergency,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 1.8,
            }}
          >
            01 · DIAGNÓSTICO ACTUAL DE CEMOC
          </div>

          <h2
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: -1.5,
              color: CEMOC_COLORS.inkPrimary,
            }}
          >
            4 fugas de pacientes{" "}
            <span style={{ color: CEMOC_COLORS.coralEmergency }}>
              sin sitio web propio
            </span>
          </h2>
        </div>

        {/* Voice-synced diagnostic reveal:
            0: Google invisibility (global 3.0s)
            1: Lost after-hours bookings (global 8.0s -> local 165)
            2: Saturated reception (global 11.3s -> local 265)
            3: Urgent trust gap (global 15.2s -> local 380) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {PROBLEMS.map((prob, idx) => {
            const cardDelays = [15, 165, 265, 380] as const;
            const delay = cardDelays[idx];
            const nextDelay = idx < 3 ? cardDelays[idx + 1] : 505;
            const s = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            const isSpotlight = frame >= delay && frame < nextDelay;

            return (
              <div
                key={prob.num}
                style={{
                  backgroundColor: CEMOC_COLORS.white,
                  borderRadius: 24,
                  padding: "24px 26px",
                  border: `2px solid ${
                    isSpotlight
                      ? CEMOC_COLORS.coralEmergency
                      : CEMOC_COLORS.borderLight
                  }`,
                  boxShadow: isSpotlight
                    ? "0 18px 42px rgba(217, 75, 56, 0.14)"
                    : "0 8px 22px rgba(15, 36, 32, 0.04)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 20,
                  opacity: interpolate(s, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(s, [0, 1], [30, 0])}px`,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 15,
                    backgroundColor: CEMOC_COLORS.coralSoft,
                    border: "1.5px solid rgba(217, 75, 56, 0.3)",
                    color: CEMOC_COLORS.coralEmergency,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: CEMOC_FONTS.display,
                    fontSize: 22,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  ✕
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                  <span
                    style={{
                      fontFamily: CEMOC_FONTS.display,
                      fontSize: 28,
                      fontWeight: 800,
                      color: CEMOC_COLORS.inkPrimary,
                    }}
                  >
                    {prob.title}
                  </span>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 22,
                      lineHeight: 1.36,
                      color: CEMOC_COLORS.inkSecondary,
                    }}
                  >
                    {prob.impact}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: CEMOC_COLORS.forestDeep,
            borderRadius: 24,
            padding: "26px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 20px 46px rgba(11, 46, 40, 0.24)",
            opacity: interpolate(bridgeSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(bridgeSpring, [0, 1], [28, 0])}px`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 1.6,
                color: CEMOC_COLORS.mintGlow,
                textTransform: "uppercase",
              }}
            >
              Solución diseñada para CEMOC
            </span>
            <span
              style={{
                fontFamily: CEMOC_FONTS.display,
                fontSize: 28,
                fontWeight: 800,
                color: CEMOC_COLORS.white,
              }}
            >
              Mira cómo funciona en vivo tu nueva web →
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
