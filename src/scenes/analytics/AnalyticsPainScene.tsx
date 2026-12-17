import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const AnalyticsPainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const b1Spring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const b2Spring = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const b3Spring = spring({ frame: frame - 45, fps, config: { damping: 12 } });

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
        padding: "160px 48px 240px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          textAlign: "center",
          zIndex: 10,
          transform: `scale(${titleSpring})`,
          opacity: titleSpring,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            color: "#38bdf8",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          El Error de Navegación
        </span>
        <h2
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 62,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Navegar a Ciegas
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          width: "100%",
          maxWidth: 680,
          zIndex: 10,
        }}
      >
        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(b1Spring, [0, 1], [-60, 0])}px)`,
            opacity: b1Spring,
          }}
        >
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 700, color: "#d6d3d1" }}>
            👉 "Mi nuevo canal de Youtube"
          </span>
          <span style={{ fontFamily: "monospace", fontSize: 20, color: "#ef4444", fontWeight: 800 }}>
            0 Clics
          </span>
        </div>

        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(b2Spring, [0, 1], [60, 0])}px)`,
            opacity: b2Spring,
          }}
        >
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 700, color: "#d6d3d1" }}>
            🎧 "Episodio de Podcast #12"
          </span>
          <span style={{ fontFamily: "monospace", fontSize: 20, color: "#ef4444", fontWeight: 800 }}>
            1 Clic (tú mismo)
          </span>
        </div>

        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            border: "2px solid rgba(239, 68, 68, 0.4)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${b3Spring})`,
            opacity: b3Spring,
          }}
        >
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 800, color: "#ffffff" }}>
            Cero Telemetría: No sabes qué vende
          </span>
          <span style={{ fontSize: 24 }}>📉</span>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
