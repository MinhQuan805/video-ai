"""Visual Auto-Compositor: Maps transcript semantics to high-impact Remotion motion components.
Generates complete, production-grade Scene TSX files, Captions, and Root composition.
"""
from __future__ import annotations
import re
from pathlib import Path
from typing import Any, Dict, List, Tuple
from pipeline.project import ROOT, data_hash, read_json, write_json, write_text


# Semantic mapping dictionary for automated component selection
COMPONENT_RULES: List[Tuple[str, List[str], Dict[str, Any]]] = [
    (
        "terminal",
        ["terminal", "lệnh", "code", "python", "npm", "git", "bash", "cli", "script", "dòng lệnh", "lập trình"],
        {
            "component": "TerminalSimulator",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5, "width": 860},
            "category": "Terminal & Code",
            "defaultAccent": "dòng lệnh",
        }
    ),
    (
        "phone_notification",
        ["tin nhắn", "thông báo", "notification", "chuông", "điện thoại", "tin nhắn tới", "rung", "báo động", "quá tải"],
        {
            "component": "PhoneNotificationBezel",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5, "vibrateStart": 15, "vibrateEnd": 80},
            "category": "Thông báo dồn dập",
            "defaultAccent": "liên tục",
        }
    ),
    (
        "chat_input",
        ["chat", "prompt", "claude", "gpt", "gemini", "bot", "hỏi", "trả lời", "nhập", "gõ prompt", "ai chat"],
        {
            "component": "ClaudeChatInputBar",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Giao diện AI Chat",
            "defaultAccent": "tức thì",
        }
    ),
    (
        "compare",
        ["so sánh", "đối lập", "bản nháp", "trước sau", "thay đổi", "khác biệt", "v1", "v2", "tối ưu", "loại bỏ"],
        {
            "component": "DraftIterationCompare",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Soạn thảo & So sánh",
            "defaultAccent": "chuẩn xác",
        }
    ),
    (
        "search",
        ["tìm kiếm", "search", "google", "tra cứu", "vị trí", "bản đồ", "quét", "dữ liệu"],
        {
            "component": "GoogleSearchPillBar",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Tìm kiếm thông minh",
            "defaultAccent": "nhanh chóng",
        }
    ),
    (
        "folder",
        ["thư mục", "folder", "dự án", "tập tin", "lưu trữ", "tài liệu", "kho", "quản lý file"],
        {
            "component": "IsometricFolder",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5, "openDelay": 18, "width": 520, "height": 370},
            "category": "Kho lưu trữ tài liệu",
            "defaultAccent": "hợp nhất",
        }
    ),
    (
        "diagram",
        ["kiến trúc", "sơ đồ", "luồng", "hệ thống", "quy trình", "flow", "kết nối", "bản đồ", "mô hình"],
        {
            "component": "ScreenFlowDiagram",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5, "width": 880, "height": 620},
            "category": "Sơ đồ kiến trúc",
            "defaultAccent": "luồng dữ liệu",
        }
    ),
    (
        "store",
        ["ứng dụng", "app", "store", "tải", "cài đặt", "phân phối", "sản phẩm", "giao diện"],
        {
            "component": "AppStoreListingCard",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5, "width": 880, "height": 640},
            "category": "Đóng gói ứng dụng",
            "defaultAccent": "phân phối",
        }
    ),
    (
        "skills",
        ["kỹ năng", "tính năng", "skill", "công cụ", "tool", "bộ kỹ năng", "năng lực", "hệ sinh thái"],
        {
            "component": "ElevenSkillsCard",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5, "width": 880, "height": 620},
            "category": "Bộ kỹ năng tự động",
            "defaultAccent": "toàn diện",
        }
    ),
    (
        "book",
        ["sách", "nghiên cứu", "paper", "deepmind", "báo cáo", "chứng minh", "luận điểm", "tri thức"],
        {
            "component": "OpenBookPortalCard",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Nghiên cứu & Tri thức",
            "defaultAccent": "khoa học",
        }
    ),
    (
        "diagnostic",
        ["máy dò", "detector", "ai detector", "phát hiện", "đo lường", "kiểm tra", "đánh giá", "bẫy"],
        {
            "component": "AiDetectorDiagnosticCard",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Chẩn đoán & Đo lường",
            "defaultAccent": "chính xác",
        }
    ),
    (
        "pricing",
        ["giá", "bảng giá", "chi phí", "gói", "đăng ký", "subscription", "thanh toán", "tiền"],
        {
            "component": "SubscriptionPricingTable",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Mô hình chi phí",
            "defaultAccent": "linh hoạt",
        }
    ),
    (
        "customer",
        ["khách hàng", "hồ sơ", "dossier", "thông tin", "người dùng", "đối tác"],
        {
            "component": "CustomerDossier",
            "importPath": "../../../src/motion-library",
            "props": {"delay": 5},
            "category": "Hồ sơ người dùng",
            "defaultAccent": "tập trung",
        }
    ),
]


