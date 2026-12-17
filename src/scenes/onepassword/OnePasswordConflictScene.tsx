import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OnePasswordConflictScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const step1Spring = spring({ frame: frame - 20, fps, config: { damping: 13 } });
  const step2Spring = spring({ frame: frame - 160, fps, config: { damping: 13 } });
  const step3Spring = spring({ frame: frame - 290, fps, config: { damping: 13 } });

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
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(0,0,0,0) 70%)",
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
            color: "#fbbf24",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          El Error de la Solución Obvia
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
          El Firewall Ya Perdió
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          width: "100%",
          maxWidth: 780,
          zIndex: 10,
        }}
      >
        {/* 1. Obvious solution */}
        <div
          style={{
            padding: "22px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            border: "1px dashed rgba(255, 255, 255, 0.22)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(step1Spring, [0, 1], [-50, 0])}px)`,
            opacity: step1Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 36 }}>🧱</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 25, fontWeight: 800, color: "#ffffff" }}>
                Firewalls y blindar la Base de Datos
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#a1a1aa" }}>
                Seguridad perimetral tradicional
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: "#94a3b8" }}>
            SALTADO
          </span>
        </div>

        {/* 2. Real vector */}
        <div
          style={{
            padding: "24px 28px",
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            border: "2px solid rgba(239, 68, 68, 0.5)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(step2Spring, [0, 1], [50, 0])}px)`,
            opacity: step2Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 36 }}>🐙</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 25, fontWeight: 800, color: "#ffffff" }}>
                GitHub de empleado → Pipeline CI/CD
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#fca5a5" }}>
                Código malicioso inyectado desde adentro
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: "#ef4444" }}>
            BRECHA
          </span>
        </div>

        {/* 3. Consequence */}
        <div
          style={{
            padding: "22px 28px",
            backgroundColor: "rgba(245, 158, 11, 0.1)",
            border: "2px solid rgba(245, 158, 11, 0.45)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateY(${interpolate(step3Spring, [0, 1], [30, 0])}px)`,
            opacity: step3Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 36 }}>🔑</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 25, fontWeight: 800, color: "#ffffff" }}>
                Acceso a secretos de infraestructura
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#fde68a" }}>
                Si entran por el build, ya saltaron la reja
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
