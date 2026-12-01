import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { getGsapEase } from '../../motion/gsap';

export interface MindmapNodeItem {
  id: string;
  label: string;
  x: number; // Center X inside mindmap area (0 to areaWidth)
  y: number; // Center Y inside mindmap area (0 to areaHeight)
  width?: number;
  height?: number;
  delayOffset?: number;
  isHero?: boolean;
}

export interface MindmapConnection {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  curveControlY?: number;
  strokeDash?: number;
}

export interface TreeMindmapBlueprintProps {
  promptTag?: string;
  promptText?: string;
  heroNode?: {
    label: string;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    color?: string;
    bgColor?: string;
  };
  subNodes?: MindmapNodeItem[];
  connections?: MindmapConnection[];
  width?: number;
  height?: number;
  delay?: number;
  scale?: number;
  accentColor?: string;
}

export const TreeMindmapBlueprint: React.FC<TreeMindmapBlueprintProps> = ({
  promptTag = '/emotion',
  promptText = 'viết truyện về lần chuyển nhà',
  heroNode = {
    label: 'Cao trào',
    x: 410,
    y: 55,
    width: 280,
    height: 86,
    color: '#FFFFFF',
    bgColor: '#C6532A',
  },
  subNodes = [
    { id: 'n1', label: 'Vấn đề', x: 250, y: 180, width: 220, height: 80, delayOffset: 20 },
    { id: 'n2', label: 'Kết mở', x: 570, y: 180, width: 220, height: 80, delayOffset: 26 },
    { id: 'n3', label: 'Mở đầu', x: 150, y: 325, width: 220, height: 80, delayOffset: 34 },
    { id: 'n4', label: 'Mạch phụ', x: 450, y: 325, width: 220, height: 80, delayOffset: 40 },
  ],
  connections = [
    { fromX: 410, fromY: 98, toX: 250, toY: 140, curveControlY: 120, strokeDash: 220 },
    { fromX: 410, fromY: 98, toX: 570, toY: 140, curveControlY: 120, strokeDash: 220 },
    { fromX: 250, fromY: 220, toX: 150, toY: 285, curveControlY: 250, strokeDash: 180 },
    { fromX: 410, fromY: 98, toX: 450, toY: 285, curveControlY: 190, strokeDash: 240 },
  ],
  width = 880,
  height = 580,
  delay = 0,
  scale = 1,
  accentColor = '#C6532A',
}) => {
  const currentFrame = useCurrentFrame();
  const frame = Math.max(0, currentFrame - delay);

  const backOut = getGsapEase('back.out(1.4)');
  const springNode = getGsapEase('back.out(1.7)');
  const easeOut = getGsapEase('power3.out');

  // 1. Prompt Bar Entrance (0 - 15f)
  const barEntrance = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 2. Hero Node Entrance (10 - 32f)
  const heroProgress = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: backOut,
  });
  const heroScale = interpolate(heroProgress, [0, 1], [0.3, 1]);
  const heroOpacity = interpolate(heroProgress, [0, 1], [0, 1]);

  // 3. SVG Branch Lines Draw-on (20 - 52f)
  const linesProgress = interpolate(frame, [20, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  // 4. Subtle pulse on settling (75 - 95f)
  const pulseScale = interpolate(frame, [75, 84, 95], [1, 1.06, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

  const heroX = heroNode.x ?? 410;
  const heroY = heroNode.y ?? 55;
  const heroW = heroNode.width ?? 280;
  const heroH = heroNode.height ?? 86;
  const heroBg = heroNode.bgColor ?? accentColor;
  const heroColor = heroNode.color ?? '#FFFFFF';

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        overflow: 'visible',
      }}
    >
      {/* 1. Top Floating Prompt Pill Bar */}
      {promptText && (
        <div
          style={{
            width: '100%',
            height: 96,
            backgroundColor: '#FFFFFF',
            borderRadius: 48,
            boxShadow: '0 12px 36px rgba(26, 24, 22, 0.08)',
            border: '2px solid rgba(26, 24, 22, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px 0 28px',
            boxSizing: 'border-box',
            marginBottom: 36,
            transform: `translateY(${(1 - barEntrance) * -30}px) scale(${barEntrance})`,
            opacity: barEntrance,
          }}
        >
          {/* Inner Input Content */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {promptTag && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: 'rgba(198, 83, 42, 0.08)',
                  padding: '10px 18px',
                  borderRadius: 24,
                  border: '1.5px solid rgba(198, 83, 42, 0.2)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 34,
                    fontWeight: 900,
                    color: accentColor,
                    lineHeight: 1,
                  }}
                >
                  {promptTag}
                </span>
              </div>
            )}

            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 32,
                fontWeight: 700,
                color: '#1A1816',
              }}
            >
              {promptText}
            </div>
          </div>

          {/* Upward Send Circle Button */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: accentColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(198, 83, 42, 0.3)',
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 19V5M12 5L5 12M12 5L19 12"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      )}

      {/* 2. Mindmap Node Canvas */}
      <div
        style={{
          position: 'relative',
          width: 820,
          height: 400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Curved SVG Connector Lines */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: 820,
            height: 400,
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          {connections.map((conn, idx) => {
            const pathData = `M ${conn.fromX} ${conn.fromY} C ${conn.fromX} ${conn.curveControlY ?? (conn.fromY + conn.toY) / 2}, ${conn.toX} ${conn.curveControlY ?? (conn.fromY + conn.toY) / 2}, ${conn.toX} ${conn.toY}`;
            const dash = conn.strokeDash ?? 220;
            return (
              <path
                key={idx}
                d={pathData}
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={dash}
                strokeDashoffset={dash * (1 - linesProgress)}
              />
            );
          })}
        </svg>

        {/* Hero Root Node */}
        <div
          style={{
            position: 'absolute',
            top: heroY - heroH / 2,
            left: heroX - heroW / 2,
            width: heroW,
            height: heroH,
            backgroundColor: heroBg,
            borderRadius: 28,
            boxShadow: '0 6px 20px rgba(26, 24, 22, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, sans-serif',
            fontSize: 44,
            fontWeight: 900,
            color: heroColor,
            letterSpacing: 0.5,
            transform: `scale(${heroScale * pulseScale})`,
            opacity: heroOpacity,
            zIndex: 10,
          }}
        >
          {heroNode.label}
        </div>

        {/* Sub Nodes */}
        {subNodes.map((node) => {
          const nProg = interpolate(frame, [node.delayOffset ?? 24, (node.delayOffset ?? 24) + 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: springNode,
          });
          const nw = node.width ?? 220;
          const nh = node.height ?? 80;

          return (
            <div
              key={node.id}
              style={{
                position: 'absolute',
                top: node.y - nh / 2,
                left: node.x - nw / 2,
                width: nw,
                height: nh,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                border: '2px solid #E2E8F0',
                boxShadow: '0 6px 18px rgba(26, 24, 22, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Inter, sans-serif',
                fontSize: 38,
                fontWeight: 900,
                color: '#1E293B',
                transform: `scale(${nProg})`,
                opacity: nProg,
                zIndex: 10,
              }}
            >
              {node.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
