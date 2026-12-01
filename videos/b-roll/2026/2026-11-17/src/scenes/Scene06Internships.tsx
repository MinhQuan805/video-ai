import React from 'react';
import { MinimalGlassPill, FaIcon } from './common';

export const Scene06Internships: React.FC = () => {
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
        icon="star"
        iconColor="#A855F7"
        label="05 • SĂN KỲ THỰC TẬP"
        delay={2}
      />

      {/* Visual illustration: 4 Outreach Channels */}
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
          { icon: 'fire', label: 'Hackathon', color: '#EF4444' },
          { icon: 'building', label: 'Job Fair', color: '#38BDF8' },
          { icon: 'globe', label: 'Network', color: '#34D399' },
          { icon: 'user', label: 'Founder DM', color: '#C084FC' },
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
