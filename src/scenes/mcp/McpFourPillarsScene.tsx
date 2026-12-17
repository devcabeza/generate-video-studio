import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const McpFourPillarsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14 } });

  // Local frame offsets aligned to audio inside 670..2250:
  // 1. Skills (~f155), 2. Tasks (~f410), 3. Elicitation (~f810), 4. File Uploads (~f995), Standard (~f1200)
  const s1 = spring({ frame: frame - 140, fps, config: { damping: 14 } });
  const s2 = spring({ frame: frame - 400, fps, config: { damping: 14 } });
  const s3 = spring({ frame: frame - 800, fps, config: { damping: 14 } });
  const s4 = spring({ frame: frame - 980, fps, config: { damping: 14 } });
  const footerSpring = spring({ frame: frame - 1190, fps, config: { damping: 14 } });

  const activeStep =
    frame < 400 ? 1 : frame < 800 ? 2 : frame < 980 ? 3 : 4;

  const pillars = [
    {
      num: "01",
      title: "Skills sobre MCP",
      tag: "BETA · -85% CONTEXTO",
      desc: "Guías cargadas bajo demanda sin saturar la memoria.",
      color: "#38bdf8",
      bg: "rgba(56, 189, 248, 0.14)",
      springVal: s1,
      icon: "📚",
    },
    {
      num: "02",
      title: "Tasks Asíncronas",
      tag: "DISPONIBLE",
      desc: "Procesos largos en segundo plano con ID inmediato.",
      color: "#22c55e",
      bg: "rgba(34, 197, 94, 0.14)",
      springVal: s2,
      icon: "⚙️",
    },
    {
      num: "03",
      title: "Elicitation",
      tag: "DISPONIBLE",
      desc: "Pausa el flujo para pedir confirmación humana.",
      color: "#a855f7",
      bg: "rgba(168, 85, 247, 0.14)",
      springVal: s3,
      icon: "✋",
    },
    {
      num: "04",
      title: "File Uploads",
      tag: "PRÓXIMAMENTE",
      desc: "PDFs e imágenes directo al servidor sin quemar tokens.",
      color: "#facc15",
      bg: "rgba(250, 204, 21, 0.14)",
      springVal: s4,
      icon: "📎",
    },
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
        padding: "120px 48px 250px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
          zIndex: 10,
          transform: `scale(${headerSpring})`,
          opacity: headerSpring,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 20,
            fontWeight: 800,
            color: "#38bdf8",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Estándar de Orquestación
        </span>
        <h2
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 52,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          4 Cambios Clave en MCP
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          width: "100%",
          maxWidth: 880,
          zIndex: 10,
        }}
      >
        {pillars.map((item, idx) => {
          const isCurrent = activeStep === idx + 1;
          return (
            <div
              key={item.num}
              style={{
                padding: "18px 24px",
                backgroundColor: isCurrent ? item.bg : "rgba(255, 255, 255, 0.04)",
                border: `2px solid ${isCurrent ? item.color : "rgba(255, 255, 255, 0.12)"}`,
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                gap: 18,
                transform: `scale(${isCurrent ? 1.02 : 0.98})`,
                opacity: Math.max(0.25, item.springVal),
              }}
            >
              <div
                style={{
                  minWidth: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: item.bg,
                  border: `2px solid ${item.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                }}
              >
                {item.icon}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 24, fontWeight: 900, color: "#ffffff" }}>
                    {item.num}. {item.title}
                  </span>
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 14,
                      fontWeight: 900,
                      color: item.color,
                      padding: "4px 10px",
                      borderRadius: 999,
                      backgroundColor: "rgba(0,0,0,0.35)",
                      border: `1px solid ${item.color}`,
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, color: "#d4d4d8", marginTop: 4 }}>
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Open standard badge */}
      <div
        style={{
          zIndex: 10,
          padding: "12px 26px",
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          borderRadius: 999,
          opacity: footerSpring,
          transform: `scale(${Math.max(0.8, footerSpring)})`,
        }}
      >
        <span style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 700, color: "#e4e4e7" }}>
          Agentic AI Foundation · Claude Code · Cursor · VS Code
        </span>
      </div>
    </div>
  );
};