def classify_scene(text: str, index: int) -> Dict[str, Any]:
    """Matches text keywords to an optimal motion library component."""
    lower = text.casefold()
    
    # Extract simple punchy title words
    words = text.strip().split()
    clean_words = [w.strip(" ,.!?;:\"'") for w in words if len(w.strip(" ,.!?;:\"'")) > 1]
    
    main_text = " ".join(clean_words[:4]) if clean_words else f"Phân cảnh {index + 1}"
    accent_text = clean_words[-1] if clean_words else "tự động"
    
    for rule_id, keywords, config in COMPONENT_RULES:
        if any(kw in lower for kw in keywords):
            return {
                "ruleId": rule_id,
                "component": config["component"],
                "importPath": config["importPath"],
                "props": config["props"],
                "category": config["category"],
                "mainText": main_text,
                "accentText": config.get("defaultAccent", accent_text),
            }
            
    # Default fallback: High-end PaperCard editorial
    return {
        "ruleId": "editorial_card",
        "component": "PaperCard",
        "importPath": "../../../src/motion-library",
        "props": {
            "width": 860,
            "padding": "40px 48px",
            "borderRadius": 28,
            "shadow": "0 24px 60px rgba(26, 24, 22, 0.12)",
        },
        "category": "Điểm nhấn nội dung",
        "mainText": main_text,
        "accentText": accent_text,
    }


def generate_scene_code(scene_num: int, scene_id: str, scene_meta: Dict[str, Any], text: str) -> str:
    """Generates a clean, production-grade Remotion Scene TSX component."""
    comp = scene_meta["component"]
    cat = scene_meta["category"]
    main_text = scene_meta["mainText"].replace('"', '\\"')
    accent_text = scene_meta["accentText"].replace('"', '\\"')
    clean_text = text.strip().replace('"', '\\"')
    
    if comp == "PaperCard":
        return f"""import React from 'react';
import {{ interpolate, spring, useCurrentFrame, useVideoConfig }} from 'remotion';
import { KineticTitleBadge, PaperCard, PaperBackground, COLORS, FONTS, SPRING_PRESETS } from '@/motion-library';

export const Scene{scene_num:02d}: React.FC = () => {{
  const frame = useCurrentFrame();
  const {{ fps }} = useVideoConfig();

  const entrance = spring({{
    frame: Math.max(0, frame - 5),
    fps,
    config: SPRING_PRESETS.gentle,
  }});

  const cardY = interpolate(entrance, [0, 1], [60, 0]);

  return (
    <div style={{{{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}}}>
      <KineticTitleBadge
        step="{scene_num:02d} FOCUS"
        category="{cat}"
        mainText="{main_text}"
        accentText="{accent_text}"
        delay={{0}}
        style={{{{ position: 'absolute', top: 200, zIndex: 10 }}}}
      />

      <div style={{{{ transform: `translateY(${{cardY + 80}}px)`, opacity: entrance, width: 880 }}}}>
        <PaperCard
          width="100%"
          padding="48px 56px"
          borderRadius={{28}}
          backgroundColor="#FFFFFF"
          borderColor="rgba(26, 24, 22, 0.12)"
          shadow="0 24px 64px rgba(26, 24, 22, 0.12)"
        >
          <div style={{{{ display: 'flex', flexDirection: 'column', gap: 20 }}}}>
            <div style={{{{ display: 'flex', alignItems: 'center', gap: 14 }}}}>
              <span style={{{{ fontSize: 18, fontWeight: 700, letterSpacing: '0.12em', color: COLORS.accent, textTransform: 'uppercase' }}}}>
                LUẬN ĐIỂM CỐT LÕI
              </span>
            </div>
            <p style={{{{ fontFamily: FONTS.serif, fontSize: 38, lineHeight: 1.45, color: COLORS.text, margin: 0, fontWeight: 600 }}}}>
              "{clean_text}"
            </p>
          </div>
        </PaperCard>
      </div>
    </div>
  );
}};
"""

    return f"""import React from 'react';
import {{ interpolate, spring, useCurrentFrame, useVideoConfig }} from 'remotion';
import {{ KineticTitleBadge, {comp}, SPRING_PRESETS }} from '@/motion-library';

export const Scene{scene_num:02d}: React.FC = () => {{
  const frame = useCurrentFrame();
  const {{ fps }} = useVideoConfig();

  const entrance = spring({{
    frame: Math.max(0, frame - 4),
    fps,
    config: SPRING_PRESETS.snappy,
  }});

  const compY = interpolate(entrance, [0, 1], [50, 0]);

  return (
    <div style={{{{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}}}>
      <KineticTitleBadge
        step="{scene_num:02d} METAPHOR"
        category="{cat}"
        mainText="{main_text}"
        accentText="{accent_text}"
        delay={{0}}
        style={{{{ position: 'absolute', top: 180, zIndex: 10 }}}}
      />

      <div style={{{{ transform: `translateY(${{compY + 70}}px)`, opacity: entrance, zIndex: 5 }}}}>
        <{comp} delay={{4}} />
      </div>
    </div>
  );
}};
"""


