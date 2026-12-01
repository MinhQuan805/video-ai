import json
from pathlib import Path

def generate_chunks():
    captions_path = Path("videos/b-roll/2026/2026-11-17/src/captions.json")
    data = json.load(open(captions_path, encoding="utf-8"))
    
    words = []
    for c in data:
        for w in c["words"]:
            words.append(w)

    n = len(words)
    dp = [-1e9] * (n + 1)
    parent = [-1] * (n + 1)
    dp[0] = 0

    for i in range(n):
        if dp[i] < -1e8:
            continue
        # Only allow 2 or 3 words (rarely 4 if required)
        for sz in [2, 3, 4]:
            j = i + sz
            if j > n:
                continue
            chunk = words[i:j]
            last_word = chunk[-1]["text"]
            has_period = any(p in last_word for p in [".", "!", "?"])
            has_comma = any(p in last_word for p in [",", ";", ":"])
            gap = 0
            if j < n:
                gap = words[j]["start_frame"] - chunk[-1]["end_frame"]
                next_word = words[j]["text"]
                is_number = any(num in next_word for num in ["Một,", "Hai,", "Ba,", "Bốn,", "Năm,"])
            else:
                is_number = False
                
            score = 0
            if sz == 3: score += 10 # slightly prefer 3 words
            if sz == 4: score -= 80 # strong penalty for 4 words per user request
            if has_period: score += 100
            if has_comma: score += 60
            if gap >= 8: score += 50
            if is_number: score += 140
            for w_mid in chunk[:-1]:
                if any(p in w_mid["text"] for p in [".", "!", "?", ",", ";"]):
                    score -= 200
            
            if dp[i] + score > dp[j]:
                dp[j] = dp[i] + score
                parent[j] = i

    chunks_idx = []
    curr = n
    while curr > 0:
        p = parent[curr]
        chunks_idx.append((p, curr))
        curr = p
    chunks_idx.reverse()

    clean_chunks = [words[p:c] for p, c in chunks_idx]
    
    final_chunks = []
    for i, c in enumerate(clean_chunks):
        start_f = c[0]["start_frame"]
        end_f = c[-1]["end_frame"]
        
        # Extend end_f up to next chunk start_f if gap is small (< 10 frames), else +4 frames
        if i < len(clean_chunks) - 1:
            next_start = clean_chunks[i+1][0]["start_frame"]
            if next_start > end_f:
                if next_start - end_f <= 10:
                    end_f = next_start
                else:
                    end_f = end_f + 4
            else:
                end_f = max(end_f, next_start)
        else:
            end_f = end_f + 6
            
        final_chunks.append({
            "text": " ".join([w["text"] for w in c]),
            "start_frame": start_f,
            "end_frame": end_f,
            "words": c
        })

    sizes = [len(c["words"]) for c in final_chunks]
    print(f"Total chunks: {len(final_chunks)}")
    print("Sizes distribution (all 2-3 words):", {s: sizes.count(s) for s in sorted(set(sizes))})

    # Save to captions.json
    captions_path.write_text(json.dumps(final_chunks, ensure_ascii=False, indent=2), encoding="utf-8")

    # Update timing.txt
    timing_lines = [f"{c['start_frame']:04d}-{c['end_frame']:04d}: {c['text']}" for c in final_chunks]
    Path("videos/b-roll/2026/2026-11-17/timing.txt").write_text("\n".join(timing_lines) + "\n", encoding="utf-8")
    print("Successfully updated captions.json and timing.txt!")

if __name__ == "__main__":
    generate_chunks()
