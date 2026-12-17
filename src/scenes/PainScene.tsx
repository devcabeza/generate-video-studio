import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14 } });
  const bounceSpring = spring({ frame: frame - 25, fps, config: { damping: 12, mass: 0.8 } });

  const dummyLinks = [
    "👉 Mi último reel",
    "🎧 Episodio del Podcast #42",
    "📚 Descarga mi Ebook gratis",
    "💬 Grupo de Telegram",
    "🔥 Curso de Programación",
    "🛒 Tienda de Recursos",
  ];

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
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          textAlign: "center",
          zIndex: 10,
          transform: `scale(${titleSpring})`,
          opacity: titleSpring,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 20,
            fontWeight: 800,
            color: "#e879f9",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          El Error #1 de los Creadores
        </span>
        <h2
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 60,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Cementerio de Enlaces
        </h2>
      </div>

      {/* Cluttered Generic Link Stack */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          width: "100%",
          maxWidth: 580,
          zIndex: 10,
          position: "relative",
        }}
      >
        {dummyLinks.map((text, idx) => {
          const itemSpring = spring({
            frame: frame - idx * 5,
            fps,
            config: { damping: 14, mass: 0.6 },
          });

          return (
            <div
              key={idx}
              style={{
                padding: "16px 24px",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1.5px solid rgba(255, 255, 255, 0.14)",
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: "#a8a29e",
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: 20,
                fontWeight: 700,
                transform: `translateX(${interpolate(itemSpring, [0, 1], [idx % 2 === 0 ? -40 : 40, 0])}px)`,
                opacity: itemSpring,
              }}
            >
              <span>{text}</span>
              <span style={{ color: "#78716c", fontSize: 16 }}>→</span>
            </div>
          );
        })}

        {/* Warning Stamp over the buttons */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) rotate(-8deg) scale(${bounceSpring})`,
            padding: "18px 36px",
            backgroundColor: "#ef4444",
            color: "#ffffff",
            borderRadius: 20,
            boxShadow: "0 15px 35px rgba(239, 68, 68, 0.5)",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 32,
            fontWeight: 950,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            textAlign: "center",
            opacity: bounceSpring,
            border: "3px solid #ffffff",
          }}
        >
          🚨 Parálisis por Análisis
        </div>
      </div>

      {/* Metric footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "14px 28px",
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          borderRadius: 999,
          border: "1px solid rgba(255, 255, 255, 0.12)",
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: 24 }}>📉</span>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#fca5a5",
          }}
        >
          El 80% de los usuarios se va sin hacer clic
        </span>
      </div>
    </div>
  );
};
