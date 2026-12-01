import React from 'react';
import { MinimalGlassPill, FaIcon } from './common';

export const Scene04SystemInfrastructure: React.FC = () => {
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
        icon="gear"
        iconColor="#F59E0B"
        label="03 • HẠ TẦNG HỆ THỐNG"
        delay={2}
      />

      {/* Visual illustration: 4 Stack Pillars Dock */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          padding: '10px 16px',
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 16px 36px rgba(0,0,0,0.35)',
        }}
      >
        {[
          { icon: 'globe', label: 'AWS', color: '#F59E0B' },
          { icon: 'ship', label: 'Docker', color: '#38BDF8' },
          { icon: 'chart-line', label: 'Database', color: '#34D399' },
          { icon: 'gear', label: 'System Design', color: '#A78BFA' },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#F8FAFC',
              fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
              fontSize: 17,
              fontWeight: 700,
            }}
          >
            <FaIcon icon={item.icon} size={16} color={item.color} />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};
