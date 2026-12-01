import React from 'react';
import { MinimalGlassPill, FaIcon } from './common';

export const Scene02CodeWithAI: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 190,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        zIndex: 50,
      }}
    >
      <MinimalGlassPill
        icon="bolt"
        iconColor="#60A5FA"
        label="01 • CODE CÙNG AI"
        delay={2}
      />

      {/* Visual illustration: Floating AI Tool Badges */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 999,
            background: 'rgba(217, 119, 87, 0.22)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(217, 119, 87, 0.45)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            color: '#FFFFFF',
            fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
            fontSize: 20,
            fontWeight: 800,
          }}
        >
          <FaIcon icon="terminal" size={18} color="#FB923C" />
          Claude Code
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 999,
            background: 'rgba(59, 130, 246, 0.22)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(59, 130, 246, 0.45)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            color: '#FFFFFF',
            fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
            fontSize: 20,
            fontWeight: 800,
          }}
        >
          <FaIcon icon="code" size={18} color="#60A5FA" />
          Codex
        </div>
      </div>
    </div>
  );
};
