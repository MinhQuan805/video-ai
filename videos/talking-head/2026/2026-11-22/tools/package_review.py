"""Package the current source version and measured QA; never invoke a renderer."""
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import json

P = Path(__file__).resolve().parents[1]
ROOT = P.parents[3]

def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def main():
    t = json.loads((P / 'edit/timeline.json').read_text(encoding='utf-8'))
    qa = json.loads((P / 'qa/static.json').read_text(encoding='utf-8'))
    if qa['status'] != 'pass' or qa['version'] != t['version']:
        raise RuntimeError('Current version has not passed source QA')
    previous = json.loads((P / 'project.json').read_text(encoding='utf-8'))
    paper = t['version'].startswith('paper-remocn-')
    brief = t['style'].get('creativeBrief', 'edit/creative-brief-v3.md' if paper else 'edit/creative-brief-v2.md')
    active = list(dict.fromkeys(c for s in sum(t['hooks'].values(), []) + t['bodyScenes'] for c in s['components']))
    if (P / 'approval.md').exists() and previous['version'] != t['version']:
        old = P / 'snapshots' / previous['version'] / 'approval.md'
        if not old.exists():
            old.write_text((P / 'approval.md').read_text(encoding='utf-8'), encoding='utf-8')
    manifest = {**previous, 'version': t['version'], 'status': 'READY_FOR_REVIEW', 'updatedAt': datetime.now(timezone.utc).isoformat(), 'hashes': qa['hashes'], 'feedback': t.get('feedback', []), 'creativeBrief': brief, 'palette': {'paper': '#F4EFE6', 'ink': '#1A1816', 'accent': '#C6532A'} if paper else {'white': '#FFFFFF', 'orange': '#F47B45'}, 'renderApproval': {'approved': False, 'renderStarted': False, 'required': 'Explicit approval of the current project/version'}, 'qa': {'typeScript': 'pass', 'lint': 'pass: authored composition and scene modules', 'timelineFontGeometryAudio': 'pass: source and measured-input checks', 'bundle': 'Studio hot rebuild completed; no renderer', 'pixels': 'pending', 'playback': 'pending', 'listening': 'pending'}}
    save(P / 'project.json', manifest)
    save(P / 'snapshots' / t['version'] / 'manifest.json', manifest)
    used = ['message-bubble', 'use-message-bubble-transition', 'popover', 'input', 'use-input-transition', 'search-reveal', 'simulated-cursor', 'skeleton-block', 'progress', 'use-progress-transition']
    if not paper:
        save(P / 'analysis/remocn-usage-v2.json', [{'component': name, 'path': f'src/components/remocn/{name}.tsx' if (ROOT / f'src/components/remocn/{name}.tsx').exists() else f'src/components/remocn/{name}.ts', 'role': 'direct installed-source import'} for name in used])
    rows = '\n'.join(f"| {name} | {variant['durationInFrames']/30:.2f}s | `talking-head-2026-11-22-{name}` |" for name, variant in t['variants'].items())
    packet = f'''# {t['version']} — chờ xem và góp ý

Project: talking-head/2026/2026-11-22. Studio: http://localhost:3100

| Bản | Tổng thời lượng | Composition |
| --- | ---: | --- |
{rows}

Trắng #FFFFFF + cam #F47B45. Cam dùng cho thương hiệu, trích dẫn, lựa chọn và quan hệ nhân quả. Không card nền trắng. Hai bản dùng chung phần thân.

Các thay đổi chính:

- Hai hook có prompt, kết quả tìm kiếm và câu trả lời AI cụ thể thay cho icon/nhãn đơn lẻ.
- Nguồn nội dung đi vào AI, rồi sinh câu trả lời. Các công cụ ChatGPT/Gemini/Google AI là các lựa chọn, không hợp nhất ba công cụ thành một.
- Thương hiệu nằm trong answer; [1] nối về nguồn; thương hiệu được chọn trong shortlist. Đây là minh họa khái niệm, không phải capture hay bằng chứng một công cụ thật đã đề xuất doanh nghiệp.
- Đoạn kiểm tra hiển thị trường lĩnh vực và câu trả lời có thương hiệu/source. Đoạn chốt giữ Google + AI song song.

Đã kiểm TypeScript, ESLint cho code tự viết, timeline, font tiếng Việt và kích thước chữ từ font local. Studio đã rebuild source. Không đổi timing, raw, âm thanh hay phụ đề. Audio QA tái dùng phép đo input còn nguyên hash, gain 0.83.

Chưa tạo frame/video composition mới. Pixel QA, playback liên tục và nghe kiểm tra còn pending. Chưa xuất MP4. Theo quy tắc dự án, cần duyệt rõ project và version {t['version']} trước render.

Chi tiết cảnh: edit/creative-brief-v2.md. Hash: snapshots/{t['version']}/manifest.json.
'''
    if paper:
        packet = f'''# {t['version']} — paper + full remocn scenes

Project: talking-head/2026/2026-11-22. Studio: http://localhost:3100

| Bản | Tổng thời lượng | Composition |
| --- | ---: | --- |
{rows}

Palette paper: nền #F4EFE6, bề mặt #FAF8F5, mực #1A1816, cam đất #C6532A. Inter + serif editorial local có tiếng Việt.

Các scene remocn hiện dùng: {', '.join(active)}. Giữ layout/choreography, chỉnh palette, copy, font và nhịp theo lời. Các đoạn trùng cơ chế đã được thay; đối chiếu tại qa/variety.json nếu có.

Vùng graphic {t['style']['stage']['width']}×{t['style']['stage']['height']} ở x={t['style']['stage']['x']}, y={t['style']['stage']['y']}, giữ tỷ lệ 1280×720. Background hiện tại: {t['style']['background']}; offset người nói: {t['style'].get('speakerTranslateY',0)}px. Không có card trắng bao toàn graphic.

Không thay raw hoặc timing. Analytics không hiển thị số liệu doanh thu/tăng trưởng/visitor/KPI mẫu. Đây là minh họa khái niệm, không phải kết quả đo thương hiệu thật.

Đã kiểm TypeScript, lint code tự viết, timing, font và asset local. Chưa render composition; pixel QA, playback và nghe kiểm tra còn pending. Cần duyệt rõ project/version trước khi xuất MP4.

Chi tiết cảnh: {brief}. Audit lựa chọn: analysis/component-audit-v3.md. Hash: snapshots/{t['version']}/manifest.json.
'''
    (P / 'approval.md').write_text(packet, encoding='utf-8')
    print(t['version'], 'READY_FOR_REVIEW; render not started')

if __name__ == '__main__':
    main()
