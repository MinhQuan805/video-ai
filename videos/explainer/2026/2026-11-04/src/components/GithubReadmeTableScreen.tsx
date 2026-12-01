import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const GithubReadmeTableScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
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
        padding: "40px",
        overflow: "hidden",
      }}
    >
      {/* Real GitHub Scraped Screenshot Card */}
      <div
        style={{
          position: "relative",
          width: 920,
          backgroundColor: "#0D1117",
          borderRadius: 24,
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          boxShadow:
            "0 14px 32px rgba(0, 0, 0, 0.09), 0 2px 8px rgba(0, 0, 0, 0.04)",
          overflow: "hidden",
          transform: `scale(${interpolate(enterSpring, [0, 1], [0.92, 1])})`,
          opacity: enterSpring,
        }}
      >
        <Img
          src={staticFile("tech-explainer/2026-11-04/github_table_clean.png")}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            padding: "20px 24px 24px",
          }}
        />
      </div>
    </div>
  );
};
