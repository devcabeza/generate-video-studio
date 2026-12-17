import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MigrationPainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const p1Spring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const p2Spring = spring({ frame: frame - 30, fps, config: { damping: 12 } });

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
          background: "radial-gradient(circle, rgba(147, 51, 234, 0.16) 0%, rgba(0,0,0,0) 70%)",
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
            color: "#c084fc",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          El Freno del Creador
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
          La Fricción Manual
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          width: "100%",
          maxWidth: 680,
          zIndex: 10,
        }}
      >
        <div
          style={{
            padding: "24px 32px",
            backgroundColor: "rgba(147, 51, 234, 0.1)",
            border: "2px solid rgba(147, 51, 234, 0.35)",
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(p1Spring, [0, 1], [-60, 0])}px)`,
            opacity: p1Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 36 }}>📋</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 800, color: "#ffffff" }}>
                Copiar títulos, URLs e iconos
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 17, color: "#d8b4fe" }}>
                Ventanas abiertas, enlaces mal pegados, errores 404
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, fontWeight: 900, color: "#ef4444" }}>
            FRUSTRANTE
          </span>
        </div>

        <div
          style={{
            padding: "24px 32px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px dashed rgba(255, 255, 255, 0.2)",
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(p2Spring, [0, 1], [60, 0])}px)`,
            opacity: p2Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 36 }}>🛑</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 800, color: "#ffffff" }}>
                Te quedas estancado en lo viejo
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 17, color: "#a1a1aa" }}>
                Sigues usando una herramienta obsoleta por pereza
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, fontWeight: 900, color: "#eab308" }}>
            BLOQUEO
          </span>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
