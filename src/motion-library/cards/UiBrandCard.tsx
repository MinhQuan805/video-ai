// ========================================================
// UI BRAND STUDIO CARD
// Generic reusable brand identity & app theme design card.
// ========================================================

import React from 'react';
import {
  BrandIdentityStudioCard,
  BrandIdentityStudioCardProps,
} from './BrandIdentityStudioCard';

export type UiBrandCardProps = BrandIdentityStudioCardProps;

/**
 * UiBrandCard:
 * Generic identity design card showing real-time mobile app retheming:
 * - Left: Mobile wireframe transitioning from monochrome to new brand theme color
 * - Right: Brand name typewriter, interactive 4-color palette swatches, squircle logo generation,
 *   and verified clean stamp badge.
 */
export const UiBrandCard: React.FC<UiBrandCardProps> = (props) => {
  return <BrandIdentityStudioCard {...props} />;
};
