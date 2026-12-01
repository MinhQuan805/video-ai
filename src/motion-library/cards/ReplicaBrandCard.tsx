// ========================================================
// REPLICA BRAND CARD (Backward-compatibility wrapper)
// Re-exported from UiBrandCard / BrandIdentityStudioCard.
// ========================================================

import React from 'react';
import { UiBrandCard, UiBrandCardProps } from './UiBrandCard';

export type ReplicaBrandCardProps = UiBrandCardProps;

export const ReplicaBrandCard: React.FC<ReplicaBrandCardProps> = (props) => {
  return (
    <UiBrandCard
      commandTitle={props.commandTitle ?? 'replica-brand'}
      brandName={props.brandName ?? 'Slotted'}
      accentColor={props.accentColor ?? '#FF6422'}
      subBadgeText={props.subBadgeText ?? 'nothing of the original left'}
      {...props}
    />
  );
};
