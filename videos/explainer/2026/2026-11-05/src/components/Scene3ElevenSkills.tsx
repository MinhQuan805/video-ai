import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ElevenSkillsCard } from '../../../../../../src/motion-library/cards/ElevenSkillsCard';
import { GithubFolderTree } from '../../../../../../src/motion-library/folders/GithubFolderTree';
import { RunningLedBorder } from './RunningLedBorder';

export const Scene3ElevenSkills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase transition frame: 85 (approx 2.8s)

  // Exit animation for Phase 1 (Eleven Skills Card)
  const phase1ExitProgress = interpolate(frame, [78, 88], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phase1Opacity = 1 - phase1ExitProgress;
  const phase1Scale = interpolate(phase1ExitProgress, [0, 1], [1, 0.94]);

  // Entrance spring for Phase 2 (GitHub Folder Tree)
  const phase2Spring = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 160 },
  });
  const phase2Opacity = interpolate(phase2Spring, [0, 1], [0, 1]);
  const phase2Scale = interpolate(phase2Spring, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        position: 'relative',
        width: 860,
        height: 640,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* PHASE 1: Eleven Skills Card (Nick Frame 8-9) */}
      {frame < 92 && (
        <div
          style={{
            position: 'absolute',
            width: 860,
            opacity: phase1Opacity,
            transform: `scale(${phase1Scale})`,
            pointerEvents: frame >= 88 ? 'none' : 'auto',
          }}
        >
          <ElevenSkillsCard
            delay={0}
            stagger={2}
            width={860}
            height={620}
            ledColor="#FF6B00"
          />
        </div>
      )}

      {/* PHASE 2: GitHub Folder Tree with Card & Running LED Border (Nick Frame 10-12) */}
      {frame >= 80 && (
        <div
          style={{
            position: 'absolute',
            width: 860,
            height: 640,
            borderRadius: 22,
            overflow: 'hidden',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.08)',
            padding: 16,
            boxSizing: 'border-box',
            opacity: phase2Opacity,
            transform: `scale(${phase2Scale})`,
          }}
        >
          <RunningLedBorder width={860} height={640} borderRadius={22} id="s3-tree" />
          <GithubFolderTree
            delay={85}
            stagger={3}
            width={828}
            scale={0.96}
            branchName="main"
            authorName="Jakeschincariol"
            authorSub="and claude"
            timeAgo="last month"
          />
        </div>
      )}
    </div>
  );
};

