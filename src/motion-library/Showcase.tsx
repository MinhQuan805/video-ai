import React from 'react';
import { AbsoluteFill } from 'remotion';
import { PaperBackground } from './paper/PaperBackground';
import { IsometricFolder } from './folders/IsometricFolder';
import { PhoneNotificationBezel } from './notifications/PhoneNotificationBezel';
import { StackedQueryCards } from './cards/StackedQueryCards';
import { PromptVaultChest } from './mechanics/PromptVaultChest';
import { CustomerDossier } from './folders/CustomerDossier';
import { TypewriterPaperPrinter } from './mechanics/TypewriterPaperPrinter';
import { ClaudeChatInputBar } from './inputs/ClaudeChatInputBar';
import { PencilDraftingSheet } from './inputs/PencilDraftingSheet';
import { AgentEcosystemHub } from './mechanics/AgentEcosystemHub';
import { DraftIterationCompare } from './cards/DraftIterationCompare';
import { MacFinderWindow } from './ui/MacFinderWindow';
import { KineticTitleBadge } from './typography/KineticTitleBadge';
import { ElevenSkillsCard } from './cards/ElevenSkillsCard';
import { ScreenFlowDiagram } from './cards/ScreenFlowDiagram';
import { AppStoreListingCard } from './cards/AppStoreListingCard';
import { SubscriptionPricingTable } from './cards/SubscriptionPricingTable';
import { TerminalSimulator } from './terminals/TerminalSimulator';
import { PhoneMailDropStation } from './inputs/PhoneMailDropStation';
import { PromptInputBar } from './inputs/PromptInputBar';
import { GoogleSearchPillBar } from './inputs/GoogleSearchPillBar';
import { ConnectorCatalogPanel } from './cards/ConnectorCatalogPanel';
import { GithubFolderTree } from './folders/GithubFolderTree';
import { ScreenScanPhone } from './ui/ScreenScanPhone';
import { UiBrandCard } from './cards/UiBrandCard';
import { GoogleMapsRadarSearch } from './ui/GoogleMapsRadarSearch';
import { AiDetectorDiagnosticCard } from './cards/AiDetectorDiagnosticCard';
import { TreeMindmapBlueprint } from './cards/TreeMindmapBlueprint';
import { ResearchScatterPlotCard } from './cards/ResearchScatterPlotCard';
import { OpenBookPortalCard } from './cards/OpenBookPortalCard';
import { VoiceWaveformPill } from './inputs/VoiceWaveformPill';
import { MotionBuildApp } from './ui/MotionBuildApp';
import { StandardLandingCard, CommerceLandingCard } from './ui/LandingPageWireframes';
import { DistractionClutterCutout } from './mechanics/DistractionClutterCutout';
import { AdToPageSyncPanel } from './mechanics/AdToPageSyncPanel';
import { CompressionShortcutTrack } from './mechanics/CompressionShortcutTrack';
import { TextBehindHead, GlassWidget } from './talking-head';
import { LowerChestCard, NumberedListCard } from '../visual-systems/talking-head-curated';
import { CenterFloatCard, FadeInCaptions } from '../visual-systems/broll-curated';
import { spring, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * 1. Isometric Folder Showcase (Image 1 & 2 - Batch 1)
 */
export const IsometricFolderShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="01 FOLDER METAPHOR"
        category="Kho lưu trữ tài liệu"
        mainText="Bộ sưu tập dự án"
        accentText="tự động"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <IsometricFolder
          delay={5}
          openDelay={20}
          width={520}
          height={370}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 2. Phone Notification Showcase (Image 3 - Batch 1)
 */
export const PhoneNotificationShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="02 NOTIFICATION OVERLOAD"
        category="Tin nhắn dồn dập"
        mainText="Báo động tin nhắn"
        accentText="liên tục"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(60px)' }}>
        <PhoneNotificationBezel delay={5} vibrateStart={15} vibrateEnd={90} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 3. Stacked Query Cards Showcase (Image 4 - Batch 1)
 */
export const StackedQueryCardsShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="03 INQUIRY BOTTLENECKS"
        category="3 Nút thắt thông tin"
        mainText="3 Câu hỏi"
        accentText="kéo tới dồn dập"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <StackedQueryCards delay={5} width={920} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 4. Prompt Vault Chest Showcase (Image 5 - Batch 1)
 */
export const PromptVaultShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="04 PROMPT VAULT"
        category="Kho tàng tri thức"
        mainText="Rương lưu trữ prompt"
        accentText="bảo mật"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <PromptVaultChest width={640} height={400} isUnlocked={true} lidAngle={-35} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 5. Customer Dossier Showcase
 */
export const CustomerDossierShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="05 UNIFIED DOSSIER"
        category="1 Khách hàng • 1 Hồ sơ"
        mainText="Hồ sơ khách hàng"
        accentText="hợp nhất"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(60px)' }}>
        <CustomerDossier delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 6. Typewriter Paper Printer Showcase (Ẩn dụ máy đánh máy / in giấy cơ học)
 */
export const TypewriterPaperPrinterShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="06 TYPEWRITER PRINTER"
        category="Ẩn dụ máy đánh máy • in giấy cuộn"
        mainText="Prompt dài dằng dặc"
        accentText="116m"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <TypewriterPaperPrinter delay={5} maxMeters={116} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 7. Claude Chat Input Bar Showcase (Image 2 - Batch 2)
 */
export const ClaudeChatInputBarShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="07 AI CHAT PROMPT BAR"
        category="Giao diện Claude / LLM"
        mainText="Đính kèm file prompt"
        accentText="vào AI Chat"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <ClaudeChatInputBar delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 8. Pencil Drafting Sheet Showcase (Image 3 - Batch 2)
 */
export const PencilDraftingSheetShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="08 PENCIL DRAFTING SHEET"
        category="Vẽ nét mực thực tế"
        mainText="Soạn thảo prompt"
        accentText="thủ công v12"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <PencilDraftingSheet delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 9. Agent Ecosystem Hub Showcase (Image 4 - Batch 2)
 */
export const AgentEcosystemHubShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="09 AGENT ECOSYSTEM HUB"
        category="Kết nối đa ứng dụng"
        mainText="Agent điều phối"
        accentText="Workspace"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <AgentEcosystemHub delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 10. Draft Iteration Compare Showcase (Image 5 - Batch 2)
 */
export const DraftIterationCompareShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="10 DRAFT ITERATION COMPARE"
        category="Soạn thảo & Đóng gói"
        mainText="Loại bỏ bản nháp,"
        accentText="chốt văn bản chuẩn"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <DraftIterationCompare delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 11. Mac Finder Window Showcase (Image - Batch 3)
 */
export const MacFinderWindowShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="11 MAC FINDER"
        category="Quản lý tập tin hệ thống"
        mainText="Tìm kiếm & Chọn lọc"
        accentText="dữ liệu cục bộ"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <MacFinderWindow delay={5} clickDelay={20} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 12. Eleven Skills Showcase
 */
export const ElevenSkillsShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="12 SKILL REPOSITORY"
        category="Tech Explainer"
        mainText="Bộ kỹ năng AI"
        accentText="tự động"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <ElevenSkillsCard delay={5} width={920} height={660} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 13. Replica Brand Packaging Showcase
 */
export const UiBrandShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="13 UI BRAND STUDIO"
        category="Tech Explainer"
        mainText="Thiết kế giao diện"
        accentText="thương hiệu mới"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <UiBrandCard delay={5} width={920} height={640} />
      </div>
    </AbsoluteFill>
  );
};
export const ReplicaBrandShowcase = UiBrandShowcase;

