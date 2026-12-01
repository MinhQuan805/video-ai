import { FONTS } from "../../paper-engine/tokens";

export const theme = {
  colors: {
    // Nền tổng thể
    darkBg: "#0B0F17",
    darkCard: "#161D2A",
    darkCardBorder: "rgba(255, 255, 255, 0.08)",
    darkText: "#FFFFFF",
    darkMuted: "#94A3B8",

    // Nền sáng tối giản (khi dùng light mode - giống hệt Nick)
    lightBg: "#F9F9F7",
    lightCard: "#FFFFFF",
    lightCardBorder: "rgba(0, 0, 0, 0.06)",
    lightText: "#0F172A",
    lightMuted: "#64748B",

    // Điểm nhấn công nghệ (Accent & Glow)
    accentBlue: "#38BDF8",      // Sky blue
    accentMint: "#2DD4BF",      // Mint / Cyan glow
    accentIndigo: "#6366F1",    // Indigo
    accentPurple: "#8B5CF6",    // Purple
    accentEmerald: "#10B981",   // Green (success/growth)
    accentAmber: "#F59E0B",     // Amber (warning/highlight)

    // Window controls
    dotRed: "#FF5F56",
    dotYellow: "#FFBD2E",
    dotGreen: "#27C93F",
  },
  fonts: {
    // Kế thừa 100% hệ font chuẩn từ video 3-11 (Paper Engine Tokens)
    inter: FONTS.inter,
    frauncesNormal: FONTS.frauncesNormal,
    frauncesItalic: FONTS.frauncesItalic,
    serifItalic: FONTS.frauncesNormal, // Tiêu đề và caption chữ to dùng Fraunces Normal không nghiêng gắt
    caption: FONTS.inter,             // Kinetic caption chuẩn Inter 900 như PaperCaptions của video 3-11
  },
  layout: {
    width: 1080,
    height: 1920,
    topStageHeight: 960,       // Nửa trên dành cho UI Motion
    bottomStageHeight: 960,    // Nửa dưới dành cho Speaker/Facecam
    contentPadding: 80,
    borderRadiusCard: 28,
    borderRadiusMobile: 48,
    borderRadiusSpeaker: 44,
  },
  springs: {
    // Chuẩn mượt Apple-grade: nảy êm, dứt khoát, không giật đuôi
    smooth: { damping: 20, mass: 0.8, stiffness: 140 },
    snappy: { damping: 16, mass: 0.6, stiffness: 180 },
    gentle: { damping: 24, mass: 1.0, stiffness: 100 },
  },
} as const;

export type TechExplainerTheme = typeof theme;
