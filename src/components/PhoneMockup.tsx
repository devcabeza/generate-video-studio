import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

interface PhoneMockupProps {
  interactiveStep?: number; // 0 = unselected, 1 = selecting, 2 = filtered
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  interactiveStep = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pulse effect for the selected survey option
  const isSelected = interactiveStep >= 1;
  const selectSpring = spring({
    frame: isSelected ? frame % 60 : 0,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 140 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: 440,
        height: 890,
        backgroundColor: "#0d0d0d",
        borderRadius: 54,
        padding: 12,
        boxShadow:
          "0 25px 60px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.15), inset 0 0 0 3px #262626",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Screen Frame */}
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#fbf8f5",
          borderRadius: 44,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          color: "#1e1c1a",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 32,
            backgroundColor: "#000000",
            borderRadius: 20,
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 12px",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#111827" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#064e3b" }} />
        </div>

        {/* Browser URL Bar */}
        <div
          style={{
            marginTop: 56,
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f2ece4",
            borderBottom: "1px solid #e5dfd7",
            gap: 8,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#78716c">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
          </svg>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#57534e",
              letterSpacing: "-0.01em",
            }}
          >
            gofastbio.link/@@alejandro
          </span>
        </div>

        {/* Profile Header */}
        <div
          style={{
            padding: "24px 20px 14px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #e8593c",
              boxShadow: "0 6px 16px rgba(232, 89, 60, 0.2)",
              marginBottom: 10,
            }}
          >
            <Img
              src={staticFile("me.webp")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#1e1c1a" }}>
              Alejandro Cabeza
            </span>
            <span style={{ color: "#3b82f6", fontSize: 16 }}>✓</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#78716c", marginTop: 2 }}>
            Fullstack Architect · Indie Maker
          </span>
        </div>

        {/* Interactive Micro-Survey Box */}
        <div
          style={{
            margin: "0 18px",
            padding: "16px 14px",
            backgroundColor: "#ffffff",
            borderRadius: 18,
            border: "2px solid #e8593c",
            boxShadow: "0 8px 24px rgba(232, 89, 60, 0.12)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 14 }}>⚡</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#1e1c1a" }}>
              ¿Qué buscas hoy?
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontSize: 10,
                fontWeight: 700,
                color: "#e8593c",
                backgroundColor: "#fff1ee",
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              Filtro 1s
            </span>
          </div>

          {/* Option 1: Selected */}
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: isSelected ? "#fff1ee" : "#f7f4ef",
              border: isSelected ? "2px solid #e8593c" : "1.5px solid #e5dfd7",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: isSelected ? `scale(${interpolate(selectSpring, [0, 1], [1, 1.02])})` : "none",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700, color: isSelected ? "#e8593c" : "#44403c" }}>
              🚀 Ver mis Apps en Producción
            </span>
            {isSelected ? (
              <span style={{ fontSize: 14, color: "#e8593c", fontWeight: 800 }}>✓</span>
            ) : null}
          </div>

          {/* Option 2 */}
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: "#f7f4ef",
              border: "1.5px solid #e5dfd7",
              opacity: isSelected ? 0.45 : 1,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: "#57534e" }}>
              📩 Newsletter de Arquitectura
            </span>
          </div>

          {/* Option 3 */}
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: "#f7f4ef",
              border: "1.5px solid #e5dfd7",
              opacity: isSelected ? 0.45 : 1,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: "#57534e" }}>
              💼 Consultoría de Software
            </span>
          </div>
        </div>

        {/* Filtered Dynamic Result */}
        {isSelected && (
          <div
            style={{
              margin: "14px 18px",
              padding: "14px",
              backgroundColor: "#1e1c1a",
              color: "#ffffff",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 10px 24px rgba(0, 0, 0, 0.2)",
              animation: "fadeIn 0.3s ease",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#facc15", textTransform: "uppercase" }}>
                🎯 Enlace Recomendado
              </span>
              <span style={{ fontSize: 14, fontWeight: 800, color: "#ffffff" }}>
                GoFastBio — Link-in-Bio ⚡
              </span>
            </div>
            <span
              style={{
                backgroundColor: "#e8593c",
                padding: "6px 12px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              Abrir →
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