/**
 * 14. Screen Flow Architecture Diagram Showcase
 */
export const ScreenFlowDiagramShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="14 SCREEN ARCHITECTURE"
        category="Tech Explainer"
        mainText="Sơ đồ kiến trúc"
        accentText="màn hình luồng"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <ScreenFlowDiagram delay={5} width={920} height={640} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 15. App Store Listing Showcase
 */
export const AppStoreListingShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="15 STORE LISTING"
        category="Tech Explainer"
        mainText="Đóng gói phân phối"
        accentText="App Store & Domain"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <AppStoreListingCard delay={5} width={920} height={660} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 16. Subscription Pricing Table Showcase
 */
export const SubscriptionPricingShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="16 SUBSCRIPTIONS PRICE CRASH"
        category="Tech Explainer"
        mainText="Xóa bỏ thuê bao"
        accentText="giảm giá về $0"
        style={{ position: 'absolute', top: 160 }}
      />
      <div style={{ transform: 'translateY(60px)' }}>
        <SubscriptionPricingTable delay={5} width={640} height={740} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 17. Terminal Simulator Showcase
 */
export const TerminalSimulatorShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="17 TERMINAL SIMULATOR"
        category="Tech Explainer"
        mainText="Gõ lệnh CLI tự động"
        accentText="kiểm thử Backend"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <TerminalSimulator width={920} height={580} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 18. Phone Mail Drop Station Showcase
 */
