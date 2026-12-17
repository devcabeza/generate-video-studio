import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import sendrixSpofWords from "./sendrix_spof_words.json";
import { SENDRIX_THEME } from "./theme";

export const SendrixSpofReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/SendrixSpofReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={sendrixSpofWords}
      accentColor={SENDRIX_THEME.accent}
      backgroundColor={SENDRIX_THEME.bg}
      highlightKeywords={[
        "Sendrix",
        "Resend",
        "SendGrid",
        "Postmark",
        "500",
        "138",
        "250",
        "32%",
        "failover",
        "SMTP",
      ]}
      durations={{
        hook: 230,
        conflict: 534,
        pillars: 1158,
        cta: 476,
      }}
      hook={{
        badge: "Sendrix · Alta Disponibilidad",
        headline: "¿Qué pasa en tu SaaS cuando",
        highlight: "tu email devuelve 500?",
        subheadline: "15 minutos de caída bastan para frenar logins y pagos",
        heroStatus: {
          leftLabel: "SendGrid (Primario)",
          leftValue: "500 ERROR",
          leftTone: "danger",
          rightLabel: "Postmark (Failover)",
          rightValue: "200 OK · 138ms",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Un Solo Proveedor es un SPOF",
        points: [
          {
            label: "Latencias de hasta 12s en picos",
            detail: "Hasta gigantes como Resend o SendGrid sufren degradación de red y DNS.",
            status: "COLAPSA",
            icon: "alert",
          },
          {
            label: "Workers saturados y cola rota",
            detail: "Tu backend queda esperando respuesta mientras los correos críticos se acumulan.",
            status: "BLOQUEADO",
            icon: "server",
          },
        ],
      }}
      pillarsHeading="3 Golpes Directos en Producción"
      pillars={[
        {
          title: "Logins 2FA y Magic Links caídos",
          detail: "Usuarios bloqueados fuera de tu app; soporte saturado de tickets de pánico.",
          metric: "-32% retención",
          icon: "lock",
          atFrame: 0,
        },
        {
          title: "Checkout y facturas detenidas",
          detail: "Confirmaciones de pago que no llegan y carritos abandonados en vivo.",
          metric: "$1.2k–$8.5k/h",
          icon: "alert",
          atFrame: 350,
        },
        {
          title: "Sendrix Smart Mesh en 138ms",
          detail: "Si el primario falla o supera 250ms, enruta al backup sin duplicar correos.",
          metric: "138ms failover",
          icon: "layers",
          atFrame: 720,
        },
      ]}
      cta={{
        ecosystem: ["Resend", "Postmark", "AWS SES", "SendGrid", "Mailgun", "Brevo", "SMTP"],
        caveat: "Si estás validando una landing estática sin usuarios activos, un solo proveedor te basta.",
        ctaQuestion: "¿Qué proveedor usas hoy? Simula una caída en sendrix.alejandrocabeza.dev",
      }}
    />
  );
};
