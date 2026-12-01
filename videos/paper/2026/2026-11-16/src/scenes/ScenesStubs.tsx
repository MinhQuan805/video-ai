import React from 'react';
import { COLORS, FONTS, PaperCanvasBackground, SceneHeader, SHADOWS } from './common';

export const Scene05SentenceRhythm: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="Nhịp điệu" accentText="câu văn" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: '#FFFFFF', borderRadius: 22, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24 }}>
        <div>
          <div style={{ fontFamily: FONTS.inter, fontSize: 13, fontWeight: 800, color: COLORS.inkMuted, textTransform: 'uppercase', marginBottom: 10 }}>Người viết (Nhịp tự nhiên)</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 60, height: 24, borderRadius: 12, backgroundColor: '#7A848C' }} />
            <div style={{ width: 140, height: 24, borderRadius: 12, backgroundColor: '#7A848C' }} />
            <div style={{ width: 90, height: 24, borderRadius: 12, backgroundColor: '#7A848C' }} />
            <div style={{ width: 180, height: 24, borderRadius: 12, backgroundColor: '#7A848C' }} />
          </div>
        </div>
        <div>
          <div style={{ fontFamily: FONTS.inter, fontSize: 13, fontWeight: 800, color: COLORS.terracotta, textTransform: 'uppercase', marginBottom: 10 }}>AI (Lan man, đều đều)</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 150, height: 24, borderRadius: 12, backgroundColor: COLORS.terracotta }} />
            <div style={{ width: 150, height: 24, borderRadius: 12, backgroundColor: COLORS.terracotta }} />
            <div style={{ width: 150, height: 24, borderRadius: 12, backgroundColor: COLORS.terracotta }} />
            <div style={{ width: 150, height: 24, borderRadius: 12, backgroundColor: COLORS.terracotta }} />
          </div>
        </div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene06AIFingerprints: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="Dấu vân tay" accentText="từng công cụ" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: '#FFFFFF', borderRadius: 22, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 24, color: COLORS.terracotta, marginBottom: 14 }}>Claude: Ít cao trào</div>
        <div style={{ width: '80%', height: 2, backgroundColor: COLORS.terracotta, position: 'relative' }}>
          <div style={{ position: 'absolute', right: 0, top: -14, fontFamily: FONTS.inter, fontSize: 12, color: COLORS.inkMuted }}>Đường phẳng</div>
        </div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene07DreamBookAndCharacter: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="ChatGPT &" accentText="Gemini" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: '#FFFFFF', borderRadius: 22, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
        <div style={{ textAlign: 'center', fontFamily: FONTS.inter, fontWeight: 700, color: COLORS.inkPrimary }}>ChatGPT: Phân cảnh trong mơ</div>
        <div style={{ textAlign: 'center', fontFamily: FONTS.inter, fontWeight: 700, color: COLORS.terracotta }}>Gemini: Mải mê tả ngoại hình</div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene08AIDetectorTrap: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="Bẫy" accentText="máy dò AI" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: '#FFFFFF', borderRadius: 22, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 52, fontWeight: 900, color: COLORS.terracotta }}>93.9%</div>
        <div style={{ fontFamily: FONTS.inter, fontSize: 16, fontWeight: 700, color: COLORS.inkMuted }}>Xoá từ delve & em-dash vẫn bị phát hiện</div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene09SkillFolder: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="Hồ sơ skill" accentText="/human" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: COLORS.terracotta, borderRadius: 22, boxShadow: SHADOWS.card, padding: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF' }}>
        <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 36 }}>/human cho Claude</div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene10ArchitectureMap: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="Kiến trúc" accentText="dàn bài" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: '#FFFFFF', borderRadius: 22, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ padding: '10px 16px', backgroundColor: COLORS.terracottaLight, borderRadius: 10, fontFamily: FONTS.inter, fontWeight: 700, color: COLORS.terracotta }}>Mở đầu</div>
        <div>→</div>
        <div style={{ padding: '10px 16px', backgroundColor: COLORS.terracotta, borderRadius: 10, fontFamily: FONTS.inter, fontWeight: 700, color: '#FFFFFF' }}>Cao trào</div>
        <div>→</div>
        <div style={{ padding: '10px 16px', backgroundColor: COLORS.terracottaLight, borderRadius: 10, fontFamily: FONTS.inter, fontWeight: 700, color: COLORS.terracotta }}>Kết mở</div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene11RootBlueprint: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={true}>
      <SceneHeader mainText="Chỉnh tận gốc" accentText="cách dựng bài" delay={0} />
      <div style={{ width: 740, height: 340, backgroundColor: '#FFFFFF', borderRadius: 22, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONTS.frauncesItalic, fontSize: 32, color: COLORS.inkPrimary }}>Không chỉ sửa câu chữ bên ngoài</div>
      </div>
    </PaperCanvasBackground>
  );
};

export const Scene12BioOutro: React.FC = () => {
  return (
    <PaperCanvasBackground isSplit={false}>
      <SceneHeader mainText="Trải nghiệm tại" accentText="Bio" delay={0} />
      <div style={{ width: 740, height: 420, backgroundColor: '#FFFFFF', borderRadius: 28, border: `1.5px solid ${COLORS.line}`, boxShadow: SHADOWS.card, padding: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <div style={{ fontFamily: FONTS.frauncesNormal, fontSize: 32, fontWeight: 800, color: COLORS.inkPrimary }}>Đường dẫn ở Bio</div>
        <div style={{ padding: '14px 36px', backgroundColor: COLORS.terracotta, borderRadius: 30, color: '#FFFFFF', fontFamily: FONTS.inter, fontWeight: 800, fontSize: 20, boxShadow: '0 8px 24px rgba(198, 83, 42, 0.4)' }}>
          skill /human
        </div>
      </div>
    </PaperCanvasBackground>
  );
};
