import React from 'react';
import { FONTS } from '../../../../../../src/paper-engine/tokens';
import FaIcon from '../../../../../../src/shared/FaIcon';

interface SalesHookBannerProps {
  style?: React.CSSProperties;
}

const MoneyStack: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
    <FaIcon icon="money-bill" size={34} color="#16A34A" />
    <FaIcon icon="money-bill" size={34} color="#16A34A" />
  </div>
);

export const SalesHookBanner: React.FC<SalesHookBannerProps> = ({ style }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      ...style,
    }}
  >
    <div
      style={{
        fontFamily: FONTS.inter,
        fontSize: 64,
        fontWeight: 800,
        color: '#111827',
        letterSpacing: '-1.5px',
        lineHeight: 1.05,
        marginBottom: 16,
      }}
    >
      Claude Code Giờ Là
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      <MoneyStack />

      <div
        style={{
          backgroundColor: '#0284FF',
          padding: '12px 38px',
          borderRadius: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.frauncesItalic,
            fontStyle: 'italic',
            fontSize: 60,
            fontWeight: 600,
            color: '#FFFFFF',
            letterSpacing: '-0.5px',
            lineHeight: 1.05,
            display: 'block',
          }}
        >
          Chuyên Gia Sales
        </span>
      </div>

      <MoneyStack />
    </div>
  </div>
);

