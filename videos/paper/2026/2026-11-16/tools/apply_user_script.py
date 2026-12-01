import json
from pathlib import Path

PHRASE_FIXES = {
    0: ("Đây là cách", ["Đây", "là", "cách"]),
    1: ("AI xây", ["AI", "xây"]),
    2: ("dựng một bài", ["dựng", "một", "bài"]),
    3: ("viết, và đây", ["viết,", "và", "đây"]),
    4: ("là cách con", ["là", "cách", "con"]),
    5: ("người thực sự", ["người", "thực", "sự"]),
    6: ("viết.", ["viết."]),
    7: ("Các chuyên gia", ["Các", "chuyên", "gia"]),
    8: ("tại Đại học", ["tại", "Đại", "học"]),
    9: ("Maryland và", ["Maryland", "và"]),
    10: ("Google DeepMind vừa", ["Google", "DeepMind", "vừa"]),
    11: ("tìm ra thuật", ["tìm", "ra", "thuật"]),
    12: ("toán phân tách", ["toán", "phân", "tách"]),
    13: ("hai kiểu viết", ["hai", "kiểu", "viết"]),
    14: ("này với tỷ", ["này", "với", "tỷ"]),
    15: ("lệ chuẩn xác", ["lệ", "chuẩn", "xác"]),
    16: ("lên tới 93", ["lên", "tới", "93"]),
    17: ("%", ["%"]),
    18: ("Dữ liệu từ", ["Dữ", "liệu", "từ"]),
    19: ("hơn 61.000", ["hơn", "61.000"]),
    20: ("tác phẩm cho", ["tác", "phẩm", "cho"]),
    21: ("thấy: sự khác", ["thấy:", "sự", "khác"]),
    22: ("biệt không đến", ["biệt", "không", "đến"]),
    23: ("từ từ vựng,", ["từ", "từ", "vựng,"]),
    24: ("mà nằm ở", ["mà", "nằm", "ở"]),
    25: ("tư duy dàn", ["tư", "duy", "dàn"]),
    26: ("bài.", ["bài."]),
    27: ("Có đến 77%", ["Có", "đến", "77%"]),
    28: ("bài viết từ", ["bài", "viết", "từ"]),
    29: ("AI bị sa", ["AI", "bị", "sa"]),
    30: ("đà vào việc", ["đà", "vào", "việc"]),
    31: ("giải thích lan", ["giải", "thích", "lan"]),
    32: ("man, cao hơn", ["man,", "cao", "hơn"]),
    33: ("hẳn mức 52%", ["hẳn", "mức", "52%"]),
    34: ("của con", ["của", "con"]),
    35: ("người.", ["người."]),
    36: ("AI luôn sợ", ["AI", "luôn", "sợ"]),
    37: ("bạn không hiểu", ["bạn", "không", "hiểu"]),
    38: ("hết ý, thành", ["hết", "ý,", "thành"]),
    39: ("ra nó giải", ["ra", "nó", "giải"]),
    40: ("thích tuốt tuột", ["thích", "tuốt", "tuột"]),
    41: ("mọi thứ,", ["mọi", "thứ,"]),
    42: ("kể cả những", ["kể", "cả", "những"]),
    43: ("thứ ai đọc", ["thứ", "ai", "đọc"]),
    44: ("cũng tự ngầm", ["cũng", "tự", "ngầm"]),
    45: ("hiểu được.", ["hiểu", "được."]),
    46: ("Mỗi công cụ", ["Mỗi", "công", "cụ"]),
    47: ("AI cũng để", ["AI", "cũng", "để"]),
    48: ("lại một dấu", ["lại", "một", "\"dấu"]),
    49: ("vân tay riêng.", ["vân", "tay\"", "riêng."]),
    50: ("Claude", ["Claude"]),
    51: ("viết truyện khá", ["viết", "truyện", "khá"]),
    52: ("đều đều, hiếm", ["đều", "đều,", "hiếm"]),
    53: ("khi có cao", ["khi", "có", "cao"]),
    54: ("trào.", ["trào."]),
    55: ("ChatGPT thì", ["ChatGPT", "thì"]),
    56: ("hay lạm dụng", ["hay", "lạm", "dụng"]),
    57: ("các phân cảnh", ["các", "phân", "cảnh"]),
    58: ("trong mơ. Còn", ["trong", "mơ.", "Còn"]),
    59: ("Gemini lại mải", ["Gemini", "lại", "mải"]),
    60: ("mê tả ngoại", ["mê", "tả", "ngoại"]),
    61: ("hình nhân vật", ["hình", "nhân", "vật"]),
    62: ("mà quên mất", ["mà", "quên", "mất"]),
    63: ("mục tiêu thực", ["mục", "tiêu", "thực"]),
    64: ("sự của họ.", ["sự", "của", "họ."]),
    65: ("Bất ngờ hơn", ["Bất", "ngờ", "hơn"]),
    66: ("cả, khi nhóm", ["cả,", "khi", "nhóm"]),
    67: ("nghiên cứu thử", ["nghiên", "cứu", "thử"]),
    68: ("xóa sạch các", ["xóa", "sạch", "các"]),
    69: ("dấu hiệu nhận", ["dấu", "hiệu", "nhận"]),
    70: ("biết AI thông", ["biết", "AI", "thông"]),
    71: ("thường,", ["thường,"]),
    72: ("tỷ lệ bị", ["tỷ", "lệ", "bị"]),
    73: ("phát hiện vẫn", ["phát", "hiện", "vẫn"]),
    74: ("gần như giữ", ["gần", "như", "giữ"]),
    75: ("nguyên. Nên là,", ["nguyên.", "Nên", "là,"]),
    76: ("việc chăm chăm", ["việc", "chăm", "chăm"]),
    77: ("xóa dấu gạch", ["xóa", "dấu", "gạch"]),
    78: ("nối dài chẳng", ["nối", "dài", "chẳng"]),
    79: ("giúp văn phong", ["giúp", "văn", "phong"]),
    80: ("của bạn bớt AI", ["của", "bạn", "bớt", "AI"]),
    81: ("đi chút nào", ["đi", "chút", "nào"]),
    82: ("đâu.", ["đâu."]),
    83: ("Dựa trên nghiên", ["Dựa", "trên", "nghiên"]),
    84: ("cứu đó, mình", ["cứu", "đó,", "mình"]),
    85: ("đã tạo ra", ["đã", "tạo", "ra"]),
    86: ("một skill dành", ["một", "skill", "dành"]),
    87: ("riêng cho Claude.", ["riêng", "cho", "Claude."]),
    88: ("Lần tới muốn", ["Lần", "tới", "muốn"]),
    89: ("Claude viết tự", ["Claude", "viết", "tự"]),
    90: ("nhiên như người,", ["nhiên", "như", "người,"]),
    91: ("bạn chỉ việc", ["bạn", "chỉ", "việc"]),
    92: ("gõ thêm /emotion", ["gõ", "thêm", "/emotion"]),
    93: ("trước yêu cầu.", ["trước", "yêu", "cầu."]),
    94: ("Công cụ này", ["Công", "cụ", "này"]),
    95: ("sẽ chỉnh lại", ["sẽ", "chỉnh", "lại"]),
    96: ("tận gốc cách", ["tận", "gốc", "cách"]),
    97: ("dựng bài chứ", ["dựng", "bài", "chứ"]),
    98: ("không chỉ sửa", ["không", "chỉ", "sửa"]),
    99: ("câu chữ bên", ["câu", "chữ", "bên"]),
    100: ("ngoài.", ["ngoài."]),
    101: ("Mình để sẵn", ["Mình", "để", "sẵn"]),
    102: ("đường dẫn ở", ["đường", "dẫn", "ở"]),
    103: ("bio cho bạn", ["bio", "cho", "bạn"]),
    104: ("nào cần trải", ["nào", "cần", "trải"]),
    105: ("nghiệm nha.", ["nghiệm", "nha."]),
}

