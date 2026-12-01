import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "./theme";

export interface TechExplainerLayoutProps {
  topMotion: React.ReactNode;
  speakerVideo?: React.ReactNode;
  captionComponent?: React.ReactNode;
  darkMode?: boolean;
  speakerBorderRadius?: number;
  speakerCardMargin?: number;
  topStageHeight?: number; // Cho phép tăng kích thước vùng motion graphic to rõ hơn
}

export const TechExplainerLayout: React.FC<TechExplainerLayoutProps> = ({
  topMotion,
  speakerVideo,
  captionComponent,
  darkMode = true,
  speakerBorderRadius = theme.layout.borderRadiusSpeaker,
  speakerCardMargin = 40,
  topStageHeight = 1080, // Tăng không gian vùng motion graphic (từ 940 lên 1080) để card to, rõ và không bao giờ bị cắt
}) => {
  const bgColor = darkMode ? theme.colors.darkBg : theme.colors.lightBg;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        fontFamily: theme.fonts.inter,
        overflow: "hidden",
      }}
    >
      {/* Background Ambient Glow (Subtle Tech Gradient for Dark mode) */}
      {darkMode && (
        <div
          style={{
            position: "absolute",
            top: 150,
            left: "50%",
            transform: "translateX(-50%)",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(99, 102, 241, 0.05) 50%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* TOP STAGE (0 - topStageHeight): Motion Graphic to rõ, không bao giờ bị cắt */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: topStageHeight,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          padding: "20px 40px",
        }}
      >
        {topMotion}
      </div>

      {/* BOTTOM STAGE (topStageHeight - 1920): Speaker / Facecam Stage */}
      <div
        style={{
          position: "absolute",
          top: topStageHeight,
          left: speakerCardMargin,
          width: 1080 - speakerCardMargin * 2,
          height: 1920 - topStageHeight - speakerCardMargin,
          borderRadius: speakerBorderRadius,
          overflow: "hidden",
          backgroundColor: darkMode ? "#111827" : "#E2E8F0",
          boxShadow: darkMode
            ? "0 25px 60px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.08)"
            : "0 20px 45px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04)",
          zIndex: 5,
        }}
      >
        {speakerVideo ? (
          <div style={{ width: "100%", height: "100%", position: "relative" }}>
            {speakerVideo}
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: darkMode ? "#64748B" : "#94A3B8",
              fontSize: 22,
              fontWeight: 500,
            }}
          >
            [Speaker Video Placement]
          </div>
        )}
      </div>

      {/* Floating Center Caption if provided */}
      {captionComponent}
    </AbsoluteFill>
  );
};
