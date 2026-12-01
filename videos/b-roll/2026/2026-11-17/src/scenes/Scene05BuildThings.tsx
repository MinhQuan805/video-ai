import React from 'react';
import { MinimalGlassPill, FaIcon } from './common';

export const Scene05BuildThings: React.FC = () => {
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
        icon="fire"
        iconColor="#EF4444"
        label="04 • TỰ TAY XÂY DỰNG"
        delay={2}
      />

      {/* Visual illustration: 0 -> 1 Creation Flow */}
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
        <span style={{ color: '#F87171' }}>Vấn đề thực tế</span>
        <FaIcon icon="arrow-right" size={14} color="#64748B" />
        <span style={{ color: '#FBBF24' }}>Tự code giải pháp</span>
        <FaIcon icon="arrow-right" size={14} color="#64748B" />
        <span style={{ color: '#4ADE80', fontWeight: 800 }}>Sản phẩm thật</span>
      </div>
    </div>
  );
};
