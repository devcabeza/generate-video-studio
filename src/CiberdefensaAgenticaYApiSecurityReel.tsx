import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import ciberdefensaWords from "./ciberdefensa_agentica_words.json";
import { THEME } from "./theme";

export const CiberdefensaAgenticaYApiSecurityReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/CiberdefensaAgenticaYApiSecurityReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={ciberdefensaWords}
      accentColor={THEME.colors.accent}
      showCaptions={false}
      durations={{
        hook: 215,
        conflict: 438,
        pillars: 783,
        cta: 430,
      }}
      hook={{
        badge: "Allstate · Gemini Titanium",
        headline: "¿Firewalls y rate limiting",
        highlight: "contra ataques de IA?",
        subheadline: "Las reglas estáticas no frenan agentes que adaptan cada petición",
        heroStatus: {
          leftLabel: "Reglas Estáticas",
          leftValue: "EXPUESTO",
          leftTone: "danger",
          rightLabel: "Defensa Agéntica",
          rightValue: "TIEMPO REAL",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Reglas Fijas Ante Agentes Adaptativos",
        points: [
          {
            label: "Ataques continuos con IA (Allstate)",
            detail: "Los agentes mutan payloads y rutas en lugar de repetir el mismo patrón.",
            status: "BYPASS",
            icon: "alert",
          },
          {
            label: "Alertas tardías sin bloqueo",
            detail: "Detectar el incidente después del impacto deja expuesta tu API.",
            status: "TARDE",
            icon: "lock",
          },
        ],
      }}
      pillarsHeading="3 Cambios en Producción"
      pillars={[
        {
          title: "1. Escaneo continuo y automatizado",
          detail: "El sondeo sobre tus endpoints ya no ocurre en ventanas aisladas, sino 24/7.",
          metric: "24/7",
          icon: "server",
          atFrame: 0,
        },
        {
          title: "2. Defensa agéntica (Gemini Titanium)",
          detail: "Modelos defensivos auditan tráfico y código antes de que ocurra el impacto.",
          metric: "Pre-impacto",
          icon: "shield",
          atFrame: 260,
        },
        {
          title: "3. Observabilidad que bloquea en vivo",
          detail: "La telemetría dispara mitigaciones en el borde y no solo notificaciones.",
          metric: "Auto-block",
          icon: "layers",
          atFrame: 520,
        },
      ]}
      cta={{
        ecosystem: ["Cloudflare", "PostgreSQL", "Redis", "Docker"],
        caveat: "Sumar modelos defensivos en la ruta crítica añade latencia, consumo de cómputo y falsos positivos.",
        ctaQuestion: "¿Tu arquitectura actual detectaría un ataque autónomo o sigues confiando en reglas fijas?",
      }}
    />
  );
};
