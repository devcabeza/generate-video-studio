import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

interface CreatorBadgeProps {
  name: string;
  role: string;
  avatarUrl: string;
}

export const CreatorBadge: React.FC<CreatorBadgeProps> = ({
  name,
  role,
  avatarUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  const pulse = Math.sin(frame / 6) * 0.15 + 1;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "10px 22px 10px 12px",
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(12px)",
        borderRadius: 999,
        border: "2px solid #e5dfd7",
        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.08)",
        transform: `translateY(${interpolate(entrance, [0, 1], [-30, 0])}px) scale(${entrance})`,
        opacity: entrance,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 58,
          height: 58,
          borderRadius: 999,
          overflow: "hidden",
          border: "2.5px solid #e8593c",
          backgroundColor: "#f5eee6",
        }}
      >
        <Img
          src={staticFile(avatarUrl)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 2,
            right: 2,
            width: 12,
            height: 12,
            backgroundColor: "#22c55e",
            borderRadius: "50%",
            border: "2px solid #ffffff",
            transform: `scale(${pulse})`,
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "#1e1c1a",
              letterSpacing: "-0.02em",
            }}
          >
            {name}
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="#3b82f6"
            style={{ flexShrink: 0 }}
          >
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
          </svg>
        </div>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#78716c",
            letterSpacing: "-0.01em",
          }}
        >
          {role}
        </span>
      </div>
    </div>
  );
};
