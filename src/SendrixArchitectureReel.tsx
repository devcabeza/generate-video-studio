import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import sendrixArchitectureWords from "./sendrix_architecture_words.json";
import { SENDRIX_THEME } from "./theme";

export const SendrixArchitectureReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/SendrixArchitectureReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={sendrixArchitectureWords}
      accentColor={SENDRIX_THEME.accent}
      backgroundColor={SENDRIX_THEME.bg}
      highlightKeywords={[
        "Sendrix",
        "failover",
        "Redis",
        "Horizon",
        "Resend",
        "Postmark",
        "SES",
        "SDK",
        "headers",
      ]}
      durations={{
        hook: 226,
        conflict: 444,
        pillars: 1099,
        cta: 442,
      }}
      hook={{
        badge: "Sendrix · Arquitectura",
        headline: "¿Failover de email sin",
        highlight: "migrar tus cuentas?",
        subheadline: "Conserva tu reputación de dominio y conecta tus API keys",
        heroStatus: {
          leftLabel: "Tu Dominio & ESPs",
          leftValue: "INTACTOS",
          leftTone: "accent",
          rightLabel: "Setup Completo",
          rightValue: "2 MINUTOS",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Múltiples SDKs en tu Backend",
        points: [
          {
            label: "Código acoplado y duplicados",
            detail: "Mantener reintentos manuales para 3 ESPs dispara el riesgo de enviar correos dobles.",
            status: "FRÁGIL",
            icon: "git",
          },
          {
            label: "Colas y supresiones propias",
            detail: "Terminas depurando workers en Redis y listas de rebotes en vez de tu producto.",
            status: "COSTOSO",
            icon: "server",
          },
        ],
      }}
      pillarsHeading="El Pipeline en 3 Pasos"
      pillars={[
        {
          title: "1. Endpoint HTTP o SDK Unificado",
          detail: "Apunta a POST /v1/emails/send o usa @sendrix/sdk (TS / Python) sin tocar plantillas.",
          metric: "1 API",
          icon: "layers",
          atFrame: 0,
        },
        {
          title: "2. Horizon + Suppression Guard",
          detail: "Redis y Horizon bloquean rebotes y quejas previas antes de llamar a ningún ESP.",
          metric: "Pre-flight",
          icon: "shield",
          atFrame: 340,
        },
        {
          title: "3. Hot-Swap sin alterar headers",
          detail: "Si el primario falla o supera tu timeout, salta al respaldo con 200 OK limpio.",
          metric: "0 duplicados",
          icon: "server",
          atFrame: 690,
        },
      ]}
      cta={{
        ecosystem: ["POST /v1/send", "TypeScript SDK", "Python SDK", "Redis + Horizon"],
        caveat: "Necesitas al menos 2 proveedores configurados para que el salto automático tenga respaldo.",
        ctaQuestion: "¿Ya tienes respaldo de correo? Pruébalo en sendrix.alejandrocabeza.dev",
      }}
    />
  );
};
