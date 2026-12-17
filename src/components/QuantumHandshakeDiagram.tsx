import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";

/**
 * Animated SVG diagram illustrating "Harvest Now, Decrypt Later" vs Hybrid PQC Handshake.
 */
export const QuantumHandshakeDiagram: React.FC<{ accentColor?: string }> = ({
  accentColor = "#22d3ee",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const card2 = spring({ frame: frame - 24, fps, config: { damping: 14 } });
  const packetX = interpolate(frame % 55, [0, 55], [0, 1]);
  const pulse = Math.sin(frame / 6) * 0.15 + 0.85;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%" }}>
      {/* Track 1: Harvest Now, Decrypt Later */}
      <div
        style={{
          backgroundColor: THEME.colors.dangerSoft,
          border: "2px solid rgba(248, 113, 113, 0.5)",
          borderRadius: THEME.radii.card,
          padding: "22px 24px",
          opacity: card1,
          transform: `translateY(${interpolate(card1, [0, 1], [20, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: THEME.colors.danger,
              letterSpacing: "0.06em",
            }}
          >
            HARVEST NOW · DECRYPT LATER
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              color: THEME.colors.danger,
              backgroundColor: "rgba(248,113,113,0.18)",
              padding: "4px 12px",
              borderRadius: THEME.radii.pill,
            }}
          >
            VULNERABLE
          </span>
        </div>

        <svg width="100%" height="96" viewBox="0 0 840 96">
          {/* Nodes */}
          <rect x="8" y="16" width="185" height="64" rx="14" fill="#1c1917" stroke="#f87171" strokeWidth="2" />
          <text x="100" y="45" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700" fontFamily="sans-serif">
            Tráfico TLS Hoy
          </text>
          <text x="100" y="67" textAnchor="middle" fill="#a8a29e" fontSize="14" fontFamily="monospace">
            RSA / ECDH
          </text>

          <line x1="193" y1="48" x2="320" y2="48" stroke="#f87171" strokeWidth="3" strokeDasharray="8 6" />
          <circle cx={193 + packetX * 127} cy="48" r="7" fill="#f87171" opacity={pulse} />

          <rect x="320" y="16" width="200" height="64" rx="14" fill="#1c1917" stroke="#facc15" strokeWidth="2" />
          <text x="420" y="45" textAnchor="middle" fill="#facc15" fontSize="18" fontWeight="700" fontFamily="sans-serif">
            Capturado en Disco
          </text>
          <text x="420" y="67" textAnchor="middle" fill="#a8a29e" fontSize="14" fontFamily="monospace">
            Almacenado hoy
          </text>

          <line x1="520" y1="48" x2="640" y2="48" stroke="#f87171" strokeWidth="3" strokeDasharray="8 6" />
          <circle cx={520 + packetX * 120} cy="48" r="7" fill="#f87171" opacity={pulse} />

          <rect x="640" y="16" width="192" height="64" rx="14" fill="rgba(248,113,113,0.18)" stroke="#f87171" strokeWidth="2.5" />
          <text x="736" y="45" textAnchor="middle" fill="#f87171" fontSize="18" fontWeight="800" fontFamily="sans-serif">
            Descifrado Mañana
          </text>
          <text x="736" y="67" textAnchor="middle" fill="#fca5a5" fontSize="14" fontFamily="monospace">
            Q-Day
          </text>
        </svg>
      </div>

      {/* Track 2: Hybrid Handshake */}
      <div
        style={{
          backgroundColor: `${accentColor}14`,
          border: `2px solid ${accentColor}77`,
          borderRadius: THEME.radii.card,
          padding: "22px 24px",
          opacity: card2,
          transform: `translateY(${interpolate(card2, [0, 1], [20, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: "0.06em",
            }}
          >
            HANDSHAKE HÍBRIDO · X25519 + ML-KEM
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              color: THEME.colors.success,
              backgroundColor: THEME.colors.successSoft,
              padding: "4px 12px",
              borderRadius: THEME.radii.pill,
            }}
          >
            BLINDADO
          </span>
        </div>

        <svg width="100%" height="96" viewBox="0 0 840 96">
          <rect x="8" y="16" width="215" height="64" rx="14" fill="#171513" stroke={accentColor} strokeWidth="2" />
          <text x="115" y="45" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700" fontFamily="sans-serif">
            Cliente / Túnel
          </text>
          <text x="115" y="67" textAnchor="middle" fill={accentColor} fontSize="14" fontFamily="monospace">
            KeyShare Híbrido ↑
          </text>

          <line x1="223" y1="48" x2="595" y2="48" stroke={accentColor} strokeWidth="3.5" />
          <circle cx={223 + packetX * 372} cy="48" r="8" fill="#4ade80" />

          <rect x="330" y="22" width="160" height="52" rx="26" fill="#0d0c0b" stroke="#4ade80" strokeWidth="2" />
          <text x="410" y="54" textAnchor="middle" fill="#4ade80" fontSize="16" fontWeight="800" fontFamily="monospace">
            MTU · ~1.2 KB+
          </text>

          <rect x="595" y="16" width="237" height="64" rx="14" fill="rgba(74,222,128,0.14)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="713" y="45" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="sans-serif">
            Edge / Kubernetes
          </text>
          <text x="713" y="67" textAnchor="middle" fill="#4ade80" fontSize="14" fontFamily="monospace">
            Seguro Hoy y Mañana
          </text>
        </svg>
      </div>
    </div>
  );
};