export const PhoneMailDropStationShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="18 PHONE & MAIL DROP"
        category="Paper Minimal"
        mainText="Tiếp nhận thông tin"
        accentText="đa kênh tự động"
        style={{ position: 'absolute', top: 200 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <PhoneMailDropStation delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 19. Prompt Input Bar Showcase
 */
export const PromptInputBarShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="19 PROMPT INPUT BAR"
        category="Paper Minimal"
        mainText="Giao diện Chat Bar"
        accentText="gõ phím tự động"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <PromptInputBar delay={5} promptText="AI Agent" buttonText="Gửi" />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 20. Google Search Pill Bar Showcase
 */
export const GoogleSearchPillBarShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="20 GOOGLE SEARCH PILL"
        category="Paper Minimal"
        mainText="Thanh tìm kiếm Google"
        accentText="nổi bật"
        style={{ position: 'absolute', top: 200 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <GoogleSearchPillBar delay={5} searchText="Claude desktop" />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 21. Connector Catalog Panel Showcase
 */
export const ConnectorCatalogPanelShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="21 CONNECTOR CATALOG"
        category="Paper Minimal"
        mainText="Bảng kết nối công cụ"
        accentText="Workspace"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(70px)' }}>
        <ConnectorCatalogPanel delay={5} />
      </div>
    </AbsoluteFill>
  );
};


/**
 * 22. GitHub Repository File Explorer Showcase
 */
export const GithubRepositoryShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F6F8FA', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="22 GITHUB REPO FOLDER"
        category="Tech Explainer"
        mainText="Cây thư mục GitHub"
        accentText="mã nguồn dự án"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <GithubFolderTree
          authorName="Jakeschincariol"
          authorSub="and claude"
          timeAgo="last month"
          width={860}
          delay={5}
        />
      </div>
    </AbsoluteFill>
  );
};


/**
 * 23. Screen Scan Phone Showcase
 */
export const ScreenScanPhoneShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="23 SCREEN SCAN"
        category="Tech Explainer"
        mainText="Quét màn hình"
        accentText="tái tạo giao diện"
        style={{ position: 'absolute', top: 160 }}
      />
      <div style={{ transform: 'translateY(70px)' }}>
        <ScreenScanPhone width={280} height={560} scale={1.15} />
      </div>
    </AbsoluteFill>
  );
};

export const SubscriptionBillShowcase = SubscriptionPricingShowcase;

/**
 * 24. Google Maps Radar Search Showcase
 */
export const GoogleMapsRadarSearchShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F5F3EF', alignItems: 'center', justifyContent: 'center' }}>
      <KineticTitleBadge
        step="24 RADAR MAP SCAN"
        category="Tech Explainer"
        mainText="Quét Google Maps"
        accentText="tìm kiếm khách hàng"
        style={{ position: 'absolute', top: 120 }}
      />
      <div style={{ transform: 'translateY(110px)' }}>
        <GoogleMapsRadarSearch
          searchQuery="Phòng khám nha khoa TP.HCM"
          delay={5}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 25. AI Detector Diagnostic Showcase
 */
export const AiDetectorDiagnosticShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="25 AI DETECTOR DIAGNOSTIC"
        category="Hệ thống chuẩn đoán văn bản"
        mainText="Nhận diện độ tự nhiên,"
        accentText="phát hiện máy viết"
        style={{ position: 'absolute', top: 160 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <AiDetectorDiagnosticCard delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 26. Tree Mindmap Blueprint Showcase
 */
export const TreeMindmapBlueprintShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="26 TREE MINDMAP BLUEPRINT"
        category="Sơ đồ tư duy kiến trúc"
        mainText="Cấu trúc phân nhánh,"
        accentText="luồng hành động"
        style={{ position: 'absolute', top: 160 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <TreeMindmapBlueprint delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 27. Research Scatter Plot Showcase
 */
export const ResearchScatterPlotShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="27 SCATTER PLOT"
        category="Dữ liệu nghiên cứu & Benchmark"
        mainText="Phân tách không gian,"
        accentText="cụm mô hình AI"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <ResearchScatterPlotCard delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 28. Open Book Portal Showcase
 */
export const OpenBookPortalShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="28 OPEN BOOK PORTAL"
        category="Ẩn dụ trang sách & Cổng mộng tưởng"
        mainText="Thế giới mở ra"
        accentText="từ trang sách"
        style={{ position: 'absolute', top: 180 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <OpenBookPortalCard delay={5} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 29. Voice Waveform Pill Showcase
 */
export const VoiceWaveformShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F4EFE6', alignItems: 'center', justifyContent: 'center' }}>
      <PaperBackground />
      <KineticTitleBadge
        step="29 VOICE WAVEFORM PILL"
        category="Thanh phát thanh & Ghi âm giọng nói"
        mainText="Biên độ âm thanh"
        accentText="song song"
        style={{ position: 'absolute', top: 220 }}
      />
      <div style={{ transform: 'translateY(80px)' }}>
        <VoiceWaveformPill delay={5} width={580} height={72} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 30. Talking Head Frosted Glass Agenda Showcase (Apple VisionOS / Glassmorphism)
 */
export const TalkingHeadGlassAgendaShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 15, stiffness: 120, mass: 0.8 } });
  const translateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const opacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.9, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1D24', alignItems: 'center', justifyContent: 'center' }}>
      {/* Background ambient lighting simulation for frosted glass refraction */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(198, 83, 42, 0.28) 0%, rgba(56, 189, 248, 0.18) 50%, transparent 70%)',
          filter: 'blur(80px)',
          top: 300,
        }}
      />

      {/* Floating Agenda Glass Card */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          width: 820,
          padding: '48px 52px',
          background: 'rgba(255, 255, 255, 0.68)',
          backdropFilter: 'blur(32px) saturate(180%)',
          WebkitBackdropFilter: 'blur(32px) saturate(180%)',
          borderRadius: 36,
          border: '1.5px solid rgba(255, 255, 255, 0.85)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
          transform: `translateY(${translateY}px)`,
          opacity,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(30, 41, 59, 0.6)',
          }}
        >
          BẮT ĐẦU TỪ ĐÂY
        </span>

        <h2
          style={{
            margin: 0,
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 54,
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '-0.02em',
          }}
        >
          Mọi thứ <span style={{ fontFamily: 'InstrumentSerif, serif', fontStyle: 'italic', fontWeight: 400 }}>mình làm</span>
        </h2>

        {/* Pill 01 */}
        <div
          style={{
            marginTop: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            background: 'rgba(255, 255, 255, 0.72)',
            backdropFilter: 'blur(16px)',
            padding: '14px 28px',
            borderRadius: 999,
            border: '1px solid rgba(255, 255, 255, 0.9)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
            alignSelf: 'flex-start',
          }}
        >
          <span
            style={{
              background: '#0F172A',
              color: '#FFFFFF',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 20,
              padding: '6px 14px',
              borderRadius: 999,
            }}
          >
            01
          </span>
          <span
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: 30,
              color: '#0F172A',
            }}
          >
            Học tập
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 31. Talking Head Metric Widget & Text Behind Showcase
 */
export const TalkingHeadMetricWidgetShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141418', alignItems: 'center', justifyContent: 'center' }}>
      <TextBehindHead text="CREATOR WORKFLOW" startFrame={5} fontSize={88} color="#FFD166" yOffset={320} />
      <div style={{ position: 'absolute', bottom: 420 }}>
        <GlassWidget title="TĂNG TRƯỞNG" value="197K Followers" icon="arrow-up" startFrame={15} width={420} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 32. Talking Head Lower Chest Card Showcase
 */
export const TalkingHeadLowerChestShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0D1117' }}>
      <LowerChestCard
        startFrame={5}
        durationInFrames={110}
        badgeIcon="lightbulb"
        primaryText="TƯ DUY THIẾT KẾ ĐỒ HỌA"
        secondaryText="3 BƯỚC ĐẠT CHUẨN APPLE DESIGN"
        mode="dual-tag"
        variant="dark-glass"
        topOffset={1240}
      />
    </AbsoluteFill>
  );
};

/**
 * 33. Talking Head Numbered List Showcase
 */
export const TalkingHeadNumberedListShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      <NumberedListCard
        startFrame={5}
        durationInFrames={110}
        topOffset={420}
        items={[
          { number: '01', title: 'Nghiên cứu & Định vị câu chuyện' },
          { number: '02', title: 'Tối ưu hóa nhịp điệu (Pacing & Cues)' },
          { number: '03', title: 'Vật liệu kính mờ & Chiều sâu 6 tầng' },
        ]}
      />
    </AbsoluteFill>
  );
};

/**
 * 34. B-Roll Center Float Card Showcase
 */
export const BrollCenterFloatShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0F19' }}>
      <CenterFloatCard
        startFrame={5}
        durationInFrames={110}
        title="THƯ VIỆN B-ROLL ĐỒ HỌA"
        caption="Tự động bám nhịp và làm nổi bật tiêu điểm hình ảnh"
        width={760}
      />
    </AbsoluteFill>
  );
};

/**
 * 35. B-Roll Fade-In Captions Showcase
 */
export const BrollFadeInCaptionsShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0F19' }}>
      <FadeInCaptions
        topOffset={900}
        chunks={[
          {
            start_frame: 5,
            end_frame: 110,
            words: [
              { text: 'Mỗi', start_frame: 10, end_frame: 20 },
              { text: 'khung', start_frame: 21, end_frame: 32 },
              { text: 'hình', start_frame: 33, end_frame: 45 },
              { text: 'đều', start_frame: 46, end_frame: 55 },
              { text: 'mang', start_frame: 56, end_frame: 68 },
              { text: 'Ý NGHĨA', start_frame: 69, end_frame: 95, isKeyword: true },
              { text: 'riêng', start_frame: 96, end_frame: 110 },
            ],
          },
        ]}
      />
    </AbsoluteFill>
  );
};

/**
 * 37. Motion Build App Showcase (Monochromatic Wireframe Dashboard)
 */
export const MotionBuildAppShowcase: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0F172A',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ transform: 'scale(1.15)' }}>
        <MotionBuildApp
          durationInFrames={120}
          url="localhost:3000"
          themeColor="#0071E3"
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 38. Standard & Commerce Landing Page Wireframes Showcase
 */
export const StandardLandingShowcase: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#FAF8F5', alignItems: 'center', justifyContent: 'center' }}>
    <StandardLandingCard scale={1.08} />
  </AbsoluteFill>
);

export const CommerceLandingShowcase: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#FAF8F5', alignItems: 'center', justifyContent: 'center' }}>
    <CommerceLandingCard scale={1.08} />
  </AbsoluteFill>
);

export const DistractionClutterCutoutShowcase: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#FAF8F5', alignItems: 'center', justifyContent: 'center' }}>
    <DistractionClutterCutout scale={0.96} />
  </AbsoluteFill>
);

export const AdToPageSyncShowcase: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#FAF8F5', alignItems: 'center', justifyContent: 'center' }}>
    <AdToPageSyncPanel scale={0.94} />
  </AbsoluteFill>
);

export const CompressionShortcutShowcase: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#FAF8F5', alignItems: 'center', justifyContent: 'center' }}>
    <CompressionShortcutTrack scale={0.78} />
  </AbsoluteFill>
);
