import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../components/CreatorBadge";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs
  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const titleSpring = spring({ frame: frame - 10, fps, config: { damping: 12, mass: 0.8 } });
  const strikeSpring = spring({ frame: frame - 25, fps, config: { damping: 15, mass: 0.6 } });
  const statSpring = spring({ frame: frame - 45, fps, config: { damping: 12 } });

  // Floating background motion
  const bgShift = Math.sin(frame / 20) * 15;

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
      {/* Background ambient lighting */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${bgShift}px)`,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(232, 89, 60, 0.22) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Top Safe-Zone: Creator Badge */}
      <div style={{ zIndex: 10 }}>
        <CreatorBadge
          name="Alejandro Cabeza"
          role="Fullstack Architect"
          avatarUrl="me.webp"
        />
      </div>

      {/* Center Hero Hook Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 24,
          zIndex: 10,
          maxWidth: 920,
        }}
      >
        {/* Warning Pill */}
        <div
          style={{
            padding: "8px 24px",
            backgroundColor: "rgba(239, 68, 68, 0.18)",
            border: "2px solid #ef4444",
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            gap: 10,
            transform: `scale(${badgeSpring})`,
            opacity: badgeSpring,
          }}
        >
          <span style={{ fontSize: 18 }}>⚠️</span>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 18,
              fontWeight: 800,
              color: "#fca5a5",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Alerta de Conversión
          </span>
        </div>

        {/* Main Hook Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            transform: `scale(${interpolate(titleSpring, [0, 1], [0.85, 1])})`,
            opacity: titleSpring,
          }}
        >
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 56,
              fontWeight: 800,
              color: "#a8a29e",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
            }}
          >
            Deja de usar
          </span>

          {/* Crossed-out Linktree target */}
          <div style={{ position: "relative", display: "inline-block" }}>
            <span
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: 102,
                fontWeight: 950,
                color: "#ffffff",
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                textShadow: "0 10px 40px rgba(0,0,0,0.8)",
              }}
            >
              Linktree
            </span>

            {/* Red Strike-through slash */}
            <div
              style={{
                position: "absolute",
                top: "52%",
                left: "-5%",
                width: `${interpolate(strikeSpring, [0, 1], [0, 110])}%`,
                height: 14,
                backgroundColor: "#ef4444",
                borderRadius: 999,
                boxShadow: "0 0 20px rgba(239, 68, 68, 0.8)",
                transform: "rotate(-6deg)",
              }}
            />
          </div>
        </div>

        {/* Lost conversions stat badge */}
        <div
          style={{
            marginTop: 10,
            padding: "16px 36px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(16px)",
            borderRadius: 24,
            border: "2px solid rgba(239, 68, 68, 0.4)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `translateY(${interpolate(statSpring, [0, 1], [40, 0])}px) scale(${statSpring})`,
            opacity: statSpring,
          }}
        >
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 44,
              fontWeight: 900,
              color: "#ef4444",
            }}
          >
            -50%
          </span>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#e7e5e4",
              textAlign: "left",
              lineHeight: 1.25,
            }}
          >
            de conversiones perdidas<br />en tu biografía
          </span>
        </div>
      </div>

      {/* Spacer for bottom captions */}
      <div style={{ height: 160 }} />
    </div>
  );
};
