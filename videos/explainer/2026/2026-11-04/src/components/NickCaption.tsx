import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export type CaptionMode =
  | "punch-black"   // All-caps bold serif italic đen (trên nền sáng - Playfair Display)
  | "punch-white"   // All-caps bold serif italic trắng (trên nền tối - Playfair Display)
  | "solo-two-line" // 2 dòng trên ngực người nói: dòng 1 italic serif trắng, dòng 2 bold sans mint glow
  | "single-mint"   // 1 từ mint/cyan sans-serif trên mặt người
  | "single-white";  // 1 từ sans-serif trắng

export interface NickCaptionProps {
  text: string;
  subText?: string;
  mode?: CaptionMode;
  top?: number;
  bottom?: number;
  enterFrame?: number;
  fontSize?: number;
}

export const NickCaption: React.FC<NickCaptionProps> = ({
  text,
  subText,
  mode = "punch-black",
  top,
  bottom,
  enterFrame = 0,
  fontSize,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle pop-in scale spring
  const popSpring = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 220 },
  });

  const scale = interpolate(popSpring, [0, 1], [0.88, 1]);
  const opacity = interpolate(popSpring, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Base positioning container
  const positionStyle: React.CSSProperties = {
    position: "absolute",
    left: 0,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 50,
    pointerEvents: "none",
    opacity,
    transform: `scale(${scale})`,
    ...(top !== undefined ? { top } : {}),
    ...(bottom !== undefined ? { bottom } : {}),
  };

  if (mode === "punch-black") {
    return (
      <div style={positionStyle}>
        <div
          style={{
            fontFamily: theme.fonts.frauncesNormal,
            fontSize: fontSize || 64,
            fontWeight: 800,
            color: "#0F172A",
            textTransform: "uppercase",
            letterSpacing: "-0.5px",
            filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.08))",
            textAlign: "center",
          }}
        >
          {text}
        </div>
      </div>
    );
  }

  if (mode === "punch-white") {
    return (
      <div style={positionStyle}>
        <div
          style={{
            fontFamily: theme.fonts.frauncesNormal,
            fontSize: fontSize || 68,
            fontWeight: 800,
            color: "#FFFFFF",
            textTransform: "uppercase",
            letterSpacing: "-0.5px",
            filter: "drop-shadow(0 4px 18px rgba(0, 0, 0, 0.8))",
            textAlign: "center",
          }}
        >
          {text}
        </div>
      </div>
    );
  }

  if (mode === "solo-two-line") {
    return (
      <div style={positionStyle}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: 1.1,
          }}
        >
          {/* Top line: Upright Fraunces white */}
          <span
            style={{
              fontFamily: theme.fonts.frauncesNormal,
              fontWeight: 800,
              fontSize: fontSize ? fontSize * 0.72 : 46,
              color: "#FFFFFF",
              filter: "drop-shadow(0 3px 12px rgba(0, 0, 0, 0.9))",
              letterSpacing: "-0.5px",
            }}
          >
            {text}
          </span>
          {/* Bottom line: Bold sans-serif mint/cyan with subtle glow */}
          {subText && (
            <span
              style={{
                fontFamily: theme.fonts.inter,
                fontWeight: 900,
                fontSize: fontSize || 62,
                color: "#2DD4BF",
                letterSpacing: "-0.5px",
                filter:
                  "drop-shadow(0 0 20px rgba(45, 212, 191, 0.7)) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.95))",
              }}
            >
              {subText}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (mode === "single-mint") {
    return (
      <div style={positionStyle}>
        <div
          style={{
            fontFamily: theme.fonts.inter,
            fontWeight: 900,
            fontSize: fontSize || 54,
            color: "#2DD4BF",
            filter:
              "drop-shadow(0 0 20px rgba(45, 212, 191, 0.7)) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.95))",
            textAlign: "center",
          }}
        >
          {text}
        </div>
      </div>
    );
  }

  return (
    <div style={positionStyle}>
      <div
        style={{
          fontFamily: theme.fonts.inter,
          fontWeight: 800,
          fontSize: fontSize || 48,
          color: "#FFFFFF",
          filter: "drop-shadow(0 3px 10px rgba(0, 0, 0, 0.8))",
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
};

