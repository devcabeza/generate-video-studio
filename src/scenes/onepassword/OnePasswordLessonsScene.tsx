import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OnePasswordLessonsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14 } });

  // Local frame milestones aligned to narration inside 720..1905:
  // Lesson 1: ~f140 (global ~860), Lesson 2: ~f470 (global ~1190), Lesson 3: ~f920 (global ~1640)
  const l1Spring = spring({ frame: frame - 120, fps, config: { damping: 14 } });
  const l2Spring = spring({ frame: frame - 460, fps, config: { damping: 14 } });
  const l3Spring = spring({ frame: frame - 900, fps, config: { damping: 14 } });

  const activeLesson = frame < 460 ? 1 : frame < 900 ? 2 : 3;

  const lessons = [
    {
      num: "01",
      title: "Superficie de Ataque: GitHub y CI/CD",
      desc: "El riesgo ya no es solo tu API en producción, sino los repositorios y secretos del pipeline.",
      color: "#38bdf8",
      bg: "rgba(56, 189, 248, 0.14)",
      springVal: l1Spring,
      icon: "⚙️",
    },
    {
      num: "02",
      title: "Arquitectura Zero-Knowledge",
      desc: "Cifrado local con Clave Maestra + Secret Key. El servidor nunca tiene la llave de tu bóveda.",
      color: "#22c55e",
      bg: "rgba(34, 197, 94, 0.14)",
      springVal: l2Spring,
      icon: "🔐",
    },
    {
      num: "03",
      title: "Metadatos y Tokens Expuestos",
      desc: "Rotación total de credenciales internas y códigos de verificación ampliados de 6 a 10 caracteres.",
      color: "#a855f7",
      bg: "rgba(168, 85, 247, 0.14)",
      springVal: l3Spring,
      icon: "🔄",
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
        padding: "140px 48px 250px",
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
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          textAlign: "center",
          zIndex: 10,
          transform: `scale(${headerSpring})`,
          opacity: headerSpring,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            color: "#38bdf8",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          19 Nov 2026 · Análisis Técnico
        </span>
        <h2
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: 56,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          3 Lecciones de Arquitectura
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          width: "100%",
          maxWidth: 840,
          zIndex: 10,
        }}
      >
        {lessons.map((item, idx) => {
          const isCurrent = activeLesson === idx + 1;
          return (
            <div
              key={item.num}
              style={{
                padding: "24px 30px",
                backgroundColor: isCurrent ? item.bg : "rgba(255, 255, 255, 0.04)",
                border: `2px solid ${isCurrent ? item.color : "rgba(255, 255, 255, 0.12)"}`,
                borderRadius: 24,
                display: "flex",
                alignItems: "flex-start",
                gap: 22,
                transform: `scale(${isCurrent ? 1.02 : 0.98})`,
                opacity: Math.max(0.25, item.springVal),
                boxShadow: isCurrent ? `0 20px 50px rgba(0,0,0,0.5)` : "none",
              }}
            >
              <div
                style={{
                  minWidth: 64,
                  height: 64,
                  borderRadius: 18,
                  backgroundColor: item.bg,
                  border: `2px solid ${item.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                }}
              >
                {item.icon}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <span style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: item.color }}>
                    #{item.num}
                  </span>
                  <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 26, fontWeight: 900, color: "#ffffff" }}>
                    {item.title}
                  </span>
                </div>
                <div style={{ fontFamily: "system-ui, sans-serif", fontSize: 20, color: "#d4d4d8", lineHeight: 1.35 }}>
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ height: 40 }} />
    </div>
  );
};
