"""Crop a review candidate. Promote the selected image to render-assets manually."""
import argparse
from pathlib import Path
from PIL import Image

PROJECT = Path(__file__).resolve().parents[1]
ROOT = PROJECT.parents[2]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bottom", type=int, default=775)
    args = parser.parse_args()
    with Image.open(PROJECT / "render-assets" / "github_table_scraped.png") as source:
        if not 0 < args.bottom <= source.height:
            parser.error(f"--bottom must be between 1 and {source.height}")
        target = ROOT / "temp/2026-11-04/tech-explainer/reference" / f"github-table-{args.bottom}.png"
        target.parent.mkdir(parents=True, exist_ok=True)
        source.crop((0, 0, source.width, args.bottom)).save(target)
    print(target)

if __name__ == "__main__":
    main()
