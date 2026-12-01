import React from "react";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface SpeakerPlaceholderProps {
  fullScreen?: boolean;
}

export const SpeakerPlaceholder: React.FC<SpeakerPlaceholderProps> = ({
  fullScreen = false,
}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#B4BCB3",
        background:
          "linear-gradient(180deg, #C2C9C1 0%, #B4BCB3 60%, #9DA59C 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#2C342B",
        fontFamily: theme.fonts.inter,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle Studio Lighting Vignette */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.25) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Speaker Avatar Silhouette */}
      <div
        style={{
          width: fullScreen ? 180 : 130,
          height: fullScreen ? 180 : 130,
          borderRadius: "50%",
          backgroundColor: "#8A9389",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: fullScreen ? 76 : 56 }}>👤</span>
      </div>

      <div
        style={{
          fontSize: fullScreen ? 28 : 22,
          fontWeight: 800,
          color: "#182017",
          marginBottom: 6,
          zIndex: 2,
        }}
      >
        [Khu vực Người Nói / Speaker Facecam]
      </div>
      <div
        style={{
          fontSize: fullScreen ? 16 : 14,
          fontWeight: 600,
          color: "#475246",
          zIndex: 2,
        }}
      >
        Sẵn sàng ghép video chân dung khi có file quay
      </div>

      {/* Microphone Icon Overlay in Front (Bottom Center) */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.35))",
        }}
      >
        <svg width="44" height="60" viewBox="0 0 24 32" fill="none">
          {/* Mic Capsule */}
          <rect x="7" y="2" width="10" height="18" rx="5" fill="#1E293B" />
          <path
            d="M4 12 C4 18 20 18 20 12"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line x1="12" y1="21" x2="12" y2="28" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="8" y1="28" x2="16" y2="28" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      </div>
    </div>
  );
};

