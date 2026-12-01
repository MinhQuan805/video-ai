import { ClaudeChatInputBar, FallingEnvelopes } from '../../../../../../src/motion-library';
import React from 'react';
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Img } from 'remotion';
import { FONTS } from '../../../../../../src/paper-engine/tokens';

interface AnimatedTerminalLineProps {
  frame: number;
  startFrame: number;
  typeDuration?: number;
  prefix?: string;
  commandText: string;
  commandColor?: string;
  resultText?: string;
  resultColor?: string;
  badge?: string;
}

const AnimatedTerminalLine: React.FC<AnimatedTerminalLineProps> = ({
  frame,
  startFrame,
  typeDuration = 12,
  prefix = 'Bash',
  commandText,
  commandColor = '#374151',
  resultText,
  resultColor = '#10B981',
  badge,
}) => {
  if (frame < startFrame) return null;

  const typeProgress = interpolate(
    frame,
    [startFrame, startFrame + typeDuration],
    [0, commandText.length],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const charsCount = Math.floor(typeProgress);
  const isTyping = frame >= startFrame && frame < startFrame + typeDuration;
  const isDoneTyping = frame >= startFrame + typeDuration;
  const cursorBlink = Math.floor(frame / 5) % 2 === 0;

  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'nowrap' }}>
        <span style={{ color: prefix === 'Write' ? '#D97706' : '#0066FF', fontSize: 13 }}>●</span>
        <span style={{ fontWeight: 700, color: '#1C1C1E', fontSize: 13.5 }}>
          {prefix}(
          <span style={{ color: commandColor, fontWeight: 600 }}>
            {commandText.slice(0, charsCount)}
          </span>
          {isTyping && cursorBlink && (
            <span style={{ color: '#0066FF', fontWeight: 900 }}>▌</span>
          )}
          )
        </span>
        {badge && isDoneTyping && (
          <span style={{ color: '#8E8E93', fontSize: 12.5, marginLeft: 'auto', fontWeight: 600 }}>
            {badge}
          </span>
        )}
      </div>
      {resultText && isDoneTyping && (
        <div
          style={{
            paddingLeft: 18,
            color: resultColor,
            fontSize: 12.5,
            fontWeight: 500,
            marginTop: 1,
            opacity: interpolate(frame, [startFrame + typeDuration, startFrame + typeDuration + 4], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {resultText}
        </div>
      )}
    </div>
  );
};

export const Scene3_ClaudeTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Terminal window spring animation (frame 0 -> 24)
  const terminalSpring = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 180 },
  });

  // Typewriter effect for prompt query in chat bar
  const fullQuery = 'TP.HCM - Phòng khám nha khoa';
  const charsShown = Math.floor(
    interpolate(frame, [18, 44], [0, fullQuery.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const displayedQuery = fullQuery.slice(0, charsShown);

  // Counter progress for "267 lead đã quét" syncing with scraping completion
  const countProgress = interpolate(frame, [65, 110], [0, 267], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 920, // Vùng chia nửa: từ viền trên (0) đến phụ đề (920)
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center', // Căn chính giữa vùng an toàn nửa trên
        backgroundColor: 'transparent',
        overflow: 'visible',
        zIndex: 10,
      }}
    >
      {/* Motion Graphic Wrapper (rộng 720px, margin an toàn 180px mỗi bên) */}
      <div
        style={{
          width: 720,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          opacity: interpolate(terminalSpring, [0, 0.2], [0, 1]),
          transform: `translateY(${interpolate(terminalSpring, [0, 1], [24, 0])}px) scale(${interpolate(terminalSpring, [0, 1], [0.94, 1])})`,
        }}
      >
        {/* Official Claude Code Mascots peeking from top of terminal */}
        <div
          style={{
            position: 'absolute',
            top: -44,
            left: 48,
            right: 48,
            display: 'flex',
            justifyContent: 'space-between',
            zIndex: 15,
            pointerEvents: 'none',
          }}
        >
          <Img
            src={staticFile('icon/claude-code.png')}
            style={{
              width: 58,
              height: 58,
              objectFit: 'contain',
              filter: 'drop-shadow(0 6px 14px rgba(217, 119, 87, 0.45))',
            }}
          />
          <Img
            src={staticFile('icon/claude-code.png')}
            style={{
              width: 58,
              height: 58,
              objectFit: 'contain',
              filter: 'drop-shadow(0 6px 14px rgba(217, 119, 87, 0.45))',
              transform: 'scaleX(-1)', // Đối xứng nhìn vào trung tâm terminal
            }}
          />
        </div>

        {/* 1. Terminal Window */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 22,
            border: '1.5px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.08)',
            overflow: 'hidden',
          }}
        >
          {/* Header Bar */}
          <div
            style={{
              height: 44,
              backgroundColor: '#F7F7F8',
              borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 18px',
            }}
          >
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13.5,
                color: '#636366',
                fontWeight: 600,
              }}
            >
              claude - google-maps-scraper-kit
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#28A745' }} />
              <span style={{ fontFamily: FONTS.mono, fontSize: 12.5, color: '#28A745', fontWeight: 600 }}>
                autopilot
              </span>
            </div>
          </div>

          {/* Animated Terminal Logs with code typing effect */}
          <div
            style={{
              padding: '16px 20px',
              fontFamily: FONTS.mono,
              lineHeight: 1.45,
              color: '#1C1C1E',
              minHeight: 180,
            }}
          >
            {/* Lệnh 1: Khởi động container scraper */}
            <AnimatedTerminalLine
              frame={frame}
              startFrame={6}
              typeDuration={10}
              prefix="Bash"
              commandText="docker-compose up -d scraper"
              resultText="↳ container scraper:v2 · listening :8080"
              resultColor="#10B981"
            />

            {/* Lệnh 2: Gửi request cào dữ liệu nha khoa TP.HCM */}
            <AnimatedTerminalLine
              frame={frame}
              startFrame={46}
              typeDuration={12}
              prefix="Bash"
              commandText='curl -X POST :8080/api/v1/jobs -d "TP.HCM"'
              resultText="↳ job 8f3a created · đang quét 24 quận huyện"
              resultColor="#10B981"
            />

            {/* Lệnh 3: Tải raw data sau khi cào */}
            <AnimatedTerminalLine
              frame={frame}
              startFrame={66}
              typeDuration={10}
              prefix="Bash"
              commandText="curl :8080/api/v1/jobs/8f3a/download"
              resultText="↳ raw.csv · 308 dòng · 100% hoàn thành"
              resultColor="#10B981"
            />

            {/* Lệnh 4: Lọc sạch và xác minh thông tin liên hệ */}
            <AnimatedTerminalLine
              frame={frame}
              startFrame={84}
              typeDuration={12}
              prefix="Bash"
              commandText="python filter.py raw.csv --verify"
              resultText="↳ trích xuất 267 SĐT, email & website hợp lệ"
              resultColor="#10B981"
            />

            {/* Lệnh 5: Xuất file kết quả sạch */}
            <AnimatedTerminalLine
              frame={frame}
              startFrame={102}
              typeDuration={8}
              prefix="Write"
              commandText="leads.csv"
              badge="267 lead sạch"
              resultText="↳ lưu hoàn tất leads.csv · chuẩn bị gửi"
              resultColor="#D97706"
            />
          </div>
        </div>

        {/* 2. Counter & Leads Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 14,
            padding: '0 8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span
              style={{
                fontFamily: FONTS.inter,
                fontSize: 58,
                fontWeight: 900,
                color: '#1C1C1E',
                letterSpacing: '-2px',
              }}
            >
              {Math.floor(countProgress)}
            </span>
            <span style={{ fontFamily: FONTS.inter, fontSize: 22, fontWeight: 700, color: '#8E8E93' }}>
              lead đã quét
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(0, 0, 0, 0.08)',
              borderRadius: 14,
              padding: '7px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#D97706' }} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: '#1C1C1E' }}>
              leads.csv
            </span>
          </div>
        </div>

        {/* 3. Claude Chat Prompt Input Bar từ thư viện Motion */}
        <ClaudeChatInputBar
          variant="pill"
          command="/scrape"
          query={displayedQuery}
          modelName="Opus 5 High"
          width={720}
          delay={16}
          style={{ marginTop: 14 }}
        />

        {/* 4. Thư rơi xuống từ hộp chat sau khi quét xong (frame 106) */}
        <FallingEnvelopes
          startFrame={106}
          containerWidth={720}
          style={{ marginTop: 10 }}
        />
      </div>
    </div>
  );
};

