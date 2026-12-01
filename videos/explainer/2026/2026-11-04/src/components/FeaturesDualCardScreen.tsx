import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
export const FeaturesDualCardScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered entrance springs
  const card1Spring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 130 },
  });
  const card2Spring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 130 },
  });

  // Kinetic caption at bottom:
  // 0 - 30f: "THƯ VIỆN"
  // 30 - 60f: "PYTHON"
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
        padding: "60px 40px",
        overflow: "hidden",
      }}
    >
      {/* Container for real feature cards (To rõ 920px) */}
      <div
        style={{
          display: "flex",
          gap: 24,
          width: 920,
          justifyContent: "center",
          
        }}
      >
        {/* Card 1: Real Scrape Feature Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 22,
            overflow: "hidden",
            border: "1.5px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)",
            transform: `translateY(${interpolate(card1Spring, [0, 1], [40, 0])}px) scale(${interpolate(card1Spring, [0, 1], [0.92, 1])})`,
            opacity: card1Spring,
            backgroundColor: "#161B22",
          }}
        >
          <Img
            src={staticFile("tech-explainer/2026-11-04/feature_scrape.jpg")}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </div>

        {/* Card 2: Real Extract Feature Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 22,
            overflow: "hidden",
            border: "1.5px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)",
            transform: `translateY(${interpolate(card2Spring, [0, 1], [40, 0])}px) scale(${interpolate(card2Spring, [0, 1], [0.92, 1])})`,
            opacity: card2Spring,
            backgroundColor: "#161B22",
          }}
        >
          <Img
            src={staticFile("tech-explainer/2026-11-04/feature_extract.jpg")}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </div>
      </div>

      
    </div>
  );
};
