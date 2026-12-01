import os
import sys
import subprocess
from pathlib import Path

def main():
    repo_root = Path(".").resolve()
    sys_temp = (repo_root / 'temp' / '_system' / 'temp').resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ['TEMP'] = str(sys_temp)
    os.environ['TMP'] = str(sys_temp)

    output_dir = repo_root / 'output' / '2026-11'
    output_dir.mkdir(parents=True, exist_ok=True)
    output_file = output_dir / '2026-11-22.mp4'

    cmd = [
        'npx', 'remotion', 'render',
        'src/index.ts',
        'b-roll-2026-11-22',
        str(output_file),
        '--gl=angle',
        '--port=3344'
    ]

    print(f"Rendering b-roll-2026-11-22 to {output_file}...")
    sys.stdout.flush()
    result = subprocess.run(cmd, env=os.environ, shell=True, check=True)
    print(f"Render completed with code {result.returncode}")

if __name__ == '__main__':
    main()
