import os
import subprocess
import sys
from pathlib import Path

def main():
    repo_root = Path(".").resolve()
    base_dir = Path("videos/paper/2026/2026-11-16").resolve()
    
    # Point TEMP and TMP to Drive D (81GB+ free) to prevent ENOSPC on C:
    sys_temp = (repo_root / 'temp' / '_system' / 'temp').resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ['TEMP'] = str(sys_temp)
    os.environ['TMP'] = str(sys_temp)
    
    output_dir = repo_root / 'output' / '2026-11'
    output_dir.mkdir(parents=True, exist_ok=True)
    final_output = output_dir / '2026-11-16.mp4'

    cmd = [
        'npx', 'remotion', 'render',
        'src/index.ts',
        'paper-2026-11-16',
        str(final_output),
        '--port=3058',
        '--gl=angle',
        '--concurrency=2'
    ]

    print(f"Starting render to {final_output} on port 3058...")
    result = subprocess.run(cmd, shell=True)
    if result.returncode != 0:
        print(f"Render failed with returncode {result.returncode}", file=sys.stderr)
        sys.exit(result.returncode)
    print(f"Render completed successfully: {final_output}")

if __name__ == '__main__':
    main()
