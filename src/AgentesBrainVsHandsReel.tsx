import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import agentesWords from "./agentes_brain_vs_hands_words.json";
import { THEME } from "./theme";

export const AgentesBrainVsHandsReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/AgentesBrainVsHandsReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={agentesWords}
      accentColor={THEME.colors.accent}
      showCaptions={false}
      durations={{
        hook: 306,
        conflict: 240,
        pillars: 831,
        cta: 418,
      }}
      hook={{
        badge: "Google Cloud · Arquitectura IA",
        headline: "¿Cerebro y herramientas",
        highlight: "en el mismo contenedor?",
        subheadline: "Por qué separar orquestación de ejecución cambia tu arquitectura",
        heroStatus: {
          leftLabel: "Cerebro (Web Service)",
          leftValue: "ORQUESTA",
          leftTone: "accent",
          rightLabel: "Manos (Sandboxes)",
          rightValue: "AISLADAS",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Todo en un Mismo Contenedor",
        points: [
          {
            label: "Cómputo inactivo quemándose",
            detail: "Cada pausa del LLM o de red mantiene viva toda la máquina con CPU asignada.",
            status: "DESPERDICIO",
            icon: "alert",
          },
          {
            label: "Credenciales expuestas al agente",
            detail: "El código generado o ejecutado por herramientas comparte entorno con secretos.",
            status: "RIESGO",
            icon: "lock",
          },
        ],
      }}
      pillarsHeading="3 Decisiones Clave de Arquitectura"
      pillars={[
        {
          title: "1. Web Service + Sandboxes vs Suspendibles",
          detail: "Separa el cerebro en servicio web con sandboxes remotos, o usa máquina suspendible por agente.",
          metric: "2 patrones",
          icon: "layers",
          atFrame: 0,
        },
        {
          title: "2. Guardrails fuera del Sandbox",
          detail: "Valida permisos y políticas en la capa de control antes de ejecutar código remoto.",
          metric: "Zero-Trust",
          icon: "shield",
          atFrame: 270,
        },
        {
          title: "3. Estado externo en PostgreSQL y Redis",
          detail: "Guarda el estado fuera del cómputo y dispara contenedores aislados en Docker.",
          metric: "0 idle cost",
          icon: "server",
          atFrame: 540,
        },
      ]}
      cta={{
        ecosystem: ["PostgreSQL", "Redis", "Docker", "Remote Sandboxes"],
        caveat: "Desacoplar ambos lados añade latencia de red por llamada y exige diseñar recuperación si el sandbox cae.",
        ctaQuestion: "¿Ya aíslas tus agentes en sandboxes remotos o sigues corriendo todo junto?",
      }}
    />
  );
};
