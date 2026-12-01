import json
from pathlib import Path

WORD_MAP = {
    "AI em": "AI",
    "toán": "toán",
    "phương": "phân",
    "tắt": "tách",
    "thuộc": "thuật",
    "chuẩn": "chính",
    "sát": "xác",
    "Giữ": "Dữ",
    "giữ": "dữ",
    "vận": "vựng",
    "dèn": "dàn",
    "xa": "sa",
    "đè": "đà",
    "tốt": "tuốt",
    "tung": "tuồn",
    "tục": "tuột",
    "nọc": "đọc",
    "con": "công", # in "công cụ"
    "cụ": "cụ",
    "gió": "dấu",
    "vân": "vân",
    "tây": "tay",
    "claw": "Claude",
    "Claw": "Claude",
    "cao": "cao",
    "chào": "trào",
    "Chét": "ChatGPT",
    "phân": "phân",
    "cạnh": "cảnh",
    "tại": "tả", # in "mải mê tả ngoại hình"
    "thự": "thử",
    "xoai": "xoá",
    "dâu": "dấu",
    "bước": "bớt",
    "chúc": "chút",
    "Dù": "Dựa",
    "dù": "dựa",
    "giành": "dành",
    "bàn": "bạn",
    "emotion": "/human",
    "chỉ": "chỉnh", # in "chỉnh lại"
    "sử": "sửa",
    "sáng": "sẵn",
    "giải": "trải", # in "trải nghiệm"
}

def main():
    cap_path = Path("videos/paper/2026/2026-11-16/src/captions.json")
    with open(cap_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    for item in data:
        # Clean words
        words = item.get("words", [])
        for w in words:
            txt = w["text"].strip()
            if txt in WORD_MAP:
                w["text"] = WORD_MAP[txt]
            elif txt.lower() in WORD_MAP:
                w["text"] = WORD_MAP[txt.lower()]
        item["text"] = " ".join(w["text"] for w in words)

    with open(cap_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    with open("videos/paper/2026/2026-11-16/captions.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print("Accurately fixed all word mappings in captions.json!")

if __name__ == "__main__":
    main()
