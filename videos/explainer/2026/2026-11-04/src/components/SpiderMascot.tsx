import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface SpiderMascotProps {
  delay?: number;
}

export const SpiderMascot: React.FC<SpiderMascotProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Drop down spring on silk thread from ceiling
  const dropProgress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, mass: 0.9, stiffness: 100 },
  });

  // Spider settles in the vertical middle between top of screen (0) and captions (920)
  const spiderY = interpolate(dropProgress, [0, 1], [-400, 270]);

  // Gentle pendulum swing around ceiling pivot
  const swingAngle = Math.sin((frame - delay) / 8.5) * 3.8;

  // Kinetic captions right below spider (Nick Saraev signature style)
  const words = [
    { text: "CÔNG CỤ AI", start: 0 },
    { text: "CÀO DỮ LIỆU", start: 36 },
    { text: "INTERNET", start: 72 },
    { text: "MIỄN PHÍ", start: 108 },
  ];

  let currentWord = words[0].text;
  let wordLocalFrame = frame;
  for (const w of words) {
    if (frame >= w.start) {
      currentWord = w.text;
      wordLocalFrame = frame - w.start;
    }
  }

  const wordSpring = spring({
    frame: wordLocalFrame,
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 220 },
  });

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        width: "100%",
        height: "100%",
        fontFamily: theme.fonts.inter,
      }}
    >
      {/* Pendulum group rotating around the ceiling attachment point (top: 0) */}
      <div
        style={{
          position: "absolute",
          top: -20,
          left: 0,
          right: 0,
          height: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transformOrigin: "50% 0px",
          transform: `rotate(${swingAngle}deg)`,
        }}
      >
        {/* Full-length silk thread extending all the way from the top screen border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            width: 3.5,
            height: spiderY + 50,
            backgroundColor: "#111827",
            opacity: 0.88,
            transform: "translateX(-50%)",
            boxShadow: "0 0 4px rgba(0, 0, 0, 0.15)",
          }}
        />

        {/* Spider mascot container (To hơn, nằm thấp xuống giữa khoảng motion) */}
        <div
          style={{
            position: "absolute",
            top: spiderY,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Official ScrapeGraph Spider Logo (To hơn: 320x280) */}
          <div
            style={{
              width: 320,
              height: 280,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.1))",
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

          {/* Kinetic Caption right below spider (Giữ lại theo yêu cầu) */}
          <div
            style={{
              marginTop: 18,
              fontFamily: theme.fonts.frauncesNormal,
              fontSize: 52,
              fontWeight: 800,
              color: "#1E293B",
              letterSpacing: "-0.5px",
              textTransform: "uppercase",
              textAlign: "center",
              filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.08))",
              transform: `scale(${interpolate(wordSpring, [0, 1], [0.85, 1])})`,
              opacity: wordSpring,
            }}
          >
            {currentWord}
          </div>
        </div>
      </div>
    </div>
  );
};

