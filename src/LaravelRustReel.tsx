import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import laravelRustWords from "./laravel_rust_words.json";

export const LaravelRustReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/LaravelRustReel_voiceover.wav"
      captions={laravelRustWords}
      accentColor="#f97316"
      highlightKeywords={[
        "Laravel",
        "Rust",
        "Axum",
        "Tokio",
        "1.774",
        "4%",
        "52%",
        "IA",
        "Redis",
        "SQS",
        "Reverb",
        "Inertia",
        "WebSocket",
        "3 minutos",
      ]}
      durations={{
        hook: 282,
        conflict: 120,
        pillars: 3066,
        cta: 874,
      }}
      hook={{
        badge: "Laravel Rust · Beta",
        headline: "5 claves de arquitectura",
        highlight: "más allá del lenguaje",
        subheadline: "Concurrencia, compilador, IA, colas durables y tiempo real",
        heroStatus: {
          leftLabel: "Laravel PHP",
          leftValue: "97 RPS · 52% CPU",
          leftTone: "warning",
          rightLabel: "Laravel Rust",
          rightValue: "1.774 RPS · 4% CPU",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Escalar Sin Cambiar la Base",
        points: [
          {
            label: "Levantar más servidores",
            detail: "Dispara la factura en la nube sin resolver bloqueos ni consumo de CPU.",
            status: "COSTOSO",
            icon: "server",
          },
          {
            label: "Partir en microservicios",
            detail: "Multiplica la complejidad operativa manteniendo piezas desconectadas.",
            status: "FRÁGIL",
            icon: "layers",
          },
        ],
      }}
      pillarsHeading="5 Claves de Arquitectura"
      pillars={[
        {
          title: "1. Concurrencia Axum + Tokio",
          detail: "Router HTTP y motor paralelo; 97 → 1.700+ RPS y 4% CPU.",
          metric: "1.700+ RPS",
          icon: "server",
          atFrame: 0,
        },
        {
          title: "2. Guardaespaldas contra IA",
          detail: "Reglas de fábrica para agentes; el compilador frena errores.",
          metric: "AI-ready",
          icon: "lock",
          atFrame: 911,
        },
        {
          title: "3. Contratos al Compilar",
          detail: "Rutas, permisos y SQL verificados antes de subir una línea.",
          metric: "0 runtime",
          icon: "shield",
          atFrame: 1404,
        },
        {
          title: "4. Flujos Durables en Colas",
          detail: "Procesos de semanas sobre Redis o SQS con 0 MB en espera.",
          metric: "Redis / SQS",
          icon: "layers",
          atFrame: 1987,
        },
        {
          title: "5. Tiempo Real Sin API Aparte",
          detail: "WebSockets nativos + Inertia directo a React o Vue.",
          metric: "Reverb",
          icon: "git",
          atFrame: 2483,
        },
      ]}
      cta={{
        ecosystem: ["Axum", "Tokio", "Redis / SQS", "Reverb", "Inertia.js"],
        caveat:
          "Sigue en beta y el build en frío tarda ~3 min (vs ~27 s en PHP): no conviene si priorizas iterar rápido sobre throughput puro.",
        ctaQuestion:
          "¿Cuál de estas cinco claves de arquitectura aplicarías primero en tu proyecto?",
      }}
    />
  );
};
