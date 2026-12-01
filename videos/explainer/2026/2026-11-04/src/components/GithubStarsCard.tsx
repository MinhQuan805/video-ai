import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface GithubStarsCardProps {
  delay?: number;
}

export const GithubStarsCard: React.FC<GithubStarsCardProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for header
  const headerSpring = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.springs.smooth,
  });

  // Staggered springs for 3 cards
  const card1Spring = spring({
    frame: Math.max(0, frame - delay - 4),
    fps,
    config: { damping: 13, mass: 0.8, stiffness: 140 },
  });
  const card2Spring = spring({
    frame: Math.max(0, frame - delay - 10),
    fps,
    config: { damping: 13, mass: 0.8, stiffness: 140 },
  });
  const card3Spring = spring({
    frame: Math.max(0, frame - delay - 16),
    fps,
    config: { damping: 13, mass: 0.8, stiffness: 140 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        fontFamily: theme.fonts.inter,
        backgroundColor: "transparent",
        padding: "20px 40px",
      }}
    >
      {/* Header: Spider + Title + Repo badge */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 38,
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
        }}
      >
        {/* ScrapeGraph Spider Logo */}
        <div style={{ width: 88, height: 76, marginBottom: 12 }}>
          <Img
            src={staticFile("icon/scrapegraph.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

        {/* Brand Name */}
        <div
          style={{
            fontSize: 44,
            fontWeight: 900,
            color: "#0F172A",
            letterSpacing: "-0.5px",
            marginBottom: 6,
          }}
        >
          ScrapeGraphAI
        </div>

        {/* Repo Subtitle & Public Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "#94A3B8",
              letterSpacing: "0.2px",
            }}
          >
            ScrapeGraphAI/Scrapegraph-ai
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#64748B",
              backgroundColor: "#F8FAFC",
              border: "1px solid #E2E8F0",
              borderRadius: 12,
              padding: "2px 10px",
            }}
          >
            Public
          </span>
        </div>
      </div>

      {/* 3 Prominent Metric Cards Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          width: "100%",
          maxWidth: 960,
        }}
      >
        {/* ================= CARD 1: STARS (ORANGE) ================= */}
        <div
          style={{
            flex: 1,
            height: 290,
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            border: "2.5px solid #FDBA74",
            boxShadow:
              "0 16px 36px -10px rgba(245, 158, 11, 0.16), 0 0 0 1px rgba(245, 158, 11, 0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 16px",
            transform: `scale(${interpolate(card1Spring, [0, 1], [0.85, 1])})`,
            opacity: card1Spring,
          }}
        >
          {/* Circular Star Icon Badge */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              backgroundColor: "#FFFBEB",
              border: "1.5px solid #FDE68A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
              boxShadow: "0 4px 10px rgba(245, 158, 11, 0.1)",
            }}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="#F59E0B">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>

          {/* Number */}
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-1px",
              lineHeight: 1,
              marginBottom: 14,
            }}
          >
            30.1k
          </div>

          {/* Label */}
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: "#94A3B8",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            STARS
          </div>
        </div>

        {/* ================= CARD 2: FORKS (PURPLE) ================= */}
        <div
          style={{
            flex: 1,
            height: 290,
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            border: "2.5px solid #C4B5FD",
            boxShadow:
              "0 16px 36px -10px rgba(139, 92, 246, 0.16), 0 0 0 1px rgba(139, 92, 246, 0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 16px",
            transform: `scale(${interpolate(card2Spring, [0, 1], [0.85, 1])})`,
            opacity: card2Spring,
          }}
        >
          {/* Circular Fork Icon Badge */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              backgroundColor: "#F5F3FF",
              border: "1.5px solid #DDD6FE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
              boxShadow: "0 4px 10px rgba(139, 92, 246, 0.1)",
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="6" y1="3" x2="6" y2="15" />
              <circle cx="18" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M18 9a9 9 0 0 1-9 9" />
            </svg>
          </div>

          {/* Number */}
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-1px",
              lineHeight: 1,
              marginBottom: 14,
            }}
          >
            3.0k
          </div>

          {/* Label */}
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: "#94A3B8",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            FORKS
          </div>
        </div>

        {/* ================= CARD 3: WATCHING (GREEN) ================= */}
        <div
          style={{
            flex: 1,
            height: 290,
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            border: "2.5px solid #86EFAC",
            boxShadow:
              "0 16px 36px -10px rgba(16, 185, 129, 0.16), 0 0 0 1px rgba(16, 185, 129, 0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 16px",
            transform: `scale(${interpolate(card3Spring, [0, 1], [0.85, 1])})`,
            opacity: card3Spring,
          }}
        >
          {/* Circular Eye Icon Badge */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              backgroundColor: "#ECFDF5",
              border: "1.5px solid #A7F3D0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
              boxShadow: "0 4px 10px rgba(16, 185, 129, 0.1)",
            }}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>

          {/* Number */}
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-1px",
              lineHeight: 1,
              marginBottom: 14,
            }}
          >
            175
          </div>

          {/* Label */}
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: "#94A3B8",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            WATCHING
          </div>
        </div>
      </div>
    </div>
  );
};

