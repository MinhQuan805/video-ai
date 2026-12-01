import React from "react";
import { Img, staticFile } from "remotion";
import { InteractiveCursor } from "../../../../../../src/visual-systems/tech-explainer/InteractiveCursor";
import { MobileMockup } from "../../../../../../src/visual-systems/tech-explainer/MobileMockup";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface WebDemoScreenProps {
  delay?: number;
}

export const WebDemoScreen: React.FC<WebDemoScreenProps> = ({
  delay = 0,
}) => {
// Button click trigger (clicking on "START SCRAPING" button on the real landing page)
  const clickFrame = 38;

return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        backgroundColor: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontFamily: theme.fonts.inter,
      }}
    >
      {/* Horizontal Ambient Purple Glow Beam across center */}
      <div
        style={{
          position: "absolute",
          top: "46%",
          left: 0,
          transform: "translateY(-50%)",
          width: 1080,
          height: 220,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.45) 50%, transparent 100%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Centered Mobile Phone Mockup Scaled */}
      <div style={{ transform: "scale(0.88)", transformOrigin: "center center", zIndex: 10 }}>
        <MobileMockup
          width={600}
          height={1040}
          glowColor="rgba(168, 85, 247, 0.35)"
        >
          {/* Real Mobile Landing Page View */}
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#EEEEEE",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Top mobile header bar */}
            <div
              style={{
                width: "100%",
                padding: "16px 24px 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid #E2E8F0",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 26 }}>
                  <Img
                    src={staticFile("icon/scrapegraph.png")}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 900,
                    color: "#0F172A",
                    letterSpacing: "-0.3px",
                  }}
                >
                  ScrapeGraphAI
                </span>
              </div>
              <div style={{ color: "#64748B", fontSize: 20, fontWeight: 700 }}>
                ☰
              </div>
            </div>

            {/* Real Screenshot from ScrapeGraphAI Landing Page */}
            <div
              style={{
                flex: 1,
                width: "100%",
                overflow: "hidden",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                padding: "16px 12px",
              }}
            >
              <Img
                src={staticFile("tech-explainer/2026-11-04/landing_hero_demo.jpg")}
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                  borderRadius: 16,
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                }}
              />
            </div>
          </div>
        </MobileMockup>
      </div>

      {/* Interactive Cursor clicking directly on "START SCRAPING" button */}
      <div style={{ zIndex: 30 }}>
        <InteractiveCursor
          startX={720}
          startY={1250}
          targetX={540}
          targetY={930}
          clickFrame={clickFrame}
          enterFrame={10}
        />
      </div>

      
    </div>
  );
};

