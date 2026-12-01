import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface CodeDocScreenProps {
  delay?: number;
}

export const CodeDocScreen: React.FC<CodeDocScreenProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth upward scrolling motion revealing Python snippet then JSON output
  const scrollY = interpolate(
    frame - delay,
    [10, 65],
    [0, -360],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const scaleSpring = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.springs.smooth,
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "transparent",
      }}
    >
      {/* Code Browser Window Card (To bản 880px, cao 720px vừa vặn không che phụ đề) */}
      <div
        style={{
          width: 880,
          height: 880,
          borderRadius: 22,
          backgroundColor: "#0D1117",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          boxShadow:
            "0 14px 32px rgba(0, 0, 0, 0.09), 0 2px 8px rgba(0, 0, 0, 0.04)",
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          transform: `scale(${interpolate(scaleSpring, [0, 1], [0.94, 1])})`,
          opacity: scaleSpring,
        }}
      >
        {/* Sleek Browser Window Header Bar */}
        <div
          style={{
            height: 44,
            backgroundColor: "#161B22",
            borderBottom: "1px solid #30363D",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: 8,
            zIndex: 10,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F" }} />
          <span
            style={{
              marginLeft: 14,
              fontSize: 14,
              color: "#8B949E",
              fontFamily: "Consolas, Menlo, Monaco, monospace",
              fontWeight: 500,
            }}
          >
            docs.scrapegraphai.com/examples
          </span>
        </div>

        {/* Scrollable Document Content */}
        <div
          style={{
            width: "100%",
            transform: `translateY(${scrollY}px)`,
          }}
        >
          <Img
            src={staticFile("tech-explainer/2026-11-04/doc_code_snippet_hd.png")}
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

