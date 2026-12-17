import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CreatorBadge } from "../../components/CreatorBadge";
import { SAFE_ZONE, THEME } from "../../theme";

const sceneContainerStyle: React.CSSProperties = {
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between",
  paddingTop: SAFE_ZONE.top + 10,
  paddingBottom: SAFE_ZONE.bottom + 40,
  paddingLeft: SAFE_ZONE.left,
  paddingRight: SAFE_ZONE.right,
  overflow: "hidden",
};

export type TechIconName = "shield" | "lock" | "git" | "server" | "key" | "alert" | "layers";

const TechIcon: React.FC<{ name: TechIconName; color: string; size?: number }> = ({
  name,
  color,
  size = 28,
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "lock":
      return (
        <svg {...common}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "git":
      return (
        <svg {...common}>
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <line x1="6" y1="9" x2="6" y2="21" />
        </svg>
      );
    case "server":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case "key":
      return (
        <svg {...common}>
          <circle cx="7.5" cy="15.5" r="5.5" />
          <path d="m21 2-9.6 9.6" />
          <path d="m15.5 7.5 3 3L22 7l-3-3" />
        </svg>
      );
    case "alert":
      return (
        <svg {...common}>
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "shield":
    default:
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
  }
};

export interface NewsHookData {
  badge: string;
  headline: string;
  highlight: string;
  subheadline: string;
  heroStatus?: {
    leftLabel: string;
    leftValue: string;
    leftTone?: "danger" | "warning" | "accent";
    rightLabel: string;
    rightValue: string;
    rightTone?: "success" | "accent" | "warning";
  };
}

export const NewsHookScene: React.FC<{
  data: NewsHookData;
  accentColor?: string;
}> = ({ data, accentColor = THEME.colors.accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const cardSpring = spring({ frame: frame - 8, fps, config: { damping: 12, mass: 0.8 } });
  const heroSpring = spring({ frame: frame - 20, fps, config: { damping: 13 } });
  const pulse = Math.sin(frame / 7) * 0.02 + 1;

  const toneColor = (tone?: string) => {
    if (tone === "danger") return THEME.colors.danger;
    if (tone === "success") return THEME.colors.success;
    if (tone === "warning") return THEME.colors.warning;
    return accentColor;
  };

  return (
    <div style={sceneContainerStyle}>
      <div style={{ zIndex: 10, transform: `scale(${badgeSpring})`, opacity: badgeSpring }}>
        <CreatorBadge name="Alejandro Cabeza" role="Software Architect" avatarUrl="me.webp" />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 10,
          textAlign: "center",
          width: "100%",
          transform: `scale(${cardSpring})`,
          opacity: cardSpring,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 24px",
            backgroundColor: `${accentColor}26`,
            border: `2px solid ${accentColor}88`,
            borderRadius: THEME.radii.pill,
          }}
        >
          <TechIcon name="alert" color={accentColor} size={22} />
          <span
            style={{
              fontFamily: THEME.fonts.sans,
              fontSize: 21,
              fontWeight: 800,
              color: accentColor,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {data.badge}
          </span>
        </div>

        <h1
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 60,
            fontWeight: 950,
            color: THEME.colors.textPrimary,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          {data.headline}{" "}
          <span style={{ color: accentColor }}>{data.highlight}</span>
        </h1>

        <p
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 30,
            fontWeight: 600,
            color: THEME.colors.textSecondary,
            lineHeight: 1.32,
            margin: 0,
          }}
        >
          {data.subheadline}
        </p>

        {data.heroStatus && (
          <div
            style={{
              width: "100%",
              marginTop: 8,
              padding: "24px 28px",
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              border: `2px solid ${THEME.colors.surfaceBorder}`,
              borderRadius: THEME.radii.card,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              opacity: heroSpring,
              transform: `scale(${interpolate(heroSpring, [0, 1], [0.92, 1]) * pulse})`,
              boxShadow: "0 24px 50px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div style={{ flex: 1, textAlign: "left" }}>
              <div
                style={{
                  fontFamily: THEME.fonts.mono,
                  fontSize: 17,
                  color: THEME.colors.textMuted,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {data.heroStatus.leftLabel}
              </div>
              <div
                style={{
                  fontFamily: THEME.fonts.mono,
                  fontSize: 28,
                  fontWeight: 900,
                  color: toneColor(data.heroStatus.leftTone || "danger"),
                }}
              >
                {data.heroStatus.leftValue}
              </div>
            </div>

            <div
              style={{
                width: 2,
                height: 54,
                backgroundColor: THEME.colors.surfaceBorder,
              }}
            />

            <div style={{ flex: 1, textAlign: "right" }}>
              <div
                style={{
                  fontFamily: THEME.fonts.mono,
                  fontSize: 17,
                  color: THEME.colors.textMuted,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {data.heroStatus.rightLabel}
              </div>
              <div
                style={{
                  fontFamily: THEME.fonts.mono,
                  fontSize: 28,
                  fontWeight: 900,
                  color: toneColor(data.heroStatus.rightTone || "success"),
                }}
              >
                {data.heroStatus.rightValue}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ height: 16 }} />
    </div>
  );
};

export interface NewsConflictData {
  tag: string;
  title: string;
  points: { label: string; detail: string; status?: string; icon?: TechIconName }[];
  customVisual?: React.ReactNode;
}

export const NewsConflictScene: React.FC<{ data: NewsConflictData }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14 } });
  const flowProgress = interpolate(frame, [15, 70], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{ ...sceneContainerStyle, justifyContent: "center", gap: 32 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          textAlign: "center",
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [24, 0])}px)`,
        }}
      >
        <span
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 21,
            fontWeight: 800,
            color: THEME.colors.danger,
            backgroundColor: THEME.colors.dangerSoft,
            border: "2px solid rgba(248, 113, 113, 0.45)",
            padding: "10px 24px",
            borderRadius: THEME.radii.pill,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {data.tag}
        </span>

        <h2
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 50,
            fontWeight: 900,
            color: THEME.colors.textPrimary,
            lineHeight: 1.12,
            margin: 0,
          }}
        >
          {data.title}
        </h2>
      </div>

      {/* Animated flow diagram or custom visual */}
      {data.customVisual ? (
        <div style={{ width: "100%", opacity: flowProgress > 0 ? 1 : 0.9 }}>{data.customVisual}</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
        {data.points.map((pt, i) => {
          const itemSpring = spring({
            frame: frame - (12 + i * 24),
            fps,
            config: { damping: 14 },
          });
          const isLast = i === data.points.length - 1;
          const cardColor = isLast ? THEME.colors.danger : THEME.colors.warning;

          return (
            <React.Fragment key={pt.label}>
              <div
                style={{
                  width: "100%",
                  backgroundColor: THEME.colors.surface,
                  border: `2px solid ${cardColor}55`,
                  borderRadius: THEME.radii.card,
                  padding: "24px 28px",
                  opacity: itemSpring,
                  transform: `translateY(${interpolate(itemSpring, [0, 1], [24, 0])}px)`,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    minWidth: 52,
                    height: 52,
                    borderRadius: 16,
                    backgroundColor: `${cardColor}22`,
                    border: `2px solid ${cardColor}77`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <TechIcon name={pt.icon || (isLast ? "git" : "shield")} color={cardColor} size={26} />
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: THEME.fonts.sans,
                        fontSize: 27,
                        fontWeight: 800,
                        color: THEME.colors.textPrimary,
                      }}
                    >
                      {pt.label}
                    </span>
                    {pt.status && (
                      <span
                        style={{
                          fontFamily: THEME.fonts.mono,
                          fontSize: 17,
                          fontWeight: 800,
                          color: cardColor,
                          backgroundColor: `${cardColor}20`,
                          padding: "4px 12px",
                          borderRadius: THEME.radii.pill,
                        }}
                      >
                        {pt.status}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: THEME.fonts.sans,
                      fontSize: 23,
                      fontWeight: 500,
                      color: THEME.colors.textSecondary,
                      lineHeight: 1.35,
                    }}
                  >
                    {pt.detail}
                  </div>
                </div>
              </div>

              {!isLast && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    height: 54,
                    justifyContent: "center",
                    opacity: flowProgress,
                  }}
                >
                  <div
                    style={{
                      width: 3,
                      height: 36 * flowProgress,
                      background: `linear-gradient(to bottom, ${THEME.colors.warning}, ${THEME.colors.danger})`,
                    }}
                  />
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderLeft: "8px solid transparent",
                      borderRight: "8px solid transparent",
                      borderTop: `10px solid ${THEME.colors.danger}`,
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
        </div>
      )}
    </div>
  );
};

export interface NewsPillarItem {
  title: string;
  detail: string;
  metric?: string;
  icon?: TechIconName;
  atFrame?: number;
}

export const NewsPillarsScene: React.FC<{
  heading: string;
  pillars: NewsPillarItem[];
  accentColor?: string;
}> = ({ heading, pillars, accentColor = THEME.colors.accent }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14 } });

  // Determine which pillar is currently spotlighted based on narration timing
  const segmentSize = durationInFrames / Math.max(1, pillars.length);
  let activeIdx = 0;
  for (let i = 0; i < pillars.length; i++) {
    const start = pillars[i].atFrame ?? Math.floor(i * segmentSize);
    if (frame >= start) {
      activeIdx = i;
    }
  }

  return (
    <div style={{ ...sceneContainerStyle, justifyContent: "center", gap: 26 }}>
      <div style={{ textAlign: "center", opacity: headerSpring }}>
        <div
          style={{
            fontFamily: THEME.fonts.mono,
            fontSize: 19,
            fontWeight: 800,
            color: accentColor,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Punto {activeIdx + 1} de {pillars.length}
        </div>
        <h2
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 44,
            fontWeight: 900,
            color: THEME.colors.textPrimary,
            margin: 0,
          }}
        >
          {heading}
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
        {pillars.map((pillar, idx) => {
          const itemSpring = spring({
            frame: frame - (8 + idx * 12),
            fps,
            config: { damping: 14 },
          });
          const isActive = idx === activeIdx;

          return (
            <div
              key={pillar.title}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 20,
                backgroundColor: isActive ? `${accentColor}16` : THEME.colors.surface,
                border: `2px solid ${isActive ? accentColor : THEME.colors.surfaceBorder}`,
                borderRadius: THEME.radii.card,
                padding: "22px 26px",
                opacity: itemSpring * (isActive ? 1 : 0.42),
                transform: `translateY(${interpolate(itemSpring, [0, 1], [24, 0])}px) scale(${
                  isActive ? 1.02 : 0.98
                })`,
                boxShadow: isActive ? `0 16px 40px ${accentColor}26` : "none",
              }}
            >
              <div
                style={{
                  minWidth: 50,
                  height: 50,
                  borderRadius: 15,
                  backgroundColor: isActive ? accentColor : `${accentColor}26`,
                  border: `2px solid ${accentColor}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {pillar.icon ? (
                  <TechIcon
                    name={pillar.icon}
                    color={isActive ? THEME.colors.bg : accentColor}
                    size={24}
                  />
                ) : (
                  <span
                    style={{
                      fontFamily: THEME.fonts.sans,
                      fontSize: 24,
                      fontWeight: 900,
                      color: isActive ? THEME.colors.bg : accentColor,
                    }}
                  >
                    {idx + 1}
                  </span>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: THEME.fonts.sans,
                      fontSize: 27,
                      fontWeight: 800,
                      color: THEME.colors.textPrimary,
                    }}
                  >
                    {pillar.title}
                  </span>
                  {pillar.metric && (
                    <span
                      style={{
                        fontFamily: THEME.fonts.mono,
                        fontSize: 19,
                        fontWeight: 700,
                        color: THEME.colors.success,
                        backgroundColor: THEME.colors.successSoft,
                        padding: "4px 12px",
                        borderRadius: THEME.radii.pill,
                      }}
                    >
                      {pillar.metric}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontFamily: THEME.fonts.sans,
                    fontSize: 22,
                    fontWeight: 500,
                    color: THEME.colors.textSecondary,
                    lineHeight: 1.32,
                  }}
                >
                  {pillar.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface NewsCtaData {
  ecosystem: string[];
  caveat: string;
  ctaQuestion: string;
}

export const NewsCtaScene: React.FC<{
  data: NewsCtaData;
  accentColor?: string;
}> = ({ data, accentColor = THEME.colors.accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ecoSpring = spring({ frame, fps, config: { damping: 14 } });
  const caveatSpring = spring({ frame: frame - 14, fps, config: { damping: 14 } });
  const ctaSpring = spring({ frame: frame - 28, fps, config: { damping: 12 } });
  const pulse = Math.sin(frame / 7) * 0.02 + 1;

  return (
    <div style={{ ...sceneContainerStyle, justifyContent: "center", gap: 32 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 14,
          opacity: ecoSpring,
        }}
      >
        {data.ecosystem.map((tool) => (
          <span
            key={tool}
            style={{
              fontFamily: THEME.fonts.mono,
              fontSize: 21,
              fontWeight: 700,
              color: THEME.colors.textPrimary,
              backgroundColor: THEME.colors.surface,
              border: `2px solid ${THEME.colors.surfaceBorder}`,
              padding: "10px 20px",
              borderRadius: THEME.radii.pill,
            }}
          >
            {tool}
          </span>
        ))}
      </div>

      <div
        style={{
          width: "100%",
          backgroundColor: THEME.colors.warningSoft,
          border: "2px solid rgba(250, 204, 21, 0.45)",
          borderRadius: THEME.radii.card,
          padding: "24px 28px",
          opacity: caveatSpring,
          transform: `translateY(${interpolate(caveatSpring, [0, 1], [20, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: THEME.fonts.sans,
            fontSize: 19,
            fontWeight: 800,
            color: THEME.colors.warning,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 8,
          }}
        >
          <TechIcon name="alert" color={THEME.colors.warning} size={20} />
          <span>Matiz de Realismo</span>
        </div>
        <div
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 25,
            fontWeight: 600,
            color: THEME.colors.textPrimary,
            lineHeight: 1.35,
          }}
        >
          {data.caveat}
        </div>
      </div>

      <div
        style={{
          width: "100%",
          textAlign: "center",
          backgroundColor: `${accentColor}1f`,
          border: `2px solid ${accentColor}`,
          borderRadius: THEME.radii.card,
          padding: "28px 32px",
          opacity: ctaSpring,
          transform: `scale(${ctaSpring * pulse})`,
          boxShadow: `0 20px 50px ${accentColor}26`,
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.sans,
            fontSize: 31,
            fontWeight: 800,
            color: THEME.colors.textPrimary,
            lineHeight: 1.3,
          }}
        >
          {data.ctaQuestion}
        </div>
      </div>
    </div>
  );
};
