export const TALKING_HEAD_THEME = {
  // Screen dimensions: 9:16 vertical video
  width: 1080,
  height: 1920,
  fps: 30,

  // Lower Chest Safe Graphic Area (below speaker chin, on chest/torso zone)
  // Perfectly framing without occluding the speaker's face
  layout: {
    graphicZoneTop: 1080,
    graphicZoneBottom: 1560,
    cardWidth: 880,
    borderRadius: 28,
    pillRadius: 9999,
  },

  // Color Palette inspired by Sample Video 2 (sophisticated frosted glass & muted tones)
  colors: {
    cardBgDark: 'rgba(32, 44, 38, 0.78)',       // Translucent olive/forest frosted glass
    cardBgLight: 'rgba(255, 255, 255, 0.88)',   // Translucent crisp frosted glass
    cardBorderDark: 'rgba(255, 255, 255, 0.16)',
    cardBorderLight: 'rgba(255, 255, 255, 0.65)',
    tagBgDark: 'rgba(54, 72, 60, 0.85)',
    tagBgLight: '#F5F5F0',
    tagBadgeCheck: '#7EA27A',                  // Muted sage green checkmark
    tagBadgeGold: '#E6B800',                   // Soft gold star badge
    textPrimaryLight: '#FFFFFF',
    textSecondaryLight: '#D1DBD2',
    textPrimaryDark: '#1E2420',
    textSecondaryDark: '#4A5550',
    accentPastelPurple: '#EDE7F6',
    accentPastelGreen: '#E8F5E9',
  },

  // Elegant Typography
  fonts: {
    serif: 'Playfair Display, "Times New Roman", Georgia, serif',
    sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  shadows: {
    frostedCard: '0 20px 50px rgba(0, 0, 0, 0.28), 0 6px 16px rgba(0, 0, 0, 0.12)',
    subtleFloat: '0 12px 32px rgba(0, 0, 0, 0.16)',
    pillTag: '0 4px 14px rgba(0, 0, 0, 0.14)',
  },
};
