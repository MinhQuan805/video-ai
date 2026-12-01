import re
from pathlib import Path

path = Path("videos/b-roll/2026/2026-11-19/src/BRollVideo1119.tsx")
content = path.read_text(encoding="utf-8")
broll_section = content.split("2. STEP INTRO TITLES")[0]

pattern = r'<Sequence\s+from=\{(\d+)\}\s+durationInFrames=\{(\d+)\}\s+name="([^"]+)"'
matches = re.findall(pattern, broll_section)

curr = 0
has_gap = False
for s_str, d_str, name in matches:
    s = int(s_str)
    d = int(d_str)
    e = s + d
    if s != curr:
        print(f"❌ GAP of {s - curr} frames between {curr} and {s} before '{name}'!")
        has_gap = True
    else:
        print(f"✅ {s:4d} -> {e:4d} ({d:3d}f): {name}")
    curr = e

print(f"Final covered frame: {curr}")
if not has_gap:
    print("🎉 ZERO GAPS! Timeline is continuous from 0 to", curr)
