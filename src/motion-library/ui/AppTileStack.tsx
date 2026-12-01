import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SPRING_PRESETS } from '../core/tokens';
import { FaIcon } from '../../shared/FaIcon';

export interface AppTileItem {
  id?: string;
  name: string;
  icon: string;
  color: string;
  status?: string;
}

export interface AppTileStackProps {
  delay?: number;
  apps?: AppTileItem[];
  layout?: 'row' | 'grid';
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * AppTileStack: App integration icons & tiles (Google, Zalo, Notion, Slack, CRM)
 * with animated pop entrance and status indicators.
 */
export const AppTileStack: React.FC<AppTileStackProps> = ({
  delay = 0,
  apps,
  layout = 'row',
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const defaultApps: AppTileItem[] = [
    { id: '1', name: 'Gmail', icon: 'envelope', color: '#EA4335', status: 'Connected' },
    { id: '2', name: 'Zalo', icon: 'comments', color: '#0068FF', status: 'Active' },
    { id: '3', name: 'Notion', icon: 'book', color: '#000000', status: 'Synced' },
    { id: '4', name: 'Google Sheets', icon: 'table', color: '#34A853', status: 'Live' },
    { id: '5', name: 'Slack', icon: 'hashtag', color: '#4A154B', status: 'Ready' },
  ];

  const appList = apps || defaultApps;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: layout === 'grid' ? 'row' : 'row',
        flexWrap: layout === 'grid' ? 'wrap' : 'nowrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {appList.map((app, idx) => {
        const itemSpring = spring({
          frame: Math.max(0, frame - delay - idx * 6),
          fps,
          config: SPRING_PRESETS.pop,
        });

        return (
          <div
            key={app.id || idx}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              padding: '16px 20px',
              border: '2px solid rgba(29, 28, 26, 0.1)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              minWidth: 100,
              transform: `scale(${itemSpring}) translateY(${interpolate(itemSpring, [0, 1], [30, 0])}px)`,
              opacity: itemSpring,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: `${app.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaIcon icon={app.icon} size={22} color={app.color} />
            </div>

            <div style={{ fontFamily: FONTS.inter, fontSize: 13, fontWeight: 800, color: COLORS.inkPrimary }}>
              {app.name}
            </div>

            {app.status && (
              <div
                style={{
                  fontSize: 10,
                  fontFamily: FONTS.mono,
                  fontWeight: 700,
                  color: COLORS.green,
                  backgroundColor: '#ECFDF5',
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                {app.status}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
