import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

export interface WindowCardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: number | string;
  height?: number | string;
  delay?: number;
  glowColor?: string;
  darkMode?: boolean;
  style?: React.CSSProperties;
}

export const WindowCard: React.FC<WindowCardProps> = ({
  title,
  subtitle,
  children,
  width = 860,
  height = "auto",
  delay = 0,
  glowColor = "rgba(56, 189, 248, 0.2)",
  darkMode = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.springs.smooth,
  });

  const scale = interpolate(progress, [0, 1], [0.94, 1]);
  const translateY = interpolate(progress, [0, 1], [30, 0]);
  const opacity = interpolate(progress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const bgColor = darkMode ? theme.colors.darkCard : theme.colors.lightCard;
  const borderColor = darkMode
    ? theme.colors.darkCardBorder
    : theme.colors.lightCardBorder;
  const textColor = darkMode ? theme.colors.darkText : theme.colors.lightText;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        borderRadius: theme.layout.borderRadiusCard,
        backgroundColor: bgColor,
        border: `1px solid ${borderColor}`,
        boxShadow: `0 20px 50px -10px rgba(0, 0, 0, 0.4), 0 0 35px -5px ${glowColor}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: theme.fonts.inter,
        ...style,
      }}
    >
      {/* Window Header */}
      <div
        style={{
          height: 48,
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${borderColor}`,
          backgroundColor: darkMode
            ? "rgba(255, 255, 255, 0.02)"
            : "rgba(0, 0, 0, 0.02)",
        }}
      >
        {/* macOS Traffic Dots */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: theme.colors.dotRed,
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: theme.colors.dotYellow,
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: theme.colors.dotGreen,
            }}
          />
        </div>

        {/* Title / Breadcrumb */}
        {title && (
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: textColor,
              letterSpacing: "0.2px",
              opacity: 0.9,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span>{title}</span>
            {subtitle && (
              <span style={{ opacity: 0.5, fontWeight: 400 }}>· {subtitle}</span>
            )}
          </div>
        )}

        <div style={{ width: 44 }} />
      </div>

      {/* Card Content */}
      <div style={{ padding: 28, position: "relative" }}>{children}</div>
    </div>
  );
};
