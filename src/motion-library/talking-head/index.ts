// Basic components (backward compatibility)
export * from './basic';

// Core types, math & runtime
export * from './lib/core';
export * from './lib/fonts';
export * from './lib/layout';
export * from './lib/assets';
export * from './lib/three';

// Remotion Effects & Catalog
export * from './effects';
export { CardRing } from './effects/CardRing';
export { GlassBehind, GlassFront } from './effects/GlassWidgets';
export { MODEL_PROP } from './effects/Prop3D';
export { KALLAWAY } from './effects/kallaway';
export * from './effects/reels';
export * from './effects/guide';

// Stage & Orchestrator
export { Stage } from './Stage';
export { Film } from './Film';

// Intro & Outro
export { ChatRender } from './intro/ChatRender';
export { Outro } from './intro/Outro';

// Showcase of all 51 Talking Head visual effects with sample-5s
export * from './Showcase51';
