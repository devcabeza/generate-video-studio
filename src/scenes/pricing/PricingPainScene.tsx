import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PricingPainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const p1Spring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const p2Spring = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const p3Spring = spring({ frame: frame - 45, fps, config: { damping: 12 } });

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
            color: "#f87171",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Funciones Básicas Secuestradas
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
          Paywalls por Todo
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
          width: "100%",
          maxWidth: 680,
          zIndex: 10,
        }}
      >
        {/* Trap 1 */}
        <div
          style={{
            padding: "22px 30px",
            backgroundColor: "rgba(239, 68, 68, 0.08)",
            border: "2px solid rgba(239, 68, 68, 0.35)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(p1Spring, [0, 1], [-60, 0])}px)`,
            opacity: p1Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>🔒</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 800, color: "#ffffff" }}>
                Cambiar color y fondo
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 17, color: "#fca5a5" }}>
                Bloqueado tras plan Pro ($15/mes)
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, color: "#ef4444", fontWeight: 800 }}>$$$</span>
        </div>

        {/* Trap 2 */}
        <div
          style={{
            padding: "22px 30px",
            backgroundColor: "rgba(239, 68, 68, 0.08)",
            border: "2px solid rgba(239, 68, 68, 0.35)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(p2Spring, [0, 1], [60, 0])}px)`,
            opacity: p2Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>🔒</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 800, color: "#ffffff" }}>
                Ver estadísticas reales
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 17, color: "#fca5a5" }}>
                Solo clics agregados sin detalle ($29/mes)
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, color: "#ef4444", fontWeight: 800 }}>$$$</span>
        </div>

        {/* Trap 3 */}
        <div
          style={{
            padding: "22px 30px",
            backgroundColor: "rgba(239, 68, 68, 0.08)",
            border: "2px solid rgba(239, 68, 68, 0.35)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${p3Spring})`,
            opacity: p3Spring,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>🔒</span>
            <div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 800, color: "#ffffff" }}>
                Quitar el logo de la plataforma
              </div>
              <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 17, color: "#fca5a5" }}>
                Tu perfil es publicidad gratuita para ellos
              </div>
            </div>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 20, color: "#ef4444", fontWeight: 800 }}>$$$</span>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
