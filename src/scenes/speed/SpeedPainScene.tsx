import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SpeedPainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const card1Spring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const card2Spring = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const exitSpring = spring({ frame: frame - 50, fps, config: { damping: 14 } });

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
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Header */}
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
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            color: "#f59e0b",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          El Problema Técnico
        </span>
        <h2
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 64,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Páginas Gordas y Lentas
        </h2>
      </div>

      {/* Comparison cards */}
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
        {/* Card 1: Heavy payload */}
        <div
          style={{
            padding: "24px 32px",
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            border: "2px solid rgba(239, 68, 68, 0.4)",
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(card1Spring, [0, 1], [-80, 0])}px)`,
            opacity: card1Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 40 }}>📦</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
                3.2 MB de JavaScript
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#fca5a5" }}>
                Rastreadores, librerías y fuentes pesadas
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 900, color: "#ef4444" }}>
            LENTO
          </span>
        </div>

        {/* Card 2: User patience threshold */}
        <div
          style={{
            padding: "24px 32px",
            backgroundColor: "rgba(245, 158, 11, 0.12)",
            border: "2px solid rgba(245, 158, 11, 0.4)",
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(card2Spring, [0, 1], [80, 0])}px)`,
            opacity: card2Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 40 }}>⏳</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
                Límite de 2 segundos
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#fde68a" }}>
                Si tarda más, el usuario cierra la pantalla
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 900, color: "#f59e0b" }}>
            ABANDONO
          </span>
        </div>

        {/* Card 3: The X button exit */}
        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px dashed rgba(255, 255, 255, 0.2)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            transform: `scale(${exitSpring})`,
            opacity: exitSpring,
          }}
        >
          <span style={{ fontSize: 28, color: "#ef4444", fontWeight: 900 }}>✕</span>
          <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 700, color: "#d6d3d1" }}>
            El visitante nunca llegó a ver tus productos
          </span>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
