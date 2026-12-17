import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const ManifestoAuthorityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({ frame, fps, config: { damping: 14 } });
  const badge1 = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const badge2 = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const badge3 = spring({ frame: frame - 45, fps, config: { damping: 12 } });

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
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Main Profile Authority Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
          zIndex: 10,
          transform: `scale(${heroSpring})`,
          opacity: heroSpring,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 130,
            height: 130,
            borderRadius: 36,
            overflow: "hidden",
            border: "4px solid #3b82f6",
            boxShadow: "0 15px 40px rgba(59, 130, 246, 0.35)",
            backgroundColor: "#1e293b",
          }}
        >
          <Img
            src={staticFile("me.webp")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: 42,
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              Alejandro Cabeza
            </span>
            <span style={{ fontSize: 32, color: "#3b82f6" }}>✓</span>
          </div>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#94a3b8",
            }}
          >
            Software Architect · alejandrocabeza.dev
          </span>
        </div>
      </div>

      {/* Staggered Experience & Stack Badges */}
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
        {/* Badge 1 */}
        <div
          style={{
            padding: "18px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "2px solid rgba(59, 130, 246, 0.4)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `translateX(${interpolate(badge1, [0, 1], [-40, 0])}px)`,
            opacity: badge1,
          }}
        >
          <span style={{ fontSize: 28 }}>🏢</span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#ffffff", fontFamily: "system-ui" }}>
              Sistemas ERP & Fintech
            </span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#94a3b8", fontFamily: "system-ui" }}>
              Liderazgo técnico en Aludespa Group & WallsTeam
            </span>
          </div>
        </div>

        {/* Badge 2 */}
        <div
          style={{
            padding: "18px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "2px solid rgba(168, 85, 247, 0.4)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `translateX(${interpolate(badge2, [0, 1], [40, 0])}px)`,
            opacity: badge2,
          }}
        >
          <span style={{ fontSize: 28 }}>⚡</span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#ffffff", fontFamily: "system-ui" }}>
              Arquitectura Hexagonal & DDD
            </span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#94a3b8", fontFamily: "system-ui" }}>
              Diseño desacoplado y código mantenible
            </span>
          </div>
        </div>

        {/* Badge 3 */}
        <div
          style={{
            padding: "18px 28px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            border: "2px solid rgba(34, 197, 94, 0.4)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `translateX(${interpolate(badge3, [0, 1], [-40, 0])}px)`,
            opacity: badge3,
          }}
        >
          <span style={{ fontSize: 28 }}>☁️</span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#ffffff", fontFamily: "system-ui" }}>
              DevOps, Docker & Linux
            </span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#94a3b8", fontFamily: "system-ui" }}>
              CI/CD automatizado y alta disponibilidad
            </span>
          </div>
        </div>
      </div>

      {/* Spacer for bottom captions */}
      <div style={{ height: 160 }} />
    </div>
  );
};
