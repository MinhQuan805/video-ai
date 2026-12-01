import React from 'react';
import { ReplicaBrandCard } from '../../../../../../src/motion-library/cards/ReplicaBrandCard';

export const Scene9BrandPackaging: React.FC = () => {
  return (
    <div
      style={{
        width: 860,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ReplicaBrandCard
        commandTitle="replica-brand"
        brandName="Slotted"
        accentColor="#FF6422"
        width={860}
        height={600}
        delay={0}
      />
    </div>
  );
};

