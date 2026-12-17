import React from "react";
import { NewsReelTemplate } from "./NewsReelTemplate";
import nodeWsWords from "./node_websocket_masking_words.json";

export const NodeWebSocketMaskingNativoReel: React.FC = () => {
  // Durations estimated — to be adjusted after real audio is generated
  const durations = {
    hook: 265,
    conflict: 335,
    pillars: 933,
    cta: 458,
  };

  return (
    <NewsReelTemplate
      audioFile="audio/node_websocket_masking_voiceover.wav"
      musicFile="audio/sendrix_ambient_music.mp3"
      musicVolume={0.09}
      captions={nodeWsWords}
      accentColor="#4ade80"
      showCaptions={false}
      highlightKeywords={[
        "Node",
        "WebSockets",
        "websocketMask",
        "websocketUnmask",
        "http",
        "ws",
        "50×",
        "Kubernetes",
        "Docker",
        "32 bytes",
      ]}
      showSafeZones={false}
      durations={durations}
      hook={{
        badge: "Node.js 26.12 · ws",
        headline: "¿Quemando CPU con WebSockets?",
        highlight: "Node 26.12 lo cambia",
        subheadline: "El enmascarado de frames ahora es nativo",
        heroStatus: {
          leftLabel: "JS Puro / Addons",
          leftValue: "LENTO / BUILD",
          leftTone: "danger",
          rightLabel: "http.websocketMask",
          rightValue: "50× MÁS RÁPIDO",
          rightTone: "success",
        },
      }}
      conflict={{
        tag: "El Error de la Solución Obvia",
        title: "Por qué el fallback anterior fallaba",
        points: [
          {
            label: "JS puro disparaba la latencia",
            detail: "Enmascarar frames en JavaScript puro agregaba ciclos de CPU en cada mensaje.",
            status: "LENTO",
            icon: "alert",
          },
          {
            label: "Addons nativos complicaban el build",
            detail: "Mantener dependencias nativas rompía pipelines y builds en Docker.",
            status: "FRÁGIL",
            icon: "server",
          },
        ],
      }}
      pillarsHeading="Tres cambios en Node 26.12"
      pillars={[
        {
          title: "API nativa en http",
          detail: "websocketMask y websocketUnmask integradas en el core.",
          metric: "http",
          icon: "layers",
          atFrame: 140,
        },
        {
          title: "Hasta 50× más rápido",
          detail: "En frames realistas, supera al fallback JS.",
          metric: "50×",
          icon: "server",
          atFrame: 350,
        },
        {
          title: "Cero binarios nativos",
          detail: "Adiós a compilar addons en tu pipeline.",
          metric: "0 deps",
          icon: "shield",
          atFrame: 560,
        },
      ]}
      cta={{
        ecosystem: ["Node.js", "ws", "Docker", "Kubernetes", "OpenSSL"],
        caveat: "En mensajes menores a 32 bytes es más lento que JS puro y tiene rechazos estrictos documentados.",
        ctaQuestion:
          "¿Todavía instalas addons nativos para WebSockets o ya planeas actualizar tu runtime?",
      }}
    />
  );
};