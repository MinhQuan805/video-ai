import React from 'react';
import { AbsoluteFill, interpolate, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';

export interface BrollShot {
  id: string;
  src: string;
  startFrame: number;
  durationInFrames: number;
  category?: 'working' | 'walking' | 'running' | 'sports' | 'talking' | 'close_up' | 'ambient';
  movement?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'static';
  crossFadeFrames?: number;
}

export interface BrollSequenceProps {
  shots: BrollShot[];
}

export const BrollSequence: React.FC<BrollSequenceProps> = ({ shots }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      {shots.map((shot) => {
        const shotEnd = shot.startFrame + shot.durationInFrames;
        const crossFade = shot.crossFadeFrames ?? 6;

        // Outside visibility range check
        if (frame < shot.startFrame || frame > shotEnd) {
          return null;
        }

        const relFrame = frame - shot.startFrame;

        // Camera movement: cinematic subtle Ken Burns
        let transform = 'scale(1.0)';
        if (shot.movement === 'zoom-in') {
          const scale = interpolate(relFrame, [0, shot.durationInFrames], [1.0, 1.06], {
            extrapolateRight: 'clamp',
          });
          transform = `scale(${scale})`;
        } else if (shot.movement === 'zoom-out') {
          const scale = interpolate(relFrame, [0, shot.durationInFrames], [1.06, 1.0], {
            extrapolateRight: 'clamp',
          });
          transform = `scale(${scale})`;
        } else if (shot.movement === 'pan-left') {
          const x = interpolate(relFrame, [0, shot.durationInFrames], [15, -15], {
            extrapolateRight: 'clamp',
          });
          transform = `scale(1.05) translateX(${x}px)`;
        } else if (shot.movement === 'pan-right') {
          const x = interpolate(relFrame, [0, shot.durationInFrames], [-15, 15], {
            extrapolateRight: 'clamp',
          });
          transform = `scale(1.05) translateX(${x}px)`;
        }

        // Fade in crossfade
        let opacity = 1;
        if (relFrame < crossFade && shot.startFrame > 0) {
          opacity = interpolate(relFrame, [0, crossFade], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
        }

        return (
          <AbsoluteFill
            key={shot.id}
            style={{
              opacity,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform,
                transformOrigin: 'center center',
              }}
            >
              <OffthreadVideo
                src={shot.src.startsWith('http') ? shot.src : staticFile(shot.src)}
                muted
                style={{
                  width: '1080px',
                  height: '1920px',
                  objectFit: 'cover',
                }}
              />
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
