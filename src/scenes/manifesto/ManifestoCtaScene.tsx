import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const ManifestoCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({ frame, fps, config: { damping: 12, mass: 0.7, stiffness: 140 } });
  const pulse = Math.sin(frame / 5) * 0.05 + 1;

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
      {/* Background Cyan/Blue Ambient */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 750,
          height: 750,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Creator Badge Top */}
      <div style={{ zIndex: 10 }}>
        <CreatorBadge
          name="Alejandro Cabeza"
          role="Software Architect & Maker"
          avatarUrl="me.webp"
        />
      </div>

      {/* Main Follow Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 24,
          zIndex: 10,
          maxWidth: 900,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 40,
            fontWeight: 800,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          La aventura comienza hoy
        </span>

        {/* Pulsing Follow Button */}
        <div
          style={{
            padding: "20px 52px",
            backgroundColor: "#2563eb",
            borderRadius: 36,
            border: "4px solid #ffffff",
            boxShadow: "0 20px 60px rgba(37, 99, 235, 0.6), 0 0 30px rgba(59, 130, 246, 0.4)",
            transform: `scale(${ctaSpring * pulse})`,
            opacity: ctaSpring,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span style={{ fontSize: 36, color: "#ffffff", fontWeight: 900 }}>+</span>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 44,
              fontWeight: 950,
              color: "#ffffff",
              letterSpacing: "0.01em",
              textTransform: "uppercase",
            }}
          >
            Seguir @alejocabeza.dev
          </span>
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 26,
            fontWeight: 700,
            color: "#cbd5e1",
            lineHeight: 1.35,
            maxWidth: 720,
            margin: 0,
          }}
        >
          Aprende a construir tecnología con fundamentos sólidos y lanzar tus propios productos digitales.
        </p>
      </div>

      {/* Spacer for bottom captions */}
      <div style={{ height: 160 }} />
    </div>
  );
};
