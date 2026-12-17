import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PhoneMockup } from "../components/PhoneMockup";

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrances
  const brandSpring = spring({ frame, fps, config: { damping: 14 } });
  const phoneSpring = spring({ frame: frame - 15, fps, config: { damping: 14, mass: 0.9 } });

  // Interactive step inside phone: frame 85 triggers the selection!
  const interactiveStep = frame >= 85 ? 1 : 0;

  // Floating benefit pills
  const pill1Spring = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const pill2Spring = spring({ frame: frame - 45, fps, config: { damping: 12 } });
  const pill3Spring = spring({ frame: frame - 60, fps, config: { damping: 12 } });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#0d0c0b",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "130px 48px 230px",
        overflow: "hidden",
      }}
    >
      {/* Background warm radial aura */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(232, 89, 60, 0.28) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Brand Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 28px",
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(12px)",
          borderRadius: 999,
          border: "2px solid rgba(232, 89, 60, 0.5)",
          transform: `scale(${brandSpring})`,
          opacity: brandSpring,
          zIndex: 10,
        }}
      >
        <div style={{ width: 34, height: 34 }}>
          <Img src={staticFile("gofastbio_logo.svg")} style={{ width: "100%", height: "100%" }} />
        </div>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 26,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "-0.02em",
          }}
        >
          GoFast<span style={{ color: "#e8593c" }}>Bio</span>
        </span>
      </div>

      {/* Phone Mockup Center */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          transform: `translateY(${interpolate(phoneSpring, [0, 1], [60, 0])}px) scale(${phoneSpring})`,
          opacity: phoneSpring,
        }}
      >
        <PhoneMockup interactiveStep={interactiveStep} />

        {/* Floating Feature Pills */}
        <div
          style={{
            position: "absolute",
            top: 140,
            right: -130,
            padding: "10px 20px",
            backgroundColor: "#1e1c1a",
            border: "2px solid #22c55e",
            borderRadius: 999,
            color: "#ffffff",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 18,
            fontWeight: 800,
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            transform: `scale(${pill1Spring})`,
            opacity: pill1Spring,
            whiteSpace: "nowrap",
          }}
        >
          ⚡ Carga en 0.2s
        </div>

        <div
          style={{
            position: "absolute",
            top: 360,
            left: -140,
            padding: "10px 20px",
            backgroundColor: "#1e1c1a",
            border: "2px solid #e8593c",
            borderRadius: 999,
            color: "#ffffff",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 18,
            fontWeight: 800,
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            transform: `scale(${pill2Spring})`,
            opacity: pill2Spring,
            whiteSpace: "nowrap",
          }}
        >
          🎯 Filtro en 1 seg
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 120,
            right: -140,
            padding: "10px 20px",
            backgroundColor: "#1e1c1a",
            border: "2px solid #3b82f6",
            borderRadius: 999,
            color: "#ffffff",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 18,
            fontWeight: 800,
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            transform: `scale(${pill3Spring})`,
            opacity: pill3Spring,
            whiteSpace: "nowrap",
          }}
        >
          💸 100% Gratis (MVP)
        </div>
      </div>

      {/* Spacer for captions */}
      <div style={{ height: 140 }} />
    </div>
  );
};
