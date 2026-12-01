import json
from pathlib import Path

REPLACEMENTS = {
    "AI em": "AI",
    "Mary Lane": "Maryland",
    "Google Diploma": "Google DeepMind",
    "thuộc toán phương tắt": "thuật toán phân tách",
    "thuộc toán": "thuật toán",
    "phương tắt": "phân tách",
    "chuẩn sát": "chính xác",
    "Giữ liệu": "Dữ liệu",
    "từ vận": "từ vựng",
    "dèn bài": "dàn bài",
    "xa đè": "sa đà",
    "tốt tung tục": "tuốt tuồn tuột",
    "ai nọc": "ai đọc",
    "con cụ": "công cụ",
    "gió vân tây": "dấu vân tay",
    "claw": "Claude",
    "cao chào": "cao trào",
    "Chét GPT": "ChatGPT",
    "phân cạnh": "phân cảnh",
    "tại ngoại hình": "tả ngoại hình",
    "thự xoai": "thử xoá",
    "dâu vết những bí": "dấu vết nhận diện",
    "xoai dấu cách nối dài": "xoá dấu gạch nối dài",
    "bàn bước": "bạn bớt",
    "bước AI": "bớt AI",
    "chúc nào": "chút nào",
    "Dù trên": "Dựa trên",
    "giành riêng": "dành riêng",
    "bàn chỉ": "bạn chỉ",
    "emotion": "/human",
    "chỉ lại": "chỉnh lại",
    "sử": "sửa",
    "sáng được dẫn": "sẵn đường dẫn",
    "giải nghiệm": "trải nghiệm"
}

def clean_text(text):
    for old, new in REPLACEMENTS.items():
        text = text.replace(old, new)
        text = text.replace(old.lower(), new)
        text = text.replace(old.capitalize(), new)
    return text

def main():
    base_dir = Path("videos/paper/2026/2026-11-16")
    cap_path = base_dir / "captions.json"
    
    with open(cap_path, "r", encoding="utf-8") as f:
        phrases = json.load(f)
        
    for p in phrases:
        p["text"] = clean_text(p["text"])
        for w in p.get("words", []):
            w["text"] = clean_text(w["text"])
            
    # Save back
    with open(cap_path, "w", encoding="utf-8") as f:
        json.dump(phrases, f, ensure_ascii=False, indent=2)
        
    src_cap_dir = base_dir / "src"
    src_cap_dir.mkdir(parents=True, exist_ok=True)
    with open(src_cap_dir / "captions.json", "w", encoding="utf-8") as f:
        json.dump(phrases, f, ensure_ascii=False, indent=2)
        
    print(f"Cleaned {len(phrases)} phrases in captions.json successfully.")

if __name__ == "__main__":
    main()
