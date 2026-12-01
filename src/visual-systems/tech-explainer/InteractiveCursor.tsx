import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

export interface InteractiveCursorProps {
  startX?: number;
  startY?: number;
  targetX: number;
  targetY: number;
  clickFrame?: number;
  enterFrame?: number;
  style?: React.CSSProperties;
}

export const InteractiveCursor: React.FC<InteractiveCursorProps> = ({
  startX = 540,
  startY = 800,
  targetX,
  targetY,
  clickFrame,
  enterFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Glide motion to target
  const moveProgress = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: theme.springs.smooth,
  });

  const currentX = interpolate(moveProgress, [0, 1], [startX, targetX]);
  const currentY = interpolate(moveProgress, [0, 1], [startY, targetY]);
  const opacity = interpolate(moveProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Click bounce reaction
  let clickScale = 1;
  let showRipple = false;
  let rippleScale = 0;
  let rippleOpacity = 0;

  if (clickFrame !== undefined && frame >= clickFrame) {
    const clickProgress = spring({
      frame: frame - clickFrame,
      fps,
      config: theme.springs.snappy,
    });
    // Dip down then return
    clickScale = interpolate(clickProgress, [0, 0.4, 1], [1, 0.82, 1]);

    // Ripple wave
    const rippleProgress = interpolate(frame - clickFrame, [0, 20], [0, 1], {
      extrapolateRight: "clamp",
    });
    showRipple = true;
    rippleScale = interpolate(rippleProgress, [0, 1], [0.8, 2.2]);
    rippleOpacity = interpolate(rippleProgress, [0, 0.2, 1], [0, 0.6, 0]);
  }

  return (
    <div
      style={{
        position: "absolute",
        left: currentX,
        top: currentY,
        opacity,
        transform: `translate(-4px, -4px) scale(${clickScale})`,
        transformOrigin: "top left",
        zIndex: 100,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Click ripple circle */}
      {showRipple && (
        <div
          style={{
            position: "absolute",
            left: -12,
            top: -12,
            width: 36,
            height: 36,
            borderRadius: "50%",
            backgroundColor: "rgba(56, 189, 248, 0.4)",
            border: "2px solid #38BDF8",
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}

      {/* Modern SVG Cursor Arrow */}
      <svg
        width="28"
        height="32"
        viewBox="0 0 24 28"
        fill="none"
        style={{
          filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4))",
        }}
      >
        <path
          d="M3 2L19.5 15.5H11.5L9.5 22.5L5.5 21.5L8 14.5L3 10V2Z"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
