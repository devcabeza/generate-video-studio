import React from "react";
import { QuantumHandshakeDiagram } from "./components/QuantumHandshakeDiagram";
import { NewsReelTemplate } from "./NewsReelTemplate";
import postQuantumWords from "./transicion_postcuantica_words.json";

export const TransicionPostCuanticaInfraestructuraReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/TransicionPostCuanticaInfraestructuraReel_voiceover.wav"
      captions={postQuantumWords}
      accentColor="#22d3ee"
      highlightKeywords={[
        "cuántica",
        "NSA",
        "OpenAI",
        "Anthropic",
        "WireGuard",
        "v2",
        "Nginx",
        "Cloudflare",
        "OpenSSL",
        "Kubernetes",
        "híbridos",
        "híbrido",
        "TLS",
        "fragmentar",
      ]}
      durations={{
        hook: 273,
        conflict: 162,
        pillars: 1233,
        cta: 925,
      }}
      hook={{
        badge: "ALERTA CRIPTOGRÁFICA · DIC 2026",
        headline: "Alguien guarda tu tráfico hoy",
        highlight: "para descifrarlo mañana",
        subheadline: "Por qué la transición post-cuántica ya empezó en producción",
        heroStatus: {
          leftLabel: "HOY · TLS Clásico",
          leftValue: "CAPTURADO",
          leftTone: "danger",
          rightLabel: "HÍBRIDO · ML-KEM",
          rightValue: "BLINDADO",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Reloj Ya Empezó a Correr",
        title: "Harvest Now, Decrypt Later",
        points: [],
        customVisual: <QuantumHandshakeDiagram accentColor="#22d3ee" />,
      }}
      pillarsHeading="3 Movimientos + Tu Stack"
      pillars={[
        {
          title: "1. NSA: Transición Inmediata",
          detail: "Pide migrar ya a criptografía post-cuántica para proteger tráfico actual.",
          metric: "AHORA",
          icon: "shield",
          atFrame: 0,
        },
        {
          title: "2. OpenAI + Anthropic",
          detail: "Respaldo conjunto de gigantes tech acelerando adopción industrial.",
          metric: "INDUSTRIA",
          icon: "layers",
          atFrame: 247,
        },
        {
          title: "3. WireGuard v2 Post-Quantum",
          detail: "Presenta soporte post-cuántico nativo para túneles de red modernos.",
          metric: "WG v2",
          icon: "lock",
          atFrame: 577,
        },
        {
          title: "4. Tu Stack: Nginx · CF · K8s",
          detail: "Nginx, Cloudflare, OpenSSL y Kubernetes exigen activar cifrado híbrido.",
          metric: "HÍBRIDO",
          icon: "server",
          atFrame: 856,
        },
      ]}
      cta={{
        ecosystem: ["Nginx", "Cloudflare", "OpenSSL", "Kubernetes", "WireGuard v2"],
        caveat:
          "Las claves post-cuánticas son más pesadas: pueden fragmentar paquetes en red y romper clientes heredados si no pruebas antes.",
        ctaQuestion:
          "¿Tu stack ya soporta cifrado híbrido o sigues posponiendo esta migración?",
      }}
    />
  );
};
