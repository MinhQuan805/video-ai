import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export const BrandRevealScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const scaleSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });
  const cardScale = interpolate(scaleSpring, [0, 1], [0.75, 1]);
  const opacity = interpolate(scaleSpring, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Center White Squircle App Card (To rõ, chính giữa màn hình) */}
      <div
        style={{
          width: 380,
          height: 380,
          backgroundColor: "#FFFFFF",
          borderRadius: 84,
          boxShadow:
            "0 16px 36px rgba(15, 23, 42, 0.08), 0 0 0 1.5px rgba(15, 23, 42, 0.04)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 44,
          transform: `scale(${cardScale})`,
          opacity,
        }}
      >
        <Img
          src={staticFile("icon/scrapegraph.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Brand Title below Icon */}
      <div
        style={{
          marginTop: 52,
          fontFamily: theme.fonts.inter,
          fontSize: 58,
          fontWeight: 900,
          color: "#0F172A",
          letterSpacing: "3px",
          textTransform: "uppercase",
          opacity,
          transform: `translateY(${interpolate(scaleSpring, [0, 1], [20, 0])}px)`,
        }}
      >
        SCRAPEGRAPHAI
      </div>
    </div>
  );
};

