import React from "react";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const CEMOC_FONTS = {
  display: jakarta.fontFamily,
  body: inter.fontFamily,
} as const;

export const CEMOC_COLORS = {
  forestDeep: "#0B2E28",
  forest: "#103F37",
  tealPrimary: "#1D6F63",
  tealBright: "#25897A",
  mintSoft: "#E4F3EF",
  mintBorder: "#B9DFD5",
  mintGlow: "#4DD4BC",
  bgLight: "#F5F9F8",
  surface: "#FFFFFF",
  surfaceMuted: "#EEF4F2",
  borderLight: "#DCE7E4",
  inkPrimary: "#0F2420",
  inkSecondary: "#4B635E",
  inkMuted: "#6F8681",
  coralEmergency: "#D94B38",
  coralSoft: "#FDECE9",
  goldStar: "#F59E0B",
  white: "#FFFFFF",
} as const;

export const CEMOC_TIMING = {
  fps: 30,
  transitionFrames: 15,
  scenes: {
    hero: 165,
    booking: 185,
    specialists: 175,
    pricing: 170,
    infrastructure: 175,
    closing: 165,
  },
} as const;

export const CEMOC_TOTAL_FRAMES =
  CEMOC_TIMING.scenes.hero +
  CEMOC_TIMING.scenes.booking +
  CEMOC_TIMING.scenes.specialists +
  CEMOC_TIMING.scenes.pricing +
  CEMOC_TIMING.scenes.infrastructure +
  CEMOC_TIMING.scenes.closing -
  5 * CEMOC_TIMING.transitionFrames; // 1035 - 75 = 960 frames (32.0s)

export const CemocLogoMark: React.FC<{
  readonly light?: boolean;
  readonly size?: number;
}> = ({ light = false, size = 44 }) => {
  const bg = light ? "rgba(255,255,255,0.14)" : CEMOC_COLORS.tealPrimary;
  const cross = light ? CEMOC_COLORS.mintGlow : CEMOC_COLORS.white;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.26),
        backgroundColor: bg,
        border: light ? "1.5px solid rgba(77, 212, 188, 0.4)" : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        <rect x="9.5" y="3" width="5" height="18" rx="1.6" fill={cross} />
        <rect x="3" y="9.5" width="18" height="5" rx="1.6" fill={cross} />
      </svg>
    </div>
  );
};

export const CheckCircleIcon: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({ size = 24, color = CEMOC_COLORS.tealPrimary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} fillOpacity={0.14} stroke={color} strokeWidth="2" />
    <path
      d="M7.5 12.5L10.5 15.5L16.5 9"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalendarIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 24,
  color = CEMOC_COLORS.tealPrimary,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5" width="18" height="16" rx="3" stroke={color} strokeWidth="2" />
    <path d="M3 10H21" stroke={color} strokeWidth="2" />
    <path d="M8 3V7M16 3V7" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ClockIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 24,
  color = CEMOC_COLORS.tealPrimary,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    <path d="M12 7V12L15.5 14" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PhoneIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 24,
  color = CEMOC_COLORS.white,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MapPinIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 26,
  color = CEMOC_COLORS.tealPrimary,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity={0.16}
    />
    <circle cx="12" cy="10" r="2.6" fill={color} />
  </svg>
);

export const SearchIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 24,
  color = CEMOC_COLORS.inkMuted,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2.2" />
    <path d="M20 20L16.2 16.2" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const PulseIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 26,
  color = CEMOC_COLORS.coralEmergency,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 12h4l2.5-7 4 14 2.5-7H21"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShieldIcon: React.FC<{ readonly size?: number; readonly color?: string }> = ({
  size = 26,
  color = CEMOC_COLORS.tealPrimary,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity={0.12}
    />
    <path d="M9.5 12h5M12 9.5v5" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const StarRow: React.FC = () => (
  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width={20} height={20} viewBox="0 0 24 24" fill={CEMOC_COLORS.goldStar}>
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
      </svg>
    ))}
  </div>
);
