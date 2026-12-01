import React from 'react';
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Img } from 'remotion';

const SOCIAL_ICONS = [
  { name: 'TikTok', icon: 'tiktok-seeklogo.png', angle: 270, dist: 275, delay: 6 },
  { name: 'Instagram', icon: 'instagram.png', angle: 330, dist: 275, delay: 12 },
  { name: 'Facebook', icon: 'Facebook_Logo_Primary.png', angle: 30, dist: 275, delay: 18 },
  { name: 'LinkedIn', icon: 'linkedin.png', angle: 90, dist: 275, delay: 24 },
  { name: 'X', icon: 'x.png', angle: 150, dist: 275, delay: 30 },
  { name: 'YouTube', icon: 'youtube.png', angle: 210, dist: 275, delay: 36 },
];

export const Scene5_SocialHub: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerX = 540;
  const centerY = 460; // Nằm chính giữa trục dọc giữa viền trên (0) và caption (920)

  // Tốc độ quay vòng tròn như cánh quạt (1.0 độ/frame)
  const rotationAngle = frame * 1.0;

  // Spring nảy xuất hiện cho tâm Claude
  const hubSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 180 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: 'transparent',
        overflow: 'hidden',
      }}
    >
      {/* SVG Connecting Dashed Lines - Xoay vòng tròn như cánh quạt */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 920,
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        {SOCIAL_ICONS.map((item, idx) => {
          // Góc quay động theo frame tạo hiệu ứng cánh quạt xoay đều
          const currentAngle = item.angle + rotationAngle;
          const rad = (currentAngle * Math.PI) / 180;
          const targetX = centerX + Math.cos(rad) * item.dist;
          const targetY = centerY + Math.sin(rad) * item.dist;

          const lineProgress = interpolate(frame, [item.delay, item.delay + 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const currentX = centerX + (targetX - centerX) * lineProgress;
          const currentY = centerY + (targetY - centerY) * lineProgress;

          return (
            <line
              key={idx}
              x1={centerX}
              y1={centerY}
              x2={currentX}
              y2={currentY}
              stroke="#B8B2A6"
              strokeWidth="3.2"
              strokeDasharray="8 8"
              opacity={lineProgress}
            />
          );
        })}
      </svg>

      {/* Central Claude Hub Icon - Tròn, to rõ, biểu tượng Claude chính thức */}
      <div
        style={{
          position: 'absolute',
          top: centerY,
          left: centerX,
          width: 154,
          height: 154,
          transform: `translate(-50%, -50%) scale(${interpolate(hubSpring, [0, 1], [0.6, 1])})`,
          opacity: interpolate(hubSpring, [0, 0.2], [0, 1]),
          zIndex: 25,
          backgroundColor: '#FFFFFF',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 16px 44px rgba(217, 119, 87, 0.30), 0 4px 14px rgba(0, 0, 0, 0.08)',
          border: '3px solid rgba(217, 119, 87, 0.35)',
        }}
      >
        <Img
          src={staticFile('icon/claude.png')}
          style={{
            width: 108,
            height: 108,
            objectFit: 'contain',
            transform: `rotate(${frame * 0.4}deg)`, // Xoay nhẹ ngôi sao Claude tạo sức sống
          }}
        />
      </div>

      {/* 6 Circular Social Media Cards - Kích thước to hơn nhiều (136px), xoay vòng tròn như cánh quạt */}
      {SOCIAL_ICONS.map((item, idx) => {
        // Góc quay động theo frame khớp với các nan hoa cánh quạt
        const currentAngle = item.angle + rotationAngle;
        const rad = (currentAngle * Math.PI) / 180;
        const targetX = centerX + Math.cos(rad) * item.dist;
        const targetY = centerY + Math.sin(rad) * item.dist;

        const iconSpring = spring({
          frame: Math.max(0, frame - item.delay),
          fps,
          config: { damping: 16, mass: 0.7, stiffness: 200 },
        });

        const scale = interpolate(iconSpring, [0, 1], [0.4, 1]);
        const opacity = interpolate(iconSpring, [0, 0.2], [0, 1]);

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: targetY,
              left: targetX,
              width: 136, // Kích thước to hơn nhiều (136px so với 100px cũ)
              height: 136,
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity,
              backgroundColor: '#FFFFFF',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 16px 38px rgba(0, 0, 0, 0.13), 0 3px 10px rgba(0, 0, 0, 0.06)',
              border: '2.5px solid rgba(0, 0, 0, 0.06)',
              zIndex: 15,
            }}
          >
            <Img
              src={staticFile(`icon/${item.icon}`)}
              style={{
                width: 84, // Icon to rõ nổi bật (84px so với 60px cũ)
                height: 84,
                objectFit: 'contain',
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
