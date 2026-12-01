import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../../../../../../src/visual-systems/tech-explainer/theme";

export interface CompetitorScrapeDemoProps {
  delay?: number;
}

export const CompetitorScrapeDemo: React.FC<CompetitorScrapeDemoProps> = ({
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = Math.max(0, frame - delay);

  // 1. Typewriter effect for "https://competitor.com"
  const fullUrl = "https://competitor.com";
  const charsTyped = Math.min(
    fullUrl.length,
    Math.floor(
      interpolate(relFrame, [2, 22], [0, fullUrl.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );
  const displayedUrl = fullUrl.slice(0, charsTyped);
  const isTypingDone = charsTyped === fullUrl.length;

  // 2. Data rows configuration
  const rows = [
    { label: "MONTHLY TRAFFIC", finalValue: "184.2K", targetNum: 184.2, suffix: "K", startFrame: 16 },
    { label: "AD SPEND / MO", finalValue: "$8.4K", targetNum: 8.4, prefix: "$", suffix: "K", startFrame: 23 },
    { label: "KEYWORDS RANKED", finalValue: "342", targetNum: 342, startFrame: 30 },
    { label: "TECH STACK TOOLS", finalValue: "12", targetNum: 12, startFrame: 37 },
    { label: "SOCIAL FOLLOWERS", finalValue: "56.2K", targetNum: 56.2, suffix: "K", startFrame: 44 },
  ];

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
      {/* Spider Logo + ScrapeGraphAI Header (To, rõ, sắc nét) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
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

      {/* Top Input Card (To bản 880px) */}
      <div
        style={{
          width: 880,
          backgroundColor: "#FFFFFF",
          borderRadius: 22,
          border: "1.5px solid #E2E8F0",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.06)",
          padding: "18px 26px",
          marginBottom: 16,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {/* URL Typewriter Field */}
        <div
          style={{
            fontFamily: "Consolas, Menlo, Monaco, monospace",
            fontSize: 24,
            fontWeight: 600,
            color: "#0F172A",
            display: "flex",
            alignItems: "center",
            minHeight: 30,
          }}
        >
          <span>{displayedUrl}</span>
          {!isTypingDone && (
            <span
              style={{
                display: "inline-block",
                width: 3,
                height: 24,
                backgroundColor: "#38BDF8",
                marginLeft: 2,
                opacity: Math.floor(relFrame / 5) % 2 === 0 ? 1 : 0,
              }}
            />
          )}
        </div>

        {/* Action Bar: Tabs & Scraping Button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 8,
            borderTop: "1px solid #F1F5F9",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                fontSize: 14,
                fontWeight: 800,
                padding: "6px 16px",
                borderRadius: 8,
              }}
            >
              Scrape
            </div>
            {["Extract", "Search", "Crawl"].map((tab) => (
              <span
                key={tab}
                style={{
                  color: "#94A3B8",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {tab}
              </span>
            ))}
          </div>

          {/* Button: SCRAPING... */}
          <div
            style={{
              backgroundColor: isTypingDone ? "#6366F1" : "#A5B4FC",
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: "1px",
              padding: "8px 20px",
              borderRadius: 8,
              boxShadow: isTypingDone
                ? "0 4px 14px rgba(99, 102, 241, 0.4)"
                : "none",
            }}
          >
            SCRAPING...
          </div>
        </div>
      </div>

      {/* Bottom Results Card (To bản 880px, trọn vẹn không bị cắt) */}
      <div
        style={{
          width: 880,
          backgroundColor: "#FFFFFF",
          borderRadius: 22,
          border: "1.5px solid #E2E8F0",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.06)",
          padding: "20px 28px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Results Header */}
        <div
          style={{
            fontFamily: "Consolas, Menlo, Monaco, monospace",
            fontSize: 14,
            fontWeight: 800,
            color: "#64748B",
            letterSpacing: "1px",
            marginBottom: 14,
          }}
        >
          RESULTS FOR <span style={{ color: "#0F172A" }}>COMPETITOR.COM</span>
        </div>

        {/* 5 Rows Staggered */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {rows.map((row, idx) => {
            const isRowVisible = relFrame >= row.startFrame;
            if (!isRowVisible) return null;

            // Row entrance spring
            const rowSpring = spring({
              frame: relFrame - row.startFrame,
              fps,
              config: { damping: 14, mass: 0.6, stiffness: 180 },
            });

            // Number counting progress (lasts 10 frames)
            const countProgress = interpolate(
              relFrame - row.startFrame,
              [0, 10],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            // Compute current animated value
            let valStr = "";
            if (row.suffix === "K") {
              const currentVal = (row.targetNum * countProgress).toFixed(1);
              valStr = `${row.prefix || ""}${currentVal}K`;
            } else {
              const currentVal = Math.round(row.targetNum * countProgress);
              valStr = `${row.prefix || ""}${currentVal}`;
            }

            // Checkbox activates 8 frames AFTER count finishes
            const isChecked = relFrame >= row.startFrame + 11;
            const checkSpring = spring({
              frame: Math.max(0, relFrame - (row.startFrame + 11)),
              fps,
              config: { damping: 12, mass: 0.5, stiffness: 220 },
            });

            return (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "9px 0",
                  borderBottom: idx < rows.length - 1 ? "1px solid #F8FAFC" : "none",
                  transform: `translateY(${interpolate(rowSpring, [0, 1], [10, 0])}px)`,
                  opacity: rowSpring,
                }}
              >
                {/* Left Label */}
                <span
                  style={{
                    fontFamily: "Consolas, Menlo, Monaco, monospace",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#64748B",
                    letterSpacing: "0.8px",
                  }}
                >
                  {row.label}
                </span>

                {/* Right: Value + Checkbox */}
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span
                    style={{
                      fontFamily: "Consolas, Menlo, Monaco, monospace",
                      fontSize: 24,
                      fontWeight: 900,
                      color: "#0F172A",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {isChecked ? row.finalValue : valStr}
                  </span>

                  {/* Checkbox Icon */}
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      backgroundColor: isChecked ? "#6366F1" : "#F1F5F9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: isChecked
                        ? `scale(${interpolate(checkSpring, [0, 1], [0.6, 1])})`
                        : "scale(1)",
                      boxShadow: isChecked
                        ? "0 2px 8px rgba(99, 102, 241, 0.4)"
                        : "none",
                    }}
                  >
                    {isChecked && (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="#FFFFFF"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

