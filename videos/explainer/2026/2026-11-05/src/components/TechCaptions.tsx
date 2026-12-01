import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../../../../../../src/visual-systems/tech-explainer/theme';

export interface CaptionItem {
  from: number;
  to: number;
  text: string;
  subText?: string;
  highlightColor?: string; // default cyan '#38BDF8' or mint '#2DD4BF'
}

export const CAPTIONS_DATA: CaptionItem[] = [
  { from: 0, to: 90, text: 'Nhân bản bất kỳ', subText: 'ỨNG DỤNG NÀO', highlightColor: '#38BDF8' },
  { from: 90, to: 180, text: 'Chấm dứt chi tiền', subText: 'THUÊ BAO HÀNG THÁNG', highlightColor: '#10B981' },
  { from: 180, to: 305, text: 'Công cụ này có tên là', subText: 'REPLICA', highlightColor: '#818CF8' },
  { from: 305, to: 400, text: 'Bộ sưu tập', subText: '11 KỸ NĂNG', highlightColor: '#38BDF8' },
  { from: 400, to: 490, text: 'Tốt hơn bản trả phí và', subText: 'HOÀN TOÀN MIỄN PHÍ', highlightColor: '#FACC15' },
  { from: 490, to: 590, text: 'Cài đặt trực tiếp vào', subText: 'CLAUDE CODE', highlightColor: '#38BDF8' },
  { from: 590, to: 665, text: 'Tự động vẽ lại', subText: 'TOÀN BỘ MÀN HÌNH', highlightColor: '#2DD4BF' },
  { from: 665, to: 770, text: 'Đọc đánh giá trên', subText: 'APP STORE & REDDIT', highlightColor: '#F87171' },
  { from: 770, to: 865, text: 'Tìm ra điểm yếu để', subText: 'TỰ ĐỘNG KHẮC PHỤC', highlightColor: '#A78BFA' },
  { from: 865, to: 950, text: 'Bắt đầu dựng lại', subText: 'TỪNG MÀN HÌNH MỘT', highlightColor: '#38BDF8' },
  { from: 950, to: 1040, text: 'Vừa tái tạo vừa', subText: 'TỐI ƯU TẬN GỐC', highlightColor: '#2DD4BF' },
  { from: 1040, to: 1120, text: 'Thiết lập hoàn chỉnh', subText: 'PHẦN BACK-END', highlightColor: '#38BDF8' },
  { from: 1120, to: 1195, text: 'Kiểm thử mọi luồng', subText: 'SẠCH BÓNG LỖI', highlightColor: '#10B981' },
  { from: 1195, to: 1320, text: 'Tự tạo bộ nhận diện', subText: 'THƯƠNG HIỆU RIÊNG', highlightColor: '#F59E0B' },
  { from: 1320, to: 1417, text: 'Mang đậm dấu ấn', subText: 'CỦA RIÊNG BẠN', highlightColor: '#FACC15' },
];

/**
 * TechCaptions: Kế thừa 100% phong cách Nick Saraev
 * Không viền hộp, nổi trực tiếp trên ngực người nói kèm đổ bóng sâu & phát sáng tinh tế.
 */
export const TechCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = CAPTIONS_DATA.find((c) => frame >= c.from && frame < c.to);
  if (!active) return null;

  const popSpring = spring({
    frame: frame - active.from,
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 220 },
  });

  const scale = interpolate(popSpring, [0, 1], [0.88, 1]);
  const opacity = interpolate(popSpring, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' });
  const highlightColor = active.highlightColor || '#2DD4BF';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 220,
        left: 0,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        transform: `scale(${scale})`,
        lineHeight: 1.15,
        textAlign: 'center',
      }}
    >
      {/* Top Line: Upright Fraunces White with Deep Drop Shadow */}
      <span
        style={{
          fontFamily: theme.fonts.frauncesNormal,
          fontWeight: 800,
          fontSize: 44,
          color: '#FFFFFF',
          letterSpacing: '-0.5px',
          textShadow: '0 3px 12px rgba(0, 0, 0, 0.95), 0 1px 3px rgba(0, 0, 0, 0.9)',
        }}
      >
        {active.text}
      </span>

      {/* Bottom Line: Bold Inter with Color Glow and Drop Shadow */}
      {active.subText && (
        <span
          style={{
            fontFamily: theme.fonts.inter,
            fontWeight: 900,
            fontSize: 60,
            color: highlightColor,
            letterSpacing: '-0.5px',
            textShadow: `0 0 24px ${highlightColor}AA, 0 4px 16px rgba(0, 0, 0, 0.95)`,
            marginTop: 4,
          }}
        >
          {active.subText}
        </span>
      )}
    </div>
  );
};

