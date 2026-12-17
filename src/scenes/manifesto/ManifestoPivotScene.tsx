import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ManifestoPivotScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const card1 = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const card2 = spring({ frame: frame - 28, fps, config: { damping: 12 } });
  const card3 = spring({ frame: frame - 42, fps, config: { damping: 12 } });
  const footerSpring = spring({ frame: frame - 55, fps, config: { damping: 12 } });

  const pulse = Math.sin(frame / 6) * 0.15 + 1;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#090a0f",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "160px 48px 240px",
        overflow: "hidden",
      }}
    >
      {/* Background radial emerald aura */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(0,0,0,0) 70%)",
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
        {/* Live Pill */}
        <div
          style={{
            padding: "8px 24px",
            backgroundColor: "rgba(16, 185, 129, 0.15)",
            border: "2px solid #10b981",
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              backgroundColor: "#10b981",
              borderRadius: "50%",
              transform: `scale(${pulse})`,
            }}
          />
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 16,
              fontWeight: 800,
              color: "#6ee7b7",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Nueva Etapa · Build In Public
          </span>
        </div>

        <h2
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 54,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
            textTransform: "uppercase",
          }}
        >
          Mis Propios Productos
        </h2>
      </div>

      {/* Products Showcase Cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          width: "100%",
          maxWidth: 680,
          zIndex: 10,
        }}
      >
        {/* Card 1: GoFastBio */}
        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "2px solid #e8593c",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${card1})`,
            opacity: card1,
            boxShadow: "0 10px 30px rgba(232, 89, 60, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>⚡</span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: "#ffffff", fontFamily: "system-ui" }}>
                GoFastBio
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#fca5a5", fontFamily: "system-ui" }}>
                Link-in-bio interactivo con micro-encuestas
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: "#e8593c",
              backgroundColor: "#fff1ee",
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            Lanzado
          </span>
        </div>

        {/* Card 2: LaboratoryFast */}
        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "2px solid rgba(59, 130, 246, 0.5)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${card2})`,
            opacity: card2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>🔬</span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: "#ffffff", fontFamily: "system-ui" }}>
                LaboratoryFast
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#93c5fd", fontFamily: "system-ui" }}>
                Cotizador clínico y portal de pacientes
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: "#3b82f6",
              backgroundColor: "#eff6ff",
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            En Prod
          </span>
        </div>

        {/* Card 3: Sendrix */}
        <div
          style={{
            padding: "20px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "2px solid rgba(168, 85, 247, 0.5)",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${card3})`,
            opacity: card3,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 32 }}>📬</span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: "#ffffff", fontFamily: "system-ui" }}>
                Sendrix
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#d8b4fe", fontFamily: "system-ui" }}>
                Infraestructura de email con failover
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: "#a855f7",
              backgroundColor: "#f5f3ff",
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            Beta
          </span>
        </div>
      </div>

      {/* Footer Promise */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 30px",
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          borderRadius: 999,
          border: "1.5px solid rgba(255, 255, 255, 0.15)",
          zIndex: 10,
          transform: `scale(${footerSpring})`,
          opacity: footerSpring,
        }}
      >
        <span style={{ fontSize: 20 }}>🎬</span>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 20,
            fontWeight: 800,
            color: "#ffffff",
          }}
        >
          100% Código Real · Cero Humo · Sin Filtros
        </span>
      </div>
    </div>
  );
};
