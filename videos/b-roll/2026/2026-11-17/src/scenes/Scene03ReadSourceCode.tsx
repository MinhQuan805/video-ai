import React from 'react';
import { MinimalGlassPill, FaIcon } from './common';

export const Scene03ReadSourceCode: React.FC = () => {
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
        icon="circle-check"
        iconColor="#34D399"
        label="02 • ĐỌC HIỂU MÃ NGUỒN"
        delay={2}
      />

      {/* Visual illustration: System Architecture Flow */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 14,
          padding: '12px 24px',
          borderRadius: 20,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 16px 36px rgba(0,0,0,0.35)',
          color: '#E2E8F0',
          fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        <span style={{ color: '#94A3B8' }}>Giao diện</span>
        <FaIcon icon="arrow-right" size={14} color="#64748B" />
        <span style={{ color: '#38BDF8' }}>Luồng API</span>
        <FaIcon icon="arrow-right" size={14} color="#64748B" />
        <span style={{ color: '#34D399', fontWeight: 800 }}>Vận hành ngầm</span>
      </div>
    </div>
  );
};
