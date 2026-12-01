import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface AiCodingIconsProps {
  delay?: number;
}

export const AiCodingIcons: React.FC<AiCodingIconsProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Claude ở giữa XUẤT HIỆN ĐẦU TIÊN
  const claudeSpring = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 13, mass: 0.7, stiffness: 160 },
  });

  // 2. Gemini bên trái xuất hiện thứ 2
  const geminiSpring = spring({
    frame: Math.max(0, frame - delay - 10),
    fps,
    config: { damping: 13, mass: 0.7, stiffness: 160 },
  });

  // 3. ChatGPT bên phải xuất hiện thứ 3
  const chatGptSpring = spring({
    frame: Math.max(0, frame - delay - 20),
    fps,
    config: { damping: 13, mass: 0.7, stiffness: 160 },
  });

  // 4. Tiêu đề "AI CODING" xuất hiện sau cùng
  const textSpring = spring({
    frame: Math.max(0, frame - delay - 26),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 200 },
  });

  const cardBaseStyle: React.CSSProperties = {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 12px 28px rgba(0, 0, 0, 0.07), 0 2px 8px rgba(0, 0, 0, 0.03)",
    border: "1.5px solid rgba(0, 0, 0, 0.05)",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        fontFamily: theme.fonts.inter,
      }}
    >
      {/* 3 Thẻ Card Trắng riêng biệt cho 3 Icon */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          marginBottom: 34,
        }}
      >
        {/* Card 1 (Trái): Gemini - Xuất hiện thứ hai */}
        <div
          style={{
            ...cardBaseStyle,
            width: 236,
            height: 246,
            transform: `scale(${interpolate(geminiSpring, [0, 1], [0.75, 1])}) translateY(${interpolate(geminiSpring, [0, 1], [30, 0])}px)`,
            opacity: geminiSpring,
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              filter: "drop-shadow(0 10px 18px rgba(66, 133, 244, 0.16))",
            }}
          >
            <Img
              src={staticFile("icon/gemini.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Card 2 (Chính giữa - Hero): Claude Code - Xuất hiện ĐẦU TIÊN & To nổi bật */}
        <div
          style={{
            ...cardBaseStyle,
            width: 270,
            height: 280,
            border: "2px solid rgba(226, 101, 67, 0.22)",
            boxShadow:
              "0 16px 36px rgba(226, 101, 67, 0.1), 0 3px 10px rgba(0, 0, 0, 0.04)",
            transform: `scale(${interpolate(claudeSpring, [0, 1], [0.7, 1])}) translateY(${interpolate(claudeSpring, [0, 1], [35, 0])}px)`,
            opacity: claudeSpring,
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 170,
              height: 170,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              filter: "drop-shadow(0 12px 22px rgba(226, 101, 67, 0.22))",
            }}
          >
            <Img
              src={staticFile("icon/claude-code.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Card 3 (Phải): ChatGPT / OpenAI - Xuất hiện thứ ba */}
        <div
          style={{
            ...cardBaseStyle,
            width: 236,
            height: 246,
            transform: `scale(${interpolate(chatGptSpring, [0, 1], [0.75, 1])}) translateY(${interpolate(chatGptSpring, [0, 1], [30, 0])}px)`,
            opacity: chatGptSpring,
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              filter: "drop-shadow(0 10px 18px rgba(0, 0, 0, 0.1))",
            }}
          >
            <Img
              src={staticFile("icon/chatgpt.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>
      </div>

      {/* Tiêu đề "AI CODING" phía dưới 3 card */}
      <div
        style={{
          transform: `scale(${interpolate(textSpring, [0, 1], [0.85, 1])})`,
          opacity: textSpring,
          fontFamily: theme.fonts.frauncesNormal,
          fontSize: 48,
          fontWeight: 800,
          color: "#1E293B",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        AI CODING
      </div>
    </div>
  );
};

