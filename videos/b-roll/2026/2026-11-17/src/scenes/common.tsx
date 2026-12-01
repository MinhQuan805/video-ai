import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../../../../../src/shared/FaIcon';

export { FaIcon };

/**
 * Minimalist Apple-grade Frosted Glass Pill
 */
export const MinimalGlassPill: React.FC<{
  icon?: string;
  iconColor?: string;
  label: string;
  sublabel?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ icon, iconColor = '#60A5FA', label, sublabel, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.8 },
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 26px',
        borderRadius: 999,
        background: 'rgba(15, 23, 42, 0.55)',
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255, 255, 255, 0.22)',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
        transform: `translateY(${(1 - entrance) * 20}px) scale(${0.92 + 0.08 * entrance})`,
        opacity: interpolate(entrance, [0, 1], [0, 1]),
        pointerEvents: 'none',
        ...style,
      }}
    >
      {icon && (
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FaIcon icon={icon} size={18} color={iconColor} />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          {label}
        </span>
        {sublabel && (
          <span
            style={{
              fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
              fontSize: 16,
              fontWeight: 600,
              color: '#94A3B8',
              marginTop: 2,
            }}
          >
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};
