import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";
import { CompetitorScrapeDemo } from "./CompetitorScrapeDemo";

export interface LinkedInAndAdsCardProps {
  delay?: number;
}

export const LinkedInAndAdsCard: React.FC<LinkedInAndAdsCardProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);

  // Switch between LinkedIn view and Competitor Scrape view at frame 48
  const isCompetitorMode = localFrame >= 48;

  // Spring entrance for whole scene
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: theme.springs.smooth,
  });

  // LinkedIn Leads Counter: counts from 22 to 247
  const leadsCount = Math.round(
    interpolate(localFrame, [6, 42], [22, 247], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const cardScale = interpolate(enterSpring, [0, 1], [0.94, 1]);
  const cardOpacity = interpolate(enterSpring, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

// 4 rows timing
  const rowStarts = [6, 14, 22, 30];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        fontFamily: theme.fonts.inter,
      }}
    >
      {!isCompetitorMode ? (
        /* ================== LINKEDIN CARD (TO BẢN 880px, ĐẦY ĐỦ KHÔNG BỊ CẮT) ================== */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Spider Brand Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div style={{ width: 44, height: 40 }}>
              <Img
                src={staticFile("icon/scrapegraph.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "-0.5px",
              }}
            >
              ScrapeGraphAI
            </span>
          </div>

          {/* Main LinkedIn UI Card (Rộng 880px) */}
          <div
            style={{
              width: 880,
              backgroundColor: "#FFFFFF",
              borderRadius: 22,
              border: "1.5px solid #E2E8F0",
              boxShadow:
                "0 16px 40px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04)",
              overflow: "hidden",
              marginBottom: 20,
            }}
          >
            {/* Blue LinkedIn Header Banner */}
            <div
              style={{
                height: 56,
                backgroundColor: "#0A66C2",
                padding: "0 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: 22,
                    fontWeight: 900,
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  in
                </span>
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: "-0.3px",
                  }}
                >
                  LinkedIn
                </span>
              </div>

              {/* Search Pill on Right */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  backgroundColor: "rgba(255, 255, 255, 0.22)",
                  borderRadius: 14,
                  padding: "5px 16px",
                  width: 220,
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="#FFFFFF" strokeWidth="2.5" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#FFFFFF" strokeWidth="2.5" />
                </svg>
                <div
                  style={{
                    width: 120,
                    height: 10,
                    backgroundColor: "rgba(255, 255, 255, 0.4)",
                    borderRadius: 5,
                  }}
                />
              </div>
            </div>

            {/* 4 Lead Rows with Left-to-Right progression */}
            <div style={{ padding: "18px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
              {[0, 1, 2, 3].map((idx) => {
                const rStart = rowStarts[idx];
                const rRel = localFrame - rStart;
                if (rRel < 0) {
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 52,
                        visibility: "hidden",
                      }}
                    />
                  );
                }

                // 1. Avatar (left) - pops in first at rRel >= 0
                const avatarSpring = spring({
                  frame: rRel,
                  fps,
                  config: { damping: 13, mass: 0.5, stiffness: 220 },
                });

                // 2. Text bars - wipes from left to right at rRel >= 3
                const textProgress = interpolate(rRel - 3, [0, 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

                // 3. Connect button - pops in at rRel >= 7
                const isBtnVisible = rRel >= 7;
                const btnSpring = spring({
                  frame: Math.max(0, rRel - 7),
                  fps,
                  config: { damping: 12, mass: 0.5, stiffness: 220 },
                });

                // 4. Checkmark circle - pops in at rRel >= 11
                const isCheckVisible = rRel >= 11;
                const checkSpring = spring({
                  frame: Math.max(0, rRel - 11),
                  fps,
                  config: { damping: 12, mass: 0.5, stiffness: 240 },
                });

                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      height: 52,
                      borderBottom: idx < 3 ? "1px solid #F1F5F9" : "none",
                      paddingBottom: 8,
                    }}
                  >
                    {/* Left: Avatar + Skeleton Text */}
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      {/* Avatar Icon */}
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          backgroundColor: "#EBF3FB",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: `scale(${interpolate(avatarSpring, [0, 1], [0.5, 1])})`,
                          opacity: avatarSpring,
                        }}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#0A66C2">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      {/* Text Bars (reveals left to right) */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 6,
                          clipPath: `inset(0 ${(1 - textProgress) * 100}% 0 0)`,
                        }}
                      >
                        <div
                          style={{
                            width: 320 + (idx % 2) * 40,
                            height: 13,
                            backgroundColor: "#CBD5E1",
                            borderRadius: 6,
                          }}
                        />
                        <div
                          style={{
                            width: 200,
                            height: 9,
                            backgroundColor: "#E2E8F0",
                            borderRadius: 4,
                          }}
                        />
                      </div>
                    </div>

                    {/* Right: Connect button + Checkmark */}
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      {/* Connect Pill Button */}
                      <div
                        style={{
                          border: "1.5px solid #0A66C2",
                          borderRadius: 16,
                          padding: "5px 18px",
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#0A66C2",
                          transform: isBtnVisible
                            ? `scale(${interpolate(btnSpring, [0, 1], [0.7, 1])})`
                            : "scale(0)",
                          opacity: isBtnVisible ? btnSpring : 0,
                        }}
                      >
                        Connect
                      </div>

                      {/* Checkmark Circle */}
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          backgroundColor: "#0A66C2",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: isCheckVisible
                            ? `scale(${interpolate(checkSpring, [0, 1], [0.4, 1])})`
                            : "scale(0)",
                          opacity: isCheckVisible ? checkSpring : 0,
                          boxShadow: "0 2px 8px rgba(10, 102, 194, 0.35)",
                        }}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 13l4 4L19 7"
                            stroke="#FFFFFF"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status Pill & Live Counter */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}
          >
            {/* Black Pill with Cyan Monospace Text */}
            <div
              style={{
                backgroundColor: "#0F172A",
                color: "#38BDF8",
                fontFamily: "Consolas, Menlo, Monaco, monospace",
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: "1.5px",
                padding: "8px 26px",
                borderRadius: 10,
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.15)",
              }}
            >
              SCRAPING LINKEDIN LEADS
            </div>

            {/* Counter + Leads Found */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#0F172A",
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "-0.5px",
                }}
              >
                {leadsCount}
              </span>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#64748B",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                LEADS FOUND
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* ================== COMPETITOR SCRAPE DEMO ================== */
        <CompetitorScrapeDemo delay={48} />
      )}

      
    </div>
  );
};

