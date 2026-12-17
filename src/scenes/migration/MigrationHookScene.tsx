import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const MigrationHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const cardSpring = spring({ frame: frame - 10, fps, config: { damping: 12, mass: 0.8 } });
  const listSpring = spring({ frame: frame - 28, fps, config: { damping: 14 } });

  const pulse = Math.sin(frame / 6) * 0.04 + 1;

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
          top: "25%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 750,
          height: 750,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(147, 51, 234, 0.24) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div style={{ zIndex: 10, transform: `scale(${badgeSpring})`, opacity: badgeSpring }}>
        <CreatorBadge name="Alejandro Cabeza" role="Fullstack Architect" avatarUrl="me.webp" />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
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
            backgroundColor: "rgba(147, 51, 234, 0.15)",
            border: "2px solid rgba(147, 51, 234, 0.5)",
            borderRadius: 999,
          }}
        >
          <span style={{ fontSize: 24 }}>🥱</span>
          <span
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "#d8b4fe",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Fricción de Cambio
          </span>
        </div>

        <h1
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 70,
            fontWeight: 950,
            color: "#ffffff",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          ¿Pereza de copiar <span style={{ color: "#c084fc" }}>15 enlaces</span> a mano?
        </h1>

        {/* Copy paste stress graphic */}
        <div
          style={{
            width: 580,
            padding: "24px 32px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: 24,
            backdropFilter: "blur(16px)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            transform: `scale(${listSpring * pulse})`,
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "monospace", fontSize: 20, color: "#94a3b8" }}>
              Copiar URL 1/15...
            </span>
            <span style={{ fontFamily: "monospace", fontSize: 20, color: "#c084fc", fontWeight: 700 }}>
              ⏱️ 20 min perdidos
            </span>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {["Link 1", "Link 2", "Link 3", "Link 4"].map((item, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  padding: "10px 0",
                  backgroundColor: "rgba(147, 51, 234, 0.2)",
                  borderRadius: 10,
                  fontSize: 16,
                  color: "#d8b4fe",
                  fontFamily: "monospace",
                  textAlign: "center",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
