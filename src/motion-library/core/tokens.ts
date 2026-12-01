import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Google Fonts optimized for Remotion
export const FONTS = {
  frauncesNormal: loadFraunces("normal", {
    weights: ["600", "700", "800"],
    subsets: ["vietnamese", "latin"],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
  frauncesItalic: loadFraunces("italic", {
    weights: ["600", "700", "800"],
    subsets: ["vietnamese", "latin"],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
  inter: loadInter("normal", {
    weights: ["400", "500", "600", "700", "800"],
    subsets: ["vietnamese", "latin"],
    ignoreTooManyRequestsWarning: true,
  }).fontFamily,
  mono: "'SF Mono', 'JetBrains Mono', 'Menlo', 'Consolas', monospace",
  title: "Fraunces, serif",
  body: "Inter, sans-serif",
};

export const COLORS = {
  // Paper & Canvas Warmth
  bg: "#F4EFE6",
  bgPaper: "#F7F5EE",
  bgPaperSecondary: "#F3EFE6",
  bgPaperDark: "#18181A",

  // Natural Ink
  ink: "#1A1816",
  inkPrimary: "#1D1C1A",
  inkSecondary: "#68645E",
  inkMuted: "#969188",
  inkFaint: "rgba(29, 28, 26, 0.35)",
  subtle: "rgba(26, 24, 22, 0.45)",

  // Signature Terracotta Accent
  accent: "#C6532A",
  accentLight: "rgba(198, 83, 42, 0.12)",
  terracotta: "#C85228",
  terracottaBright: "#D9532F",
  terracottaDark: "#A83E1B",
  terracottaLight: "#FBF1ED",
  terracottaGlow: "rgba(200, 82, 40, 0.28)",

  // Cards & Surfaces
  card: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardBgMuted: "#FDFCFA",
  cardMuted: "#ECE5D8",
  cardBorder: "rgba(29, 28, 26, 0.08)",
  cardBorderActive: "#C85228",
  divider: "rgba(29, 28, 26, 0.08)",
  border: "rgba(26, 24, 22, 0.12)",
  line: "rgba(26, 24, 22, 0.12)",
  shadow: "rgba(26, 24, 22, 0.15)",
  glow: "rgba(198, 83, 42, 0.22)",

  // Status & Highlights
  gold: "#D97706",
  blue: "#2563EB",
  blueSky: "#38BDF8",
  blueFolder: "#4392F8",
  green: "#16A34A",
  red: "#DC2626",

  // Tech & App Brands
  brandClaude: "#D97757",
  brandChatGPT: "#10A37F",
  brandGemini: "#2563EB",
  brandGoogle: "#4285F4",
  brandGmail: "#EA4335",
  brandCalendar: "#4285F4",
  brandDrive: "#34A853",
  brandNotion: "#000000",
  brandQwen: "#6366F1",
  brandZalo: "#0068FF",
  brandSlack: "#4A154B",
};

export const SHADOWS = {
  card: "0 10px 30px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.03)",
  cardHover: "0 20px 40px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)",
  sticker: "0 6px 16px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.04)",
  heavy: "0 30px 60px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)",
  folder: "0 20px 48px rgba(37, 99, 235, 0.18), 0 4px 12px rgba(0, 0, 0, 0.08)",
};

export const SPRING_PRESETS = {
  snappy: { damping: 14, mass: 0.85, stiffness: 140 },
  pop: { damping: 11, mass: 0.6, stiffness: 180 },
  heavy: { damping: 16, mass: 1.5, stiffness: 220 },
  recoil: { damping: 8, mass: 0.4, stiffness: 240 },
  gentle: { damping: 18, mass: 1.1, stiffness: 95 },
  stately: { damping: 15, mass: 1.2, stiffness: 90 },
  bouncy: { damping: 7, mass: 0.5, stiffness: 200 },
  smooth: { damping: 20, mass: 1.0, stiffness: 120 },
};

export const SPRINGS = SPRING_PRESETS;
