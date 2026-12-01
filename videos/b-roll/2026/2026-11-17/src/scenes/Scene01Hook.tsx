import React from 'react';
import { MinimalGlassPill } from './common';

export const Scene01Hook: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 200,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 50,
      }}
    >
      <MinimalGlassPill
        icon="lightbulb"
        iconColor="#FBBF24"
        label="5 LỜI KHUYÊN • TUỔI 18"
        delay={4}
      />
    </div>
  );
};