def generate_captions_component(phrases: List[Dict[str, Any]], fps: int = 30) -> str:
    """Generates a high-performance karaoke word-timed captions component."""
    return f"""import React from 'react';
import {{ useCurrentFrame }} from 'remotion';
import captionsData from '../edit/captions.json';

interface CaptionWord {{
  id?: string;
  text: string;
  startMs: number;
  endMs: number;
}}

interface CaptionPhrase {{
  id: string;
  text: string;
  startMs: number;
  endMs: number;
  words?: CaptionWord[];
}}

export const AutoCaptions: React.FC = () => {{
  const frame = useCurrentFrame();
  const currentMs = (frame / {fps}) * 1000;

  const phrases = (captionsData as any).phrases as CaptionPhrase[];
  const activePhrase = phrases.find((p) => currentMs >= p.startMs && currentMs <= p.endMs + 200);

  if (!activePhrase) return null;

  return (
    <div
      style={{{{
        position: 'absolute',
        bottom: 220,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 920,
        textAlign: 'center',
        zIndex: 40,
        pointerEvents: 'none',
      }}}}
    >
      <div
        style={{{{
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 12px',
          padding: '16px 28px',
          backgroundColor: 'rgba(26, 24, 22, 0.88)',
          backdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.28)',
        }}}}
      >
        {{activePhrase.words && activePhrase.words.length > 0 ? (
          activePhrase.words.map((w, idx) => {{
            const isSpoken = currentMs >= w.startMs;
            const isCurrent = currentMs >= w.startMs && currentMs <= w.endMs + 100;

            return (
              <span
                key={{idx}}
                style={{{{
                  fontSize: 34,
                  fontWeight: 800,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  color: isCurrent ? '#FFE135' : isSpoken ? '#FFFFFF' : 'rgba(255, 255, 255, 0.45)',
                  transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                  transition: 'transform 0.08s ease, color 0.08s ease',
                  letterSpacing: '-0.01em',
                }}}}
              >
                {{w.text}}
              </span>
            );
          }})
        ) : (
          <span
            style={{{{
              fontSize: 34,
              fontWeight: 800,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              color: '#FFFFFF',
            }}}}
          >
            {{activePhrase.text}}
          </span>
        )}}
      </div>
    </div>
  );
}};
"""


