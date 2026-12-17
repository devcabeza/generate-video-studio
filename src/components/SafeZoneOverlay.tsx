import React from "react";
import { SAFE_ZONE } from "../theme";

interface SafeZoneOverlayProps {
  visible?: boolean;
}

export const SafeZoneOverlay: React.FC<SafeZoneOverlayProps> = ({ visible = false }) => {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      {/* Top danger zone */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: SAFE_ZONE.top,
          backgroundColor: "rgba(248, 113, 113, 0.15)",
          borderBottom: "2px dashed rgba(248, 113, 113, 0.7)",
        }}
      />
      {/* Bottom danger zone */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: SAFE_ZONE.bottom,
          backgroundColor: "rgba(248, 113, 113, 0.15)",
          borderTop: "2px dashed rgba(248, 113, 113, 0.7)",
        }}
      />
      {/* Right action buttons danger zone */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE.top,
          bottom: SAFE_ZONE.bottom,
          right: 0,
          width: SAFE_ZONE.right,
          backgroundColor: "rgba(250, 204, 21, 0.12)",
          borderLeft: "2px dashed rgba(250, 204, 21, 0.7)",
        }}
      />
    </div>
  );
};
