import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FaIcon } from '../../shared/FaIcon';

export interface GithubFolderItem {
  name: string;
  type?: 'folder' | 'file';
  timeAgo?: string;
  commitMsg?: string;
}

export interface GithubFolderTreeProps {
  branchName?: string;
  showBranchBar?: boolean;
  authorName?: string;
  authorSub?: string;
  avatarInitial?: string;
  avatarColor?: string;
  timeAgo?: string;
  items?: GithubFolderItem[];
  folders?: GithubFolderItem[]; // Backward compatibility alias for items
  delay?: number;
  stagger?: number; // frame delay between each row entrance
  width?: number;
  scale?: number;
  darkMode?: boolean;
  showAccentBar?: boolean;
  accentBarColor?: string;
  folderIconColor?: string;
  style?: React.CSSProperties;
}

/**
 * Clean, generic repository file items for reusable library use
 */
export const DEFAULT_GITHUB_ITEMS: GithubFolderItem[] = [
  { name: '.config', type: 'folder', timeAgo: '2 weeks ago' },
  { name: 'src', type: 'folder', timeAgo: '3 days ago' },
  { name: 'components', type: 'folder', timeAgo: 'yesterday' },
  { name: 'lib', type: 'folder', timeAgo: 'last week' },
  { name: 'api', type: 'folder', timeAgo: '2 days ago' },
  { name: 'docs', type: 'folder', timeAgo: 'last month' },
  { name: 'package.json', type: 'file', timeAgo: 'yesterday' },
  { name: 'README.md', type: 'file', timeAgo: 'last month' },
];

/**
 * Optional preset for Replica project
 */
export const DEFAULT_REPLICA_FOLDERS: GithubFolderItem[] = [
  { name: '.claude-plugin', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-architect', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-backend', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-brand', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-build', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-deploy', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-design', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-diff', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-entrepreneur', type: 'folder', timeAgo: 'last month' },
  { name: 'replica-launch', type: 'folder', timeAgo: 'last month' },
];

/**
 * GithubFolderTree (GithubRepositoryCard):
 * Universal, reusable GitHub repository file explorer card.
 * Faithful to GitHub's clean desktop / mobile UI with author bar,
 * avatar pill, file/folder rows, staggered entrance animation, and commit timestamps.
 */
