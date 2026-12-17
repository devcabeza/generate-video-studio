import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const AnalyticsHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const cardSpring = spring({ frame: frame - 10, fps, config: { damping: 12, mass: 0.8 } });
  const meterSpring = spring({ frame: frame - 28, fps, config: { damping: 14 } });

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
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.22) 0%, rgba(0,0,0,0) 70%)",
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
            backgroundColor: "rgba(14, 165, 233, 0.15)",
            border: "2px solid rgba(14, 165, 233, 0.5)",
            borderRadius: 999,
          }}
        >
          <span style={{ fontSize: 24 }}>💀</span>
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
            Fuga de Tráfico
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
          El <span style={{ color: "#38bdf8" }}>90%</span> de tus enlaces están muertos
        </h1>

        {/* Dead links gauge */}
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
            transform: `scale(${meterSpring * pulse})`,
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, color: "#94a3b8", fontWeight: 700 }}>
              Botones con 0 clics
            </span>
            <span style={{ fontFamily: "monospace", fontSize: 26, color: "#ef4444", fontWeight: 900 }}>
              9 de cada 10
            </span>
          </div>

          <div
            style={{
              width: "100%",
              height: 12,
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${interpolate(meterSpring, [0, 1], [0, 90])}%`,
                height: "100%",
                backgroundColor: "#ef4444",
                borderRadius: 6,
              }}
            />
          </div>
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
