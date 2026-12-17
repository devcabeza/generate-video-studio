import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const ManifestoHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const titleSpring = spring({ frame: frame - 10, fps, config: { damping: 12, mass: 0.8 } });
  const decisionSpring = spring({ frame: frame - 28, fps, config: { damping: 12, mass: 0.7 } });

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
      {/* Background radial blue aura */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 750,
          height: 750,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Top Safe-Zone: Creator Badge */}
      <div style={{ zIndex: 10 }}>
        <CreatorBadge
          name="Alejandro Cabeza"
          role="Senior Fullstack Architect"
          avatarUrl="me.webp"
        />
      </div>

      {/* Center Hook Card */}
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
        {/* Track Record Pill */}
        <div
          style={{
            padding: "10px 28px",
            backgroundColor: "rgba(59, 130, 246, 0.15)",
            border: "2px solid #3b82f6",
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            gap: 10,
            transform: `scale(${badgeSpring})`,
            opacity: badgeSpring,
          }}
        >
          <span style={{ fontSize: 18 }}>⚡</span>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 18,
              fontWeight: 800,
              color: "#93c5fd",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            7+ Años en Ingeniería de Software
          </span>
        </div>

        {/* Main Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            transform: `scale(${interpolate(titleSpring, [0, 1], [0.85, 1])})`,
            opacity: titleSpring,
          }}
        >
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 52,
              fontWeight: 800,
              color: "#94a3b8",
              letterSpacing: "-0.02em",
            }}
          >
            Programando para otros...
          </span>

          {/* Decision reveal badge */}
          <div
            style={{
              marginTop: 14,
              padding: "18px 42px",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "3px solid #ffffff",
              borderRadius: 24,
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 255, 255, 0.2)",
              transform: `scale(${decisionSpring})`,
              opacity: decisionSpring,
            }}
          >
            <span
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: 54,
                fontWeight: 950,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
              }}
            >
              Hoy tomé una decisión
            </span>
          </div>
        </div>
      </div>

      {/* Spacer for bottom captions */}
      <div style={{ height: 160 }} />
    </div>
  );
};
