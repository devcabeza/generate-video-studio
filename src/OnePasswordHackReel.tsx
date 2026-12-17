import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import onepasswordWords from "./onepassword_words.json";

export const OnePasswordHackReel: React.FC = () => {
  return (
    <NewsReelTemplate
      audioFile="audio/OnePasswordHackReel_voiceover.wav"
      captions={onepasswordWords}
      accentColor="#38bdf8"
      highlightKeywords={[
        "1Password",
        "GitHub",
        "CI/CD",
        "Zero-Knowledge",
        "zero",
        "secretos",
        "bóvedas",
      ]}
      durations={{
        hook: 225,
        conflict: 495,
        pillars: 1185,
        cta: 600,
      }}
      hook={{
        badge: "Incidente 1Password · 19 Nov",
        headline: "Código malicioso en servidores…",
        highlight: "¿y 0 bóvedas rotas?",
        subheadline: "Qué salvó las contraseñas cuando cayó el perímetro",
        heroStatus: {
          leftLabel: "Backend & CI/CD",
          leftValue: "COMPROMETIDO",
          leftTone: "danger",
          rightLabel: "Bóvedas Clientes",
          rightValue: "0 ROTAS",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "El Firewall Ya Perdió",
        points: [
          {
            label: "Seguridad perimetral tradicional",
            detail: "Firewalls y blindaje de base de datos quedan saltados si comprometen tu CI/CD.",
            status: "SALTADO",
            icon: "shield",
          },
          {
            label: "Vector real: GitHub + Pipeline",
            detail: "Un acceso comprometido a repositorios y secretos expone el corazón del despliegue.",
            status: "VULNERADO",
            icon: "git",
          },
        ],
      }}
      pillarsHeading="3 Lecciones de Arquitectura"
      pillars={[
        {
          title: "Superficie de Ataque: GitHub y CI/CD",
          detail: "El mayor riesgo hoy no es solo tu API en producción, sino repositorios y secretos del pipeline.",
          icon: "git",
          atFrame: 0,
        },
        {
          title: "Diseño Zero-Knowledge",
          detail: "Cifrado local con Clave Maestra + Secret Key; el servidor nunca tiene la llave de tu bóveda.",
          metric: "0 bóvedas",
          icon: "lock",
          atFrame: 420,
        },
        {
          title: "Metadatos y Tokens Expuestos",
          detail: "Rotación total de credenciales internas y códigos ampliados de 6 a 10 caracteres.",
          metric: "6 → 10 chars",
          icon: "key",
          atFrame: 860,
        },
      ]}
      cta={{
        ecosystem: ["GitHub Actions", "CI/CD Secrets", "Zero-Knowledge", "Vault Rotation"],
        caveat: "El diseño Zero-Knowledge complica recuperar cuentas y no te protege del phishing si filtran tu correo.",
        ctaQuestion: "¿Tus pipelines ya aíslan secretos por entorno o siguen expuestos a un solo acceso de GitHub?",
      }}
    />
  );
};
