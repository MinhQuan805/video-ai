import React from "react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

export interface MobileMockupProps {
  src?: string;
  children?: React.ReactNode;
  width?: number;
  height?: number;
  scrollY?: number; // Pixels to scroll the screenshot down
  delay?: number;
  glowColor?: string;
  style?: React.CSSProperties;
}

export const MobileMockup: React.FC<MobileMockupProps> = ({
  src,
  children,
  width = 540,
  height = 800,
  scrollY = 0,
  delay = 0,
  glowColor = "rgba(56, 189, 248, 0.25)",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.springs.smooth,
  });

  const scale = interpolate(progress, [0, 1], [0.92, 1]);
  const translateY = interpolate(progress, [0, 1], [40, 0]);
  const opacity = interpolate(progress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        borderRadius: theme.layout.borderRadiusMobile,
        backgroundColor: "#0F172A",
        border: "8px solid #1E293B",
        boxShadow: `0 25px 60px -15px rgba(0, 0, 0, 0.6), 0 0 50px -10px ${glowColor}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {/* Top Status Bar & Dynamic Island */}
      <div
        style={{
          width: "100%",
          height: 38,
          position: "relative",
          zIndex: 10,
          backgroundColor: "rgba(15, 23, 42, 0.8)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* Dynamic Island Pill */}
        <div
          style={{
            width: 90,
            height: 18,
            backgroundColor: "#000000",
            borderRadius: 12,
            boxShadow: "inset 0 0 2px rgba(255, 255, 255, 0.2)",
          }}
        />
      </div>

      {/* Screen Content Viewport */}
      <div
        style={{
          flex: 1,
          width: "100%",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
        }}
      >
        {src ? (
          <div
            style={{
              width: "100%",
              transform: `translateY(-${scrollY}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            <Img
              src={src}
              alt="Mobile Screenshot"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>
        ) : (
          children
        )}
      </div>

      {/* Bottom Home Indicator Bar */}
      <div
        style={{
          width: "100%",
          height: 24,
          position: "absolute",
          bottom: 0,
          left: 0,
          zIndex: 10,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 120,
            height: 4,
            backgroundColor: "rgba(255, 255, 255, 0.4)",
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
};
