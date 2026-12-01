"""Generate 2 YouTube 1280x720 thumbnails for long-2026-12-26 into output/long/2026-11/26."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[5]
OUT_DIR = ROOT / "output" / "long" / "2026-11" / "26"
OUT_DIR.mkdir(parents=True, exist_ok=True)

RAW_PATH = ROOT / "temp" / "2026-11-26" / "thumb" / "speaker_raw.png"
FONT_PATH = ROOT / "fonts" / "Montserrat.ttf"

WHITE = (255, 255, 255, 255)
PAPER = (244, 239, 230, 255)
BG_PAPER = (250, 248, 245, 255)
INK = (26, 24, 22, 255)
ACCENT = (216, 118, 85, 255)
ACCENT_SOFT = (253, 242, 238, 255)


def load_font(size: int) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(FONT_PATH), size)
    try:
        f.set_variation_by_axes([900])
    except Exception:
        pass
    return f


def paste_speaker(canvas: Image.Image, cutout: Image.Image, x_center: int = 1015, top_y: int = 55) -> None:
    target_h = 720 - top_y
    scale = target_h / cutout.height
    new_w = int(cutout.width * scale)
    sp = cutout.resize((new_w, target_h), Image.Resampling.LANCZOS)
    x = x_center - new_w // 2
    # Soft drop shadow behind speaker
    shadow = Image.new("RGBA", sp.size, (0, 0, 0, 0))
    alpha = sp.split()[3]
    shadow.paste((20, 18, 16, 110), mask=alpha)
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    canvas.alpha_composite(shadow, (x - 10, top_y + 6))
    canvas.alpha_composite(sp, (x, top_y))


def draw_rounded_card(draw: ImageDraw.ImageDraw, xy, radius: int, fill, outline=None, width: int = 2) -> None:
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def paste_icon(canvas: Image.Image, rel_path: str, xy: tuple[int, int], size: int) -> None:
    p = ROOT / "public" / "icon" / rel_path
    if not p.exists():
        return
    im = Image.open(p).convert("RGBA")
    im.thumbnail((size, size), Image.Resampling.LANCZOS)
    ox = xy[0] + (size - im.width) // 2
    oy = xy[1] + (size - im.height) // 2
    canvas.alpha_composite(im, (ox, oy))


def make_dark_thumbnail(cutout: Image.Image) -> Path:
    W, H = 1280, 720
    bg = Image.new("RGBA", (W, H), (28, 35, 42, 255))
    draw = ImageDraw.Draw(bg)

    # Subtle studio gradient & warm terracotta glow on left
    for y in range(H):
        t = y / H
        r = int(26 + 18 * t)
        g = int(33 + 22 * t)
        b = int(40 + 24 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([40, 180, 740, 760], fill=(216, 118, 85, 65))
    glow = glow.filter(ImageFilter.GaussianBlur(90))
    bg = Image.alpha_composite(bg, glow)
    draw = ImageDraw.Draw(bg)

    # Top-left App Icon Badge + Bold Headline
    draw_rounded_card(draw, [56, 52, 152, 148], radius=24, fill=ACCENT)
    paste_icon(bg, "odoo.png", (72, 68), 64)

    f_title = load_font(62)
    draw.text((178, 66), "CRM Open Source", font=f_title, fill=WHITE)

    # Hand-drawn white curved arrow pointing down to UI card
    draw.arc([620, 145, 720, 265], start=270, end=70, fill=WHITE, width=5)
    draw.polygon([(666, 268), (684, 250), (656, 246)], fill=WHITE)

    # Main Paper UI Card (Odoo + GitHub + VPS)
    draw_rounded_card(draw, [56, 220, 740, 650], radius=28, fill=WHITE, outline=ACCENT, width=3)
    draw_rounded_card(draw, [56, 220, 740, 294], radius=28, fill=PAPER)
    draw.rectangle([56, 266, 740, 294], fill=PAPER)

    paste_icon(bg, "GitHub.png", (86, 236), 42)
    f_sub = load_font(28)
    draw.text((142, 240), "odoo / odoo", font=f_sub, fill=INK)

    # Pill: $12 / tháng VPS
    draw_rounded_card(draw, [520, 236, 712, 278], radius=20, fill=ACCENT)
    f_pill = load_font(22)
    draw.text((544, 244), "VPS $12/mo", font=f_pill, fill=WHITE)

    # 3 clean rows inside card
    f_row = load_font(28)
    rows = [
        ("odoo.png", "addons / crm", "Open Source"),
        ("docker.png", "docker-compose", "Self-Host"),
        ("digitalocean.png", "VPS Deploy", "Tiết kiệm"),
    ]
    for idx, (ic, name, tag) in enumerate(rows):
        ry = 322 + idx * 102
        draw_rounded_card(draw, [84, ry, 712, ry + 84], radius=18, fill=ACCENT_SOFT if idx == 0 else PAPER, outline=ACCENT if idx == 0 else None, width=2)
        paste_icon(bg, ic, (106, ry + 18), 48)
        draw.text((174, ry + 24), name, font=f_row, fill=INK)
        draw_rounded_card(draw, [508, ry + 20, 690, ry + 64], radius=16, fill=WHITE)
        draw.text((526, ry + 28), tag, font=load_font(20), fill=ACCENT if idx == 0 else INK)

    paste_speaker(bg, cutout, x_center=1015, top_y=55)
    out = OUT_DIR / "thumbnail-dark.png"
    bg.convert("RGB").save(out, quality=95)
    return out


def make_paper_thumbnail(cutout: Image.Image) -> Path:
    W, H = 1280, 720
    bg = Image.new("RGBA", (W, H), BG_PAPER)
    draw = ImageDraw.Draw(bg)

    # Subtle dot grid
    for gx in range(36, W, 36):
        for gy in range(36, H, 36):
            draw.ellipse([gx - 1, gy - 1, gx + 1, gy + 1], fill=(216, 118, 85, 40))

    # Top-left Headline: 30 Ngày vs 5 Phút
    f_title = load_font(70)
    draw.text((58, 56), "30 Ngày", font=f_title, fill=ACCENT)
    draw.text((385, 56), "vs", font=load_font(54), fill=INK)
    draw.text((465, 56), "5 Phút", font=f_title, fill=INK)

    # Accent Pill
    draw_rounded_card(draw, [58, 154, 340, 206], radius=24, fill=ACCENT)
    draw.text((86, 165), "Odoo CRM + VPS", font=load_font(24), fill=WHITE)

    # Card 1 (Left): Build App 30 Ngày
    draw_rounded_card(draw, [58, 245, 400, 645], radius=28, fill=WHITE, outline=(26, 24, 22, 35), width=2)
    draw_rounded_card(draw, [84, 272, 374, 336], radius=16, fill=PAPER)
    draw.text((108, 288), "Tự code: 30 ngày", font=load_font(24), fill=INK)
    paste_icon(bg, "claude-code.png", (170, 385), 110)
    draw_rounded_card(draw, [104, 540, 354, 604], radius=18, fill=ACCENT_SOFT, outline=ACCENT, width=2)
    draw.text((152, 558), "Quá tải CRM", font=load_font(22), fill=ACCENT)

    # Card 2 (Middle-Left): Odoo Open Source
    draw_rounded_card(draw, [426, 245, 768, 645], radius=28, fill=WHITE, outline=ACCENT, width=3)
    draw_rounded_card(draw, [452, 272, 742, 336], radius=16, fill=ACCENT)
    draw.text((488, 288), "Odoo Open Source", font=load_font(24), fill=WHITE)
    paste_icon(bg, "odoo.png", (538, 385), 116)
    draw_rounded_card(draw, [472, 540, 722, 604], radius=18, fill=ACCENT)
    draw.text((518, 558), "VPS $12/tháng", font=load_font(22), fill=WHITE)

    paste_speaker(bg, cutout, x_center=1025, top_y=55)
    out = OUT_DIR / "thumbnail-paper.png"
    bg.convert("RGB").save(out, quality=95)
    return out


def main() -> None:
    raw = Image.open(RAW_PATH).convert("RGBA")
    session = new_session("u2net_human_seg")
    cutout = remove(raw, session=session).convert("RGBA")
    bbox = cutout.getbbox()
    if bbox:
        cutout = cutout.crop(bbox)
    p1 = make_dark_thumbnail(cutout)
    p2 = make_paper_thumbnail(cutout)
    print("THUMBNAILS_CREATED:", p1, p2)


if __name__ == "__main__":
    main()
