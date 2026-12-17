import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const PricingCtaScene: React.FC = () => {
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
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(234, 179, 8, 0.28) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div style={{ zIndex: 10 }}>
        <CreatorBadge name="Alejandro Cabeza" role="Fullstack Architect" avatarUrl="me.webp" />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 26,
          zIndex: 10,
          maxWidth: 900,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 44,
            fontWeight: 800,
            color: "#d6d3d1",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          Comenta abajo
        </span>

        {/* Pulsing AHORRO Button */}
        <div
          style={{
            padding: "20px 80px",
            backgroundColor: "#eab308",
            borderRadius: 36,
            border: "4px solid #ffffff",
            boxShadow: "0 20px 60px rgba(234, 179, 8, 0.6), 0 0 30px rgba(234, 179, 8, 0.4)",
            transform: `scale(${ctaSpring * pulse})`,
            opacity: ctaSpring,
          }}
        >
          <span
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: 90,
              fontWeight: 950,
              color: "#000000",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textShadow: "0 2px 10px rgba(255,255,255,0.4)",
            }}
          >
            AHORRO
          </span>
        </div>

        <span
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 34,
            fontWeight: 700,
            color: "#a1a1aa",
          }}
        >
          Y activa tu perfil con todas las funciones gratis
        </span>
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
        <span
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 26,
            fontWeight: 800,
            color: "#ffffff",
          }}
        >
          + Seguir @alejocabeza.dev
        </span>
      </div>
    </div>
  );
};