def main():
    cap_path = Path("videos/paper/2026/2026-11-16/src/captions.json")
    with open(cap_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    for i, item in enumerate(data):
        if i in PHRASE_FIXES:
            new_text, new_words = PHRASE_FIXES[i]
            item["text"] = new_text
            old_words = item.get("words", [])
            
            # Map words cleanly
            if len(new_words) == len(old_words):
                for nw, ow in zip(new_words, old_words):
                    ow["text"] = nw
            elif len(new_words) < len(old_words):
                # e.g. "AI em xây" (3) -> "AI xây" (2)
                # distribute the timing
                total_start = old_words[0]["start_frame"]
                total_end = old_words[-1]["end_frame"]
                span = (total_end - total_start) / len(new_words)
                new_list = []
                for k, nw in enumerate(new_words):
                    sf = int(total_start + k * span)
                    ef = int(total_start + (k + 1) * span) if k < len(new_words) - 1 else total_end
                    new_list.append({
                        "text": nw,
                        "start_frame": sf,
                        "end_frame": ef,
                        "start": sf / 30.0,
                        "end": ef / 30.0
                    })
                item["words"] = new_list
            else:
                # new_words > old_words
                total_start = old_words[0]["start_frame"]
                total_end = old_words[-1]["end_frame"]
                span = (total_end - total_start) / len(new_words)
                new_list = []
                for k, nw in enumerate(new_words):
                    sf = int(total_start + k * span)
                    ef = int(total_start + (k + 1) * span) if k < len(new_words) - 1 else total_end
                    new_list.append({
                        "text": nw,
                        "start_frame": sf,
                        "end_frame": ef,
                        "start": sf / 30.0,
                        "end": ef / 30.0
                    })
                item["words"] = new_list

    with open(cap_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    with open("videos/paper/2026/2026-11-16/captions.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print("Successfully mapped and updated all 106 phrases to exact user script!")

if __name__ == "__main__":
    main()
