import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import sendrixPricingWords from "./sendrix_pricing_words.json";
import { SENDRIX_THEME } from "./theme";

export const SendrixPricingReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/SendrixPricingReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={sendrixPricingWords}
      accentColor={SENDRIX_THEME.accent}
      backgroundColor={SENDRIX_THEME.bg}
      highlightKeywords={[
        "Sendrix",
        "Free",
        "Maker",
        "Early",
        "Bird",
        "69",
        "9",
        "sandbox",
        "failover",
        "garantía",
      ]}
      durations={{
        hook: 184,
        conflict: 523,
        pillars: 1131,
        cta: 504,
      }}
      hook={{
        badge: "Sendrix · Planes y LTD",
        headline: "¿Cuánto cuesta evitar que",
        highlight: "tu checkout deje de enviar?",
        subheadline: "Empieza gratis sin tarjeta o blinda tu SaaS de por vida",
        heroStatus: {
          leftLabel: "Plan Free",
          leftValue: "$0 / 3k mes",
          leftTone: "accent",
          rightLabel: "Early Bird LTD",
          rightValue: "$69 ÚNICO",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Ahorrar Hasta Que Falla un Pago",
        points: [
          {
            label: "Plan gratuito de un solo ESP",
            detail: "Sin respaldo, una caída de 15 minutos frena recibos y ventas reales.",
            status: "SIN RED",
            icon: "alert",
          },
          {
            label: "Construir colas propias",
            detail: "Invertir semanas manteniendo Redis y workers sale más caro que un SaaS.",
            status: "LENTO",
            icon: "server",
          },
        ],
      }}
      pillarsHeading="3 Niveles Transparentes"
      pillars={[
        {
          title: "1. Plan Free ($0/mes)",
          detail: "3,000 emails/mes, Sandbox visual sin costo, Suppression Guard y 2 proyectos.",
          metric: "Sin tarjeta",
          icon: "shield",
          atFrame: 0,
        },
        {
          title: "2. Maker / Pro ($9/mes)",
          detail: "75,000 emails/mes, failover automático, 10 ESPs, webhooks HMAC y 30d de logs.",
          metric: "75k / mes",
          icon: "layers",
          atFrame: 350,
        },
        {
          title: "3. Early Bird LTD ($69 único)",
          detail: "25,000 emails/mes de por vida (antes $340), failover y hasta 3 proveedores.",
          metric: "30d garantía",
          icon: "key",
          atFrame: 720,
        },
      ]}
      cta={{
        ecosystem: ["Free $0", "Maker $9/mo", "Early Bird $69", "Scale $24/mo"],
        caveat: "El plan Free conecta 1 proveedor; el failover automático inicia desde Early Bird LTD o Maker Pro.",
        ctaQuestion: "¿Qué plan encaja con tu volumen? Crea tu cuenta en sendrix.alejandrocabeza.dev",
      }}
    />
  );
};
