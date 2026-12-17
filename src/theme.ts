export const THEME = {
  colors: {
    bg: "#0d0c0b",
    bgElevated: "#171513",
    surface: "rgba(255, 255, 255, 0.04)",
    surfaceBorder: "rgba(255, 255, 255, 0.12)",
    textPrimary: "#ffffff",
    textSecondary: "#d6d3d1",
    textMuted: "#a8a29e",
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    accentBorder: "rgba(56, 189, 248, 0.5)",
    warning: "#facc15",
    warningSoft: "rgba(250, 204, 21, 0.14)",
    danger: "#f87171",
    dangerSoft: "rgba(248, 113, 113, 0.14)",
    success: "#4ade80",
    successSoft: "rgba(74, 222, 128, 0.14)",
  },
  fonts: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  radii: {
    pill: 999,
    card: 28,
    badge: 18,
  },
} as const;

/**
 * Safe zones for 1080x1920 vertical video (Reels / TikTok / YouTube Shorts).
 * Keeps key visual cards and CTAs clear of platform chrome (top status, right action bar, bottom caption area).
 */
export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  top: 150,
  bottom: 340,
  left: 56,
  right: 120,
  captionsOffsetY: 1380,
} as const;

/**
 * Sendrix brand palette extracted from https://sendrix.alejandrocabeza.dev/
 */
export const SENDRIX_THEME = {
  bg: "#08080A",
  bgElevated: "#0D0E12",
  surface: "#111117",
  textPrimary: "#E2E8F0",
  accent: "#F59E0B",
  accentBright: "#FBBF24",
  success: "#10B981",
  danger: "#EF4444",
} as const;
