import os
import sys
import subprocess
from pathlib import Path

def main():
    repo_root = Path(".").resolve()
    
    # Set TEMP and TMP to local workspace drive to prevent disk space issues on C:
    sys_temp = (repo_root / 'temp' / '_system' / 'temp').resolve()
    sys_temp.mkdir(parents=True, exist_ok=True)
    os.environ['TEMP'] = str(sys_temp)
    os.environ['TMP'] = str(sys_temp)

    # Output directory according to rule: output/<YYYY-MM>/<YYYY-MM-DD>.mp4
    output_dir = repo_root / 'output' / '2026-11'
    output_dir.mkdir(parents=True, exist_ok=True)
    output_file = output_dir / '2026-11-19.mp4'

    cmd = [
        'npx', 'remotion', 'render',
        'src/index.ts',
        'b-roll-2026-11-19',
        str(output_file),
        '--gl=angle',
        '--concurrency=2',
        '--port=3350'
    ]

    print(f"Bắt đầu xuất video b-roll-2026-11-19 sang {output_file}...")
    sys.stdout.flush()
    result = subprocess.run(cmd, env=os.environ, shell=True)
    if result.returncode != 0:
        print(f"Xuất video thất bại với mã lỗi {result.returncode}", file=sys.stderr)
        sys.exit(result.returncode)
    print(f"Xuất video thành công: {output_file}")

if __name__ == '__main__':
    main()
