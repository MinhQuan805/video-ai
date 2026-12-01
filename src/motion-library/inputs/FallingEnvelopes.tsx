import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../core/tokens';

export interface EnvelopeItem {
  label?: string;
  sealColor?: string;
  rotation?: number;
}

export interface FallingEnvelopesProps {
  startFrame?: number;
  items?: EnvelopeItem[];
  containerWidth?: number;
  style?: React.CSSProperties;
}

const DEFAULT_ITEMS: EnvelopeItem[] = [
  { label: 'Nha Khoa Kim', sealColor: '#C6532A', rotation: -4 },
  { label: 'Nha Khoa Paris', sealColor: '#D97706', rotation: 2 },
  { label: 'Nha Khoa I-Dent', sealColor: '#2563EB', rotation: -3 },
  { label: 'Nha Khoa Đông Nam', sealColor: '#10B981', rotation: 4 },
];

/**
 * FallingEnvelopes: Tactile paper letter envelopes that drop down with spring physics
 * from a chat bar or mail slot when scraping / data extraction completes.
 */
export const FallingEnvelopes: React.FC<FallingEnvelopesProps> = ({
  startFrame = 65,
  items = DEFAULT_ITEMS,
  containerWidth = 720,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const envWidth = 162;
  const envHeight = 104;
  const spacing = (containerWidth - items.length * envWidth) / (items.length - 1);

  return (
    <div
      style={{
        position: 'relative',
        width: containerWidth,
        height: 120,
        overflow: 'visible',
        marginTop: 14,
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const dropDelay = idx * 5;
        const dropSpring = spring({
          frame: Math.max(0, frame - startFrame - dropDelay),
          fps,
          config: { mass: 0.6, damping: 11, stiffness: 170 },
        });

        const leftPos = idx * (envWidth + spacing);
        const yOffset = idx % 2 === 0 ? 6 : 14;
        const translateY = interpolate(dropSpring, [0, 1], [-70, yOffset]);
        const scale = interpolate(dropSpring, [0, 0.4, 1], [0.5, 1.05, 1]);
        const opacity = interpolate(dropSpring, [0, 0.2], [0, 1]);

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: 0,
              left: leftPos,
              width: envWidth,
              height: envHeight,
              borderRadius: 14,
              backgroundColor: '#FFFFFF',
              boxShadow:
                '0 12px 28px rgba(0,0,0,0.09), 0 2px 6px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.06)',
              transform: `translateY(${translateY}px) rotate(${item.rotation ?? 0}deg) scale(${scale})`,
              opacity,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '0 10px 10px 10px',
              boxSizing: 'border-box',
              zIndex: 10 + idx,
            }}
          >
            {/* Tactile Envelope Flap */}
            <svg
              width={envWidth}
              height={envHeight}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: 'none',
              }}
            >
              {/* Back Flap Creases */}
              <path
                d={`M 0 0 L ${envWidth / 2} ${envHeight * 0.58} L ${envWidth} 0`}
                fill="none"
                stroke="#E8E4DC"
                strokeWidth="2"
              />
              {/* Center Wax Seal Stamp */}
              <circle
                cx={envWidth / 2}
                cy={envHeight * 0.58}
                r={7.5}
                fill={item.sealColor ?? '#C6532A'}
              />
            </svg>

            {/* Label in bottom corner */}
            {item.label && (
              <span
                style={{
                  fontFamily: FONTS.inter,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#4B5563',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  textAlign: 'center',
                  zIndex: 2,
                }}
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