export const GithubFolderTree: React.FC<GithubFolderTreeProps> = ({
  branchName = 'main',
  showBranchBar = false,
  authorName = 'developer',
  authorSub = 'and contributors',
  avatarInitial,
  avatarColor = '#f97316',
  timeAgo = 'last month',
  items,
  folders,
  delay = 0,
  stagger = 2.5,
  width = 860,
  scale = 1,
  darkMode = false,
  showAccentBar = true,
  accentBarColor = '#FF6422',
  folderIconColor,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Support both items and folders props
  const fileItems = items ?? folders ?? DEFAULT_GITHUB_ITEMS;
  const initial = avatarInitial ?? (authorName ? authorName[0].toUpperCase() : 'D');

  // Palette: Standard GitHub Light / Dark tokens
  const colors = darkMode
    ? {
        bg: '#0d1117',
        border: '#30363d',
        headerBg: '#161b22',
        rowHover: '#161b22',
        textPrimary: '#c9d1d9',
        textMuted: '#8b949e',
        folderIcon: '#58a6ff',
        fileIcon: '#8b949e',
        btnBg: '#21262d',
        btnBorder: '#363b42',
        codeGreen: '#238636',
        codeGreenText: '#ffffff',
        shadow: 'rgba(0, 0, 0, 0.45)',
      }
    : {
        bg: '#ffffff',
        border: '#d0d7de',
        headerBg: '#f6f8fa',
        rowHover: '#f6f8fa',
        textPrimary: '#1f2328',
        textMuted: '#656d76',
        folderIcon: '#54aeff',
        fileIcon: '#8c959f',
        btnBg: '#f6f8fa',
        btnBorder: '#d0d7de',
        codeGreen: '#1f883d',
        codeGreenText: '#ffffff',
        shadow: 'rgba(0, 0, 0, 0.08)',
      };

  // Entrance spring for card container
  const containerEntrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 20, mass: 0.8, stiffness: 140 },
  });

  const containerOpacity = interpolate(containerEntrance, [0, 1], [0, 1]);
  const containerScale = interpolate(containerEntrance, [0, 1], [0.95, 1]) * scale;

  return (
    <div
      style={{
        width,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif',
        opacity: containerOpacity,
        transform: `scale(${containerScale})`,
        transformOrigin: 'top center',
        ...style,
      }}
    >
      {/* 1. Optional Branch & Code Controls Bar */}
      {showBranchBar && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 16px',
              backgroundColor: colors.btnBg,
              border: `1px solid ${colors.btnBorder}`,
              borderRadius: 8,
              fontSize: 20,
              fontWeight: 600,
              color: colors.textPrimary,
            }}
          >
            <FaIcon icon="code-branch" size={16} color={colors.textMuted} />
            <span>{branchName}</span>
            <span style={{ fontSize: 14, color: colors.textMuted, marginLeft: 2 }}>▼</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 18px',
                backgroundColor: colors.codeGreen,
                borderRadius: 8,
                fontSize: 20,
                fontWeight: 600,
                color: colors.codeGreenText,
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
              }}
            >
              <span>Code</span>
              <span style={{ fontSize: 14, marginLeft: 2 }}>▼</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 42,
                height: 42,
                backgroundColor: colors.btnBg,
                border: `1px solid ${colors.btnBorder}`,
                borderRadius: 8,
                fontSize: 20,
                fontWeight: 700,
                color: colors.textMuted,
              }}
            >
              •••
            </div>
          </div>
        </div>
      )}

      {/* 2. Main GitHub File & Folder Table Card */}
      <div
        style={{
          width: '100%',
          backgroundColor: colors.bg,
          border: `1px solid ${colors.border}`,
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: `0 12px 36px ${colors.shadow}`,
          position: 'relative',
        }}
      >
        {/* Header Bar: Author & Commit Status */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 22px',
            backgroundColor: colors.headerBg,
            borderBottom: `1px solid ${colors.border}`,
            fontSize: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Avatar Pill */}
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                backgroundColor: avatarColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: 16,
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
              }}
            >
              {initial}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontWeight: 600, color: colors.textPrimary }}>{authorName}</span>
              {authorSub && <span style={{ color: colors.textMuted }}>{authorSub}</span>}
              <span style={{ color: colors.textMuted, marginLeft: 8 }}>{timeAgo}</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: colors.textMuted }}>
            <span style={{ fontSize: 16, letterSpacing: 1.5, cursor: 'default' }}>•••</span>
            <FaIcon icon="clock-rotate-left" size={16} color={colors.textMuted} />
          </div>
        </div>

        {/* Rows List with Staggered Entrance Animation */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {fileItems.map((item, idx) => {
            const isFile = item.type === 'file';
            const rowDelay = delay + 5 + idx * stagger;
            const rowSpring = spring({
              frame: Math.max(0, frame - rowDelay),
              fps,
              config: { damping: 20, mass: 0.8, stiffness: 140 },
            });

            const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1]);
            const rowTranslateX = interpolate(rowSpring, [0, 1], [-25, 0]);

            return (
              <div
                key={`${item.name}-${idx}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '13px 22px',
                  borderBottom: idx < fileItems.length - 1 ? `1px solid ${colors.border}` : 'none',
                  backgroundColor: colors.bg,
                  opacity: rowOpacity,
                  transform: `translateX(${rowTranslateX}px)`,
                }}
              >
                {/* Icon + Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <FaIcon
                    icon={isFile ? 'file-lines' : 'folder'}
                    size={20}
                    color={isFile ? colors.fileIcon : (folderIconColor ?? colors.folderIcon)}
                  />
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 500,
                      color: colors.textPrimary,
                      letterSpacing: '-0.2px',
                    }}
                  >
                    {item.name}
                  </span>
                </div>

                {/* Right: Time */}
                <div
                  style={{
                    fontSize: 18,
                    color: colors.textMuted,
                  }}
                >
                  {item.timeAgo || timeAgo}
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Active Accent Bar at the bottom */}
        {showAccentBar && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 140,
              height: 4,
              backgroundColor: accentBarColor,
              borderRadius: '2px 2px 0 0',
            }}
          />
        )}
      </div>
    </div>
  );
};

// Re-export with generic alias
export const GithubRepositoryCard = GithubFolderTree;
