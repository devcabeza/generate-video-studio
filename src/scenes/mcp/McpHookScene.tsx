import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const McpHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const cardSpring = spring({ frame: frame - 8, fps, config: { damping: 12, mass: 0.8 } });
  const boxSpring = spring({ frame: frame - 26, fps, config: { damping: 14 } });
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
        padding: "150px 48px 250px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "26%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div style={{ zIndex: 10, transform: `scale(${badgeSpring})`, opacity: badgeSpring }}>
        <CreatorBadge name="Alejandro Cabeza" role="Software Architect" avatarUrl="me.webp" />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 10,
          maxWidth: 920,
          textAlign: "center",
          transform: `scale(${cardSpring})`,
          opacity: cardSpring,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 28px",
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "2px solid rgba(56, 189, 248, 0.55)",
            borderRadius: 999,
          }}
        >
          <span style={{ fontSize: 24 }}>⚡</span>
          <span
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "#7dd3fc",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            2.º Aniversario MCP · 24 Nov
          </span>
        </div>

        <h1
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 64,
            fontWeight: 950,
            color: "#ffffff",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          MCP ya no es solo{" "}
          <span style={{ color: "#38bdf8" }}>conectar herramientas</span>
        </h1>

        <div
          style={{
            width: 760,
            padding: "26px 32px",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            borderRadius: 24,
            backdropFilter: "blur(16px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            transform: `scale(${interpolate(boxSpring, [0, 1], [0.9, 1]) * pulse})`,
            opacity: boxSpring,
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={{ fontFamily: "monospace", fontSize: 18, color: "#94a3b8" }}>ANTES</div>
            <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 27, fontWeight: 900, color: "#a1a1aa" }}>
              Conector Pasivo
            </div>
          </div>

          <div style={{ fontSize: 32, color: "#38bdf8", fontWeight: 900 }}>→</div>

          <div style={{ flex: 1, textAlign: "right" }}>
            <div style={{ fontFamily: "monospace", fontSize: 18, color: "#7dd3fc" }}>AHORA</div>
            <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 27, fontWeight: 900, color: "#38bdf8" }}>
              Orquestación Agéntica
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
