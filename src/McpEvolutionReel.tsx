import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import mcpWords from "./mcp_evolution_words.json";

export const McpEvolutionReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/McpEvolutionReel_voiceover.wav"
      captions={mcpWords}
      accentColor="#38bdf8"
      highlightKeywords={[
        "MCP",
        "Skills",
        "Tasks",
        "Elicitation",
        "File Uploads",
        "85%",
        "Agentic",
        "tokens",
      ]}
      durations={{
        hook: 245,
        conflict: 410,
        pillars: 1560,
        cta: 661,
      }}
      hook={{
        badge: "2.º Aniversario MCP · 24 Nov",
        headline: "MCP ya no es solo",
        highlight: "conectar herramientas",
        subheadline: "4 cambios que lo convierten en un estándar de orquestación agéntica",
        heroStatus: {
          leftLabel: "Antes",
          leftValue: "Conector Pasivo",
          leftTone: "warning",
          rightLabel: "Ahora",
          rightValue: "Orquestación",
          rightTone: "accent",
        },
      }}
      conflict={{
        tag: "El Cuello de Botella Anterior",
        title: "Por Qué No Escalaba",
        points: [
          {
            label: "Saturación de Contexto",
            detail: "Cargar decenas de definiciones llenaba la memoria del modelo antes de empezar.",
            status: "RUIDO",
            icon: "layers",
          },
          {
            label: "Bloqueo Síncrono",
            detail: "Cada llamada congelaba tu sesión esperando respuesta en procesos largos.",
            status: "LENTO",
            icon: "alert",
          },
        ],
      }}
      pillarsHeading="4 Cambios Clave en MCP"
      pillars={[
        {
          title: "Skills sobre MCP",
          detail: "Los servidores cargan sus guías bajo demanda sin saturar la memoria.",
          metric: "-85% contexto",
          icon: "layers",
          atFrame: 0,
        },
        {
          title: "Tasks Asíncronas",
          detail: "Procesos largos en segundo plano con ID inmediato sin congelar el chat.",
          metric: "Async ID",
          icon: "server",
          atFrame: 420,
        },
        {
          title: "Elicitation",
          detail: "El servidor pausa el flujo para pedir confirmación humana antes de producción.",
          metric: "Human-in-loop",
          icon: "shield",
          atFrame: 730,
        },
        {
          title: "File Uploads",
          detail: "Envía PDFs o imágenes directo al servidor sin quemar tokens del modelo.",
          metric: "Próximamente",
          icon: "git",
          atFrame: 950,
        },
      ]}
      cta={{
        ecosystem: ["Claude Code", "Cursor", "VS Code", "Agentic AI Foundation"],
        caveat:
          "Skills sigue en beta, File Uploads viene en camino y delegar tareas largas exige controlar muy bien los permisos.",
        ctaQuestion: "¿Ya usas servidores MCP en tus flujos o sigues conectando herramientas a mano?",
      }}
    />
  );
};
