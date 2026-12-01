import { TechExplainerReplicaVideo } from "./explainer/2026/2026-11-05/src";
import { TechExplainerGoogleMapsVideo } from "./explainer/2026/2026-11-06/src";
import { ScrapeGraphAiVideo } from "./explainer/2026/2026-11-04/src";
import { DarwinVideo } from "./vox/2026/2026-10-24/src";
import { RankingVideo } from "./ranking/2026/2026-10-23/src";
import { CrmRankingVideo } from "./ranking/2026/2026-10-25/src";
import { PaperVideo1026 } from "./paper/2026/2026-10-26/src";
import { PaperVideo0311 } from "./paper/2026/2026-11-03/src";
import { PaperVideo1116 } from "./paper/2026/2026-11-16/src";
import { BRollVideo1117 } from "./b-roll/2026/2026-11-17/src";
import { BRollVideo1119 } from "./b-roll/2026/2026-11-19/src";
import { VideoProjectConfig } from "../src/types";

/**
 * Danh mục đăng ký các dự án video độc lập trong hệ thống.
 * Mã cảnh và tài nguyên của mỗi video nằm trong project tương ứng dưới videos/<category>/<năm>/<ngày>.
 */
export const videoProjects: Record<string, VideoProjectConfig> = {
  "b-roll-2026-11-19": {
    id: "b-roll-2026-11-19",
    title: "5 Bước Tự Làm App Cùng AI Khi Chưa Biết Code",
    durationInFrames: 1451,
    fps: 30,
    width: 1080,
    height: 1920,
    component: BRollVideo1119,
  },
  "b-roll-2026-11-17": {
    id: "b-roll-2026-11-17",
    title: "5 Lời Khuyên Lập Trình Ước Mình Biết Từ Năm 18 Tuổi",
    durationInFrames: 1906,
    fps: 30,
    width: 1080,
    height: 1920,
    component: BRollVideo1117,
  },
  "paper-2026-11-16": {
    id: "paper-2026-11-16",
    title: "Vượt qua bẫy AI Detector: Giữ hồn văn phong con người",
    durationInFrames: 2091,
    fps: 30,
    width: 1080,
    height: 1920,
    component: PaperVideo1116,
  },
  "explainer-2026-11-06": {
    id: "explainer-2026-11-06",
    title: "Google Maps Scraper Kit: Quét khách hàng tiềm năng với Claude",
    durationInFrames: 1056,
    fps: 30,
    width: 1080,
    height: 1920,
    component: TechExplainerGoogleMapsVideo,
  },
  "explainer-2026-11-05": {
    id: "explainer-2026-11-05",
    title: "Nhân bản bất kỳ ứng dụng nào với Claude Code và Replica",
    durationInFrames: 1417,
    fps: 30,
    width: 1080,
    height: 1920,
    component: TechExplainerReplicaVideo,
  },
  "explainer-2026-11-04": {
    id: "explainer-2026-11-04",
    title: "ScrapeGraphAI: Cào mọi dữ liệu Internet không tốn phí",
    durationInFrames: 971,
    fps: 30,
    width: 1080,
    height: 1920,
    component: ScrapeGraphAiVideo,
  },
  "paper-2026-11-03": {
    id: "paper-2026-11-03",
    title: "1 Khách Hàng 1 Hồ Sơ: Thảnh thơi nghỉ ngơi",
    durationInFrames: 1322,
    fps: 30,
    width: 1080,
    height: 1920,
    component: PaperVideo0311,
  },
  "paper-2026-10-26": {
    id: "paper-2026-10-26",
    title: "Tự tạo AI Agent chỉ với 4 bước (Paper Editorial)",
    durationInFrames: 1565,
    fps: 30,
    width: 1080,
    height: 1920,
    component: PaperVideo1026,
  },
  "ranking-2026-10-25": {
    id: "ranking-2026-10-25",
    title: "Xếp hạng CRM dành cho doanh nghiệp",
    durationInFrames: 1600,
    fps: 30,
    width: 1080,
    height: 1920,
    component: CrmRankingVideo,
  },
  "ranking-2026-10-23": {
    id: "ranking-2026-10-23",
    title: "Top công cụ AI 2026",
    durationInFrames: 1200,
    fps: 30,
    width: 1080,
    height: 1920,
    component: RankingVideo,
  },
  "vox-2026-10-24": {
    id: "vox-2026-10-24",
    title: "Hành trình thuyết tiến hóa của Darwin",
    durationInFrames: 900,
    fps: 30,
    width: 1080,
    height: 1920,
    component: DarwinVideo,
  },
};

/**
 * Lấy dự án video đang hoạt động mặc định.
 */
export const getActiveVideo = (): VideoProjectConfig => {
  return videoProjects["b-roll-2026-11-17"];
};
