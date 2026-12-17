import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const McpCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame, fps, config: { damping: 14 } });
  const ctaSpring = spring({ frame: frame - 300, fps, config: { damping: 12, mass: 0.7, stiffness: 140 } });
  const pulse = Math.sin(frame / 6) * 0.03 + 1;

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
        padding: "140px 48px 250px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div style={{ zIndex: 10 }}>
        <CreatorBadge name="Alejandro Cabeza" role="Software Architect" avatarUrl="me.webp" />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          width: "100%",
          maxWidth: 840,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "26px 32px",
            backgroundColor: "rgba(250, 204, 21, 0.1)",
            border: "2px solid rgba(250, 204, 21, 0.5)",
            borderRadius: 24,
            transform: `scale(${cardSpring})`,
            opacity: cardSpring,
          }}
        >
          <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 900, color: "#facc15", marginBottom: 8 }}>
            ⚠️ MATIZ DE REALISMO
          </div>
          <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 25, fontWeight: 800, color: "#ffffff", lineHeight: 1.3 }}>
            Skills sigue en beta, File Uploads viene en camino y delegar tareas largas exige controlar muy bien los permisos.
          </div>
        </div>

        <div
          style={{
            width: "100%",
            padding: "32px 36px",
            backgroundColor: "rgba(56, 189, 248, 0.12)",
            border: "2px solid rgba(56, 189, 248, 0.55)",
            borderRadius: 28,
            textAlign: "center",
            transform: `scale(${ctaSpring * pulse})`,
            opacity: ctaSpring,
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 38, fontWeight: 950, color: "#ffffff", lineHeight: 1.2 }}>
            ¿Ya usas servidores MCP en tus flujos?
          </div>
          <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 700, color: "#7dd3fc", marginTop: 12 }}>
            👇 Te leo en los comentarios
          </div>
        </div>
      </div>

      <div
        style={{
          zIndex: 10,
          padding: "14px 32px",
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          borderRadius: 999,
          border: "1px solid rgba(255, 255, 255, 0.12)",
        }}
      >
        <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
          + Seguir @alejocabeza.dev
        </span>
      </div>
    </div>
  );
};