def generate_root_composition(project_name: str, scenes: List[Dict[str, Any]], fps: int = 30) -> str:
    """Generates the main index.tsx Composition tying together background, scenes, audio, and captions."""
    imports = []
    sequences = []
    
    for idx, sc in enumerate(scenes):
        num = idx + 1
        name = f"Scene{num:02d}"
        imports.append(f"import {{ {name} }} from './scenes/{name}';")
        
        start_frame = int(round(sc["startMs"] * fps / 1000.0))
        end_frame = int(round(sc["endMs"] * fps / 1000.0))
        duration = max(1, end_frame - start_frame)
        
        sequences.append(
            f'      <Sequence from={{{start_frame}}} durationInFrames={{{duration}}} name="Scene {num}: {sc.get("visualRationale", f"Cảnh {num}")}">\n'
            f'        <{name} />\n'
            f'      </Sequence>'
        )
        
    imports_str = "\n".join(imports)
    sequences_str = "\n\n".join(sequences)

    return f"""import React from 'react';
import {{ AbsoluteFill, Audio, Sequence, staticFile }} from 'remotion';
import {{ PaperBackground }} from '@/motion-library';
import {{ AutoCaptions }} from './AutoCaptions';
{imports_str}

export const {project_name}Video: React.FC = () => {{
  return (
    <AbsoluteFill style={{{{ backgroundColor: '#F4EFE6' }}}}>
      <PaperBackground />

{sequences_str}

      <AutoCaptions />
    </AbsoluteFill>
  );
}};
"""


def synthesize(project_dir: Path, force: bool = False) -> Dict[str, Any]:
    """Auto-synthesizes scene components, captions, and composition from timeline."""
    scenes_file = project_dir / "edit/scenes.json"
    timeline_file = project_dir / "edit/timeline.json"
    config_file = project_dir / "project.json"
    
    if not timeline_file.exists() or not scenes_file.exists():
        raise FileNotFoundError("Missing timeline.json or scenes.json. Run 'pipeline/cli.py prepare' first.")
        
    config = read_json(config_file) if config_file.exists() else {}
    fps = config.get("fps", 30)
    timeline = read_json(timeline_file)
    scenes_data = read_json(scenes_file)
    
    scenes = scenes_data.get("scenes", [])
    if not scenes:
        raise ValueError("No scenes found in scenes.json to synthesize")
        
    anchors = timeline.get("anchors", [])
    anchor_map = {a["id"]: a for a in anchors}
    
    src_dir = project_dir / "src"
    scenes_dir = src_dir / "scenes"
    scenes_dir.mkdir(parents=True, exist_ok=True)
    
    authored_scenes = []
    
    for idx, sc in enumerate(scenes):
        num = idx + 1
        scene_id = sc.get("id", f"scene-{idx:03d}")
        
        # Aggregate text from anchors
        texts = []
        for a_id in sc.get("anchorIds", []):
            if a_id in anchor_map:
                texts.append(anchor_map[a_id].get("text", ""))
        combined_text = " ".join(texts) if texts else f"Nội dung phân cảnh {num}"
        
        meta = classify_scene(combined_text, idx)
        sc["visualRationale"] = f"{meta['category']} ({meta['component']})"
        sc["primaryAction"] = f"Entrance: {meta['component']} with kinetic title"
        sc["componentPath"] = f"src/scenes/Scene{num:02d}.tsx"
        sc["status"] = "authored"
        sc["design"] = {
            "concept": meta["category"],
            "silhouette": meta["component"],
            "material": "paper",
            "layout": "centered-stacked",
            "choreography": "spring-stagger",
        }
        authored_scenes.append(sc)
        
        # Write Scene component
        scene_code = generate_scene_code(num, scene_id, meta, combined_text)
        write_text(scenes_dir / f"Scene{num:02d}.tsx", scene_code)
        
    # Write Captions component
    captions_code = generate_captions_component(anchors, fps=fps)
    write_text(src_dir / "AutoCaptions.tsx", captions_code)
    
    # Write Composition index.tsx
    # Generate clean camel-cased PascalCase project identifier
    slug = config.get("projectId", project_dir.name)
    clean_pascal = "".join(part.capitalize() for part in re.split(r"[-_]+", slug) if part)
    comp_code = generate_root_composition(clean_pascal, authored_scenes, fps=fps)
    write_text(src_dir / "index.tsx", comp_code)
    
    # Update scenes.json with authored status
    scenes_data["scenes"] = authored_scenes
    scenes_data["status"] = "authored"
    write_json(scenes_file, scenes_data)
    
    # Update project.json state
    if config_file.exists():
        config["state"] = "IMPLEMENTED"
        write_json(config_file, config)
        
    return {
        "status": "SYNTHESIZED",
        "sceneCount": len(authored_scenes),
        "srcDirectory": str(src_dir),
        "compositionName": f"{clean_pascal}Video",
    }
