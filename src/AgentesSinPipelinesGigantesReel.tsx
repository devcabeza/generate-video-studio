import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import agentesSinPipelinesWords from "./agentes_sin_pipelines_words.json";
import { THEME } from "./theme";

export const AgentesSinPipelinesGigantesReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/AgentesSinPipelinesGigantesReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={agentesSinPipelinesWords}
      accentColor={THEME.colors.accent}
      showCaptions={false}
      durations={{
        hook: 248,
        conflict: 236,
        pillars: 737,
        cta: 650,
      }}
      hook={{
        badge: "Hacker News · 1,000 Sesiones IA",
        headline: "¿Pipelines gigantes para",
        highlight: "compensar errores de IA?",
        subheadline: "Los modelos actuales acaban de volver obsoleta esa arquitectura",
        heroStatus: {
          leftLabel: "Pipeline Rígido",
          leftValue: "89 PASOS",
          leftTone: "danger",
          rightLabel: "Modelo Frontera",
          rightValue: "15 PASOS · -100k LOC",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Cadenas Rígidas Contra Alucinaciones",
        points: [
          {
            label: "Cientos de miles de líneas extra",
            detail: "Orquestaciones complejas nacieron para tapar fallos de modelos anteriores.",
            status: "OBSOLETO",
            icon: "layers",
          },
          {
            label: "Cálculo y razonamiento mezclados",
            detail: "Pedirle aritmética o lógica exacta al LLM dispara errores silenciosos.",
            status: "DERIVA",
            icon: "alert",
          },
        ],
      }}
      pillarsHeading="3 Claves tras 1,000 Sesiones"
      pillars={[
        {
          title: "1. Frontera LLM vs. Solver Determinista",
          detail: "El modelo formula ecuaciones o intención; el solver determinista ejecuta el cálculo exacto.",
          metric: "0 alucinaciones",
          icon: "shield",
          atFrame: 0,
        },
        {
          title: "2. Colapso de Pipelines Complejos",
          detail: "Modelos frontera redujeron un flujo de 89 pasos a 15, borrando 100,000 líneas.",
          metric: "89 → 15 pasos",
          icon: "server",
          atFrame: 240,
        },
        {
          title: "3. Tests al 75% del Código",
          detail: "Frenar la deriva arquitectónica exigió una suite de pruebas equivalente al 75%.",
          metric: "75% tests",
          icon: "git",
          atFrame: 480,
        },
      ]}
      cta={{
        ecosystem: ["Claude Code", "Cursor", "PostgreSQL", "Solver Determinista"],
        caveat: "Sin esa frontera ni pruebas estrictas, los agentes multiplican la deuda técnica más rápido que tu auditoría.",
        ctaQuestion: "¿Sigues manteniendo pipelines enormes o ya estás borrando capas con modelos nuevos?",
      }}
    />
  );
};
