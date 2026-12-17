import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import sendrixSecurityWords from "./sendrix_security_words.json";
import { SENDRIX_THEME } from "./theme";

export const SendrixSecurityReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/SendrixSecurityReel_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={sendrixSecurityWords}
      accentColor={SENDRIX_THEME.accent}
      backgroundColor={SENDRIX_THEME.bg}
      highlightKeywords={[
        "Sendrix",
        "AES",
        "GCM",
        "KMS",
        "HMAC",
        "Zero-Log",
        "RAM",
        "spoofing",
        "webhooks",
      ]}
      durations={{
        hook: 214,
        conflict: 502,
        pillars: 959,
        cta: 531,
      }}
      hook={{
        badge: "Sendrix · Seguridad",
        headline: "¿Enrutar correos sin",
        highlight: "exponer payloads en disco?",
        subheadline: "Cómo proteger tokens 2FA y credenciales en un gateway cloud",
        heroStatus: {
          leftLabel: "Cifrado Keys",
          leftValue: "AES-256-GCM",
          leftTone: "accent",
          rightLabel: "HTML en Disco",
          rightValue: "0 BYTES",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Guardar Payloads para Depurar",
        points: [
          {
            label: "HTML y tokens en base de datos",
            detail: "Almacenar correos completos expone códigos 2FA y links de recuperación.",
            status: "RIESGO ALTO",
            icon: "alert",
          },
          {
            label: "Credenciales en texto plano",
            detail: "Una sola filtración compromete todas tus cuentas de Resend, SES o SendGrid.",
            status: "EXPUESTO",
            icon: "key",
          },
        ],
      }}
      pillarsHeading="3 Capas de Seguridad Bancaria"
      pillars={[
        {
          title: "1. Cifrado AES-256-GCM en KMS",
          detail: "Todas tus API keys se cifran en reposo con rotación periódica en KMS aislado.",
          metric: "0 texto plano",
          icon: "key",
          atFrame: 0,
        },
        {
          title: "2. Webhooks Firmados con HMAC",
          detail: "Verificación criptográfica de cada entrega, rebote o queja contra spoofing.",
          metric: "HMAC-SHA256",
          icon: "shield",
          atFrame: 310,
        },
        {
          title: "3. Zero-Log Payloads en RAM",
          detail: "El HTML se procesa en memoria volátil y se descarta al confirmar la entrega.",
          metric: "RAM volátil",
          icon: "lock",
          atFrame: 620,
        },
      ]}
      cta={{
        ecosystem: ["AES-256-GCM", "KMS Aislado", "HMAC Webhooks", "Zero-Log RAM"],
        caveat: "Si tu industria exige cumplimiento on-premise sin salida a cloud gestionado, no es tu camino.",
        ctaQuestion: "¿Qué auditas primero en una API externa? Detalles en sendrix.alejandrocabeza.dev",
      }}
    />
  );
};
