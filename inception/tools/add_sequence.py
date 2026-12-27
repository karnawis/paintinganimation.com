"""Turn a folder of scans into a numbered, web-sized sequence.

    pip install Pillow
    python tools/add_sequence.py "path/to/scans" 07-heart/object --width 800

Files are taken in name order and saved as paintings/07-heart/object/01.webp, 02.webp ...
Transparency is kept. The originals are never changed.
"""
import argparse
from pathlib import Path
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("target", help="for example 07-heart/object")
parser.add_argument("--width", type=int, default=1200, help="largest width in pixels (default 1200)")
parser.add_argument("--quality", type=int, default=82)
args = parser.parse_args()

scans = sorted(p for p in args.source.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".tif", ".tiff"})
if not scans:
    raise SystemExit(f"No images found in {args.source}")
out = Path(__file__).resolve().parent.parent / "paintings" / args.target
if out.exists() and any(out.iterdir()):
    raise SystemExit(f"{out} already has files in it. Pick a new name or empty it first.")
out.mkdir(parents=True, exist_ok=True)

sizes = set()
for number, scan in enumerate(scans, 1):
    image = Image.open(scan)
    sizes.add(image.size)
    image = image.convert("RGBA" if "A" in image.mode or "transparency" in image.info else "RGB")
    if image.width > args.width:
        image = image.resize((args.width, round(image.height * args.width / image.width)), Image.LANCZOS)
    image.save(out / f"{number:02d}.webp", quality=args.quality, method=5)

total = sum(f.stat().st_size for f in out.iterdir()) // 1024
print(f"{len(scans)} frames, {total} KB -> paintings/{args.target}")
if len(sizes) > 1:
    print("Warning: the scans are different sizes, so the painting may jump between frames.", sorted(sizes))
