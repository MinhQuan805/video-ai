export const BROLL_THEME = {
  width: 1080,
  height: 1920,
  fps: 30,

  layout: {
    centerCardTop: 660,
    centerCardWidth: 860,
    centerCardMaxHeight: 800,
    centerCardRadius: 24,
    captionTop: 1480,
  },

  colors: {
    // Caption colors matching sample video 1
    captionWhite: '#FFFFFF',
    captionKeywordYellow: '#FFE135', // Vibrant punchy yellow for highlighted words
    captionShadow: '0 4px 18px rgba(0, 0, 0, 0.85), 0 2px 6px rgba(0, 0, 0, 0.95)',

    // Center card styling
    cardBgDark: '#121417',
    cardBgLight: '#FFFFFF',
    cardBorder: 'rgba(255, 255, 255, 0.14)',
    cardShadow: '0 28px 70px rgba(0, 0, 0, 0.55), 0 8px 24px rgba(0, 0, 0, 0.35)',

    // Cinematic vignette
    vignetteOverlay: 'radial-gradient(ellipse at center, rgba(0,0,0,0.08) 20%, rgba(0,0,0,0.55) 100%)',
  },

  fonts: {
    sansBold: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
};
