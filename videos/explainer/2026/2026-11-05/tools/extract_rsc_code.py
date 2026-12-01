from pathlib import Path
import re

content = Path('videos/tech-explainer/2026-11-5/tools/remotionui_rsc.txt').read_text(encoding='utf-8')

# Search for code blocks or Terminal definitions
# Look for ``` or "code" or "Terminal"
print("Total length:", len(content))

# Look for patterns like export const Terminal or function Terminal or interface TerminalProps
matches = re.findall(r'(?:export\s+const\s+Terminal|interface\s+TerminalProps|const\s+Terminal).*?(?:export|\Z)', content, re.DOTALL)
print(f"Found {len(matches)} matches for Terminal")
for idx, m in enumerate(matches):
    print(f"=== MATCH {idx} ===")
    print(m[:800])

# Also extract any typescript/tsx code snippets inside the RSC stream
snippets = re.findall(r'(\"code\"|\"source\"|\"raw\"):\s*\"(.*?)\"', content)
print(f"Found {len(snippets)} snippets")
for k, s in snippets:
    if 'Terminal' in s or 'terminal' in s or 'useCurrentFrame' in s:
        # Unescape json string
        s_unescaped = s.encode().decode('unicode_escape')
        print(f"=== SNIPPET ({k}) ===")
        print(s_unescaped[:1500])
        print("...\n")
        Path('videos/tech-explainer/2026-11-5/tools/extracted_terminal_code.tsx').write_text(s_unescaped, encoding='utf-8')
