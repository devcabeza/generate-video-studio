import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PhoneMockup } from "../../components/PhoneMockup";

export const SpeedSolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brandSpring = spring({ frame, fps, config: { damping: 14 } });
  const phoneSpring = spring({ frame: frame - 15, fps, config: { damping: 14, mass: 0.9 } });

  const pill1Spring = spring({ frame: frame - 25, fps, config: { damping: 12 } });
  const pill2Spring = spring({ frame: frame - 40, fps, config: { damping: 12 } });
  const pill3Spring = spring({ frame: frame - 55, fps, config: { damping: 12 } });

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
          width: 850,
          height: 850,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, rgba(0,0,0,0) 70%)",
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
          border: "2px solid rgba(16, 185, 129, 0.6)",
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
          GoFast<span style={{ color: "#10b981" }}>Bio</span>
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
        <PhoneMockup interactiveStep={1} />

        {/* Floating Feature Pills */}
        <div
          style={{
            position: "absolute",
            top: 130,
            right: -130,
            padding: "12px 24px",
            backgroundColor: "#10b981",
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 10px 30px rgba(16, 185, 129, 0.5)",
            transform: `scale(${pill1Spring})`,
            opacity: pill1Spring,
          }}
        >
          <span style={{ fontSize: 24 }}>⚡</span>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, fontWeight: 900, color: "#ffffff" }}>
            180ms de Carga
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            top: 290,
            left: -130,
            padding: "12px 24px",
            backgroundColor: "#18181b",
            borderRadius: 999,
            border: "2px solid #22c55e",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
            transform: `scale(${pill2Spring})`,
            opacity: pill2Spring,
          }}
        >
          <span style={{ fontSize: 22 }}>🚀</span>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, fontWeight: 800, color: "#86efac" }}>
            Blade SSR + Redis
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 120,
            right: -120,
            padding: "12px 24px",
            backgroundColor: "#18181b",
            borderRadius: 999,
            border: "2px solid #38bdf8",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
            transform: `scale(${pill3Spring})`,
            opacity: pill3Spring,
          }}
        >
          <span style={{ fontSize: 22 }}>🎯</span>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, fontWeight: 800, color: "#7dd3fc" }}>
            Cero Rebote Técnico
          </span>
        </div>
      </div>

      <div style={{ height: 20 }} />
    </div>
  );
};
