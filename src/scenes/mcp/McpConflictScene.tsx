import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const McpConflictScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const p1Spring = spring({ frame: frame - 35, fps, config: { damping: 12 } });
  const p2Spring = spring({ frame: frame - 185, fps, config: { damping: 12 } });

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
        padding: "150px 48px 250px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 750,
          height: 750,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(239, 68, 68, 0.16) 0%, rgba(0,0,0,0) 70%)",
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
            color: "#fca5a5",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          El Cuello de Botella Anterior
        </span>
        <h2
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 58,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Por Qué No Escalaba
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          width: "100%",
          maxWidth: 800,
          zIndex: 10,
        }}
      >
        <div
          style={{
            padding: "28px 32px",
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            border: "2px solid rgba(239, 68, 68, 0.45)",
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(p1Spring, [0, 1], [-60, 0])}px)`,
            opacity: p1Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ fontSize: 40 }}>🧠</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
                Saturación de Contexto
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#fca5a5" }}>
                Decenas de definiciones cargadas al inicio
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: "#ef4444" }}>
            RUIDO
          </span>
        </div>

        <div
          style={{
            padding: "28px 32px",
            backgroundColor: "rgba(245, 158, 11, 0.1)",
            border: "2px solid rgba(245, 158, 11, 0.45)",
            borderRadius: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(p2Spring, [0, 1], [60, 0])}px)`,
            opacity: p2Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ fontSize: 40 }}>⏳</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
                Bloqueo Síncrono
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#fde68a" }}>
                Cada llamada congela tu sesión esperando respuesta
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: "#fbbf24" }}>
            LENTO
          </span>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
