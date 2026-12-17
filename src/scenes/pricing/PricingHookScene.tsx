import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";

export const PricingHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const cardSpring = spring({ frame: frame - 10, fps, config: { damping: 12, mass: 0.8 } });
  const billSpring = spring({ frame: frame - 28, fps, config: { damping: 14 } });
  const slashSpring = spring({ frame: frame - 50, fps, config: { damping: 15, mass: 0.6 } });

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
          background: "radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, rgba(0,0,0,0) 70%)",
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
            backgroundColor: "rgba(239, 68, 68, 0.15)",
            border: "2px solid rgba(239, 68, 68, 0.5)",
            borderRadius: 999,
          }}
        >
          <span style={{ fontSize: 24 }}>💸</span>
          <span
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "#fca5a5",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            La Trampa de Suscripción
          </span>
        </div>

        <h1
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 66,
            fontWeight: 950,
            color: "#ffffff",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          ¿Pagas <span style={{ color: "#ef4444" }}>$9 a $30/mes</span> por poner 4 botones?
        </h1>

        {/* Invoice Card with Red Strike */}
        <div
          style={{
            position: "relative",
            width: 580,
            padding: "26px 36px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: 24,
            backdropFilter: "blur(16px)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            transform: `scale(${billSpring * pulse})`,
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, color: "#a1a1aa", fontWeight: 700 }}>
              Suscripción Pro Clásica
            </span>
            <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 32, color: "#ffffff", fontWeight: 900 }}>
              $360 <span style={{ fontSize: 20, color: "#71717a" }}>/año</span>
            </span>
          </div>

          <div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.1)" }} />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, color: "#ef4444", fontWeight: 800 }}>
              Solo por enlaces y estadísticas
            </span>
            <span style={{ fontSize: 20 }}>🤦‍♂️</span>
          </div>

          {/* Strikethrough graphic */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "-5%",
              width: `${interpolate(slashSpring, [0, 1], [0, 110])}%`,
              height: 6,
              backgroundColor: "#ef4444",
              borderRadius: 3,
              transform: "rotate(-6deg)",
              boxShadow: "0 0 15px rgba(239, 68, 68, 0.8)",
            }}
          />
        </div>
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
