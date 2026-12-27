"""Turn a folder of scans into a numbered, web-sized sequence.

    pip install Pillow

    Swap the photos of a segment:
        python inception/tools/add_sequence.py "path/to/scans" bean/object --replace

    Start a new segment:
        python inception/tools/add_sequence.py "path/to/scans" heart/object

Files are taken in name order and saved as paintings/<segment>/object/01.webp, 02.webp ...
Transparency is kept, your scans are never changed, and the count in scenes.js is updated.
"""
import argparse
import re
from pathlib import Path
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("target", help="for example bean/object or bean/background")
parser.add_argument("--width", type=int, default=1200, help="largest width in pixels (default 1200)")
parser.add_argument("--replace", action="store_true", help="swap out the photos already there")
parser.add_argument("--quality", type=int, default=82)
args = parser.parse_args()

scans = sorted(p for p in args.source.iterdir() if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".tif", ".tiff"})
if not scans:
    raise SystemExit(f"No images found in {args.source}")
if not re.fullmatch(r"[\w-]+/(background|object)", args.target):
    raise SystemExit("The target should look like bean/object or bean/background")
root = Path(__file__).resolve().parent.parent
out = root / "paintings" / args.target
if args.source.resolve() == out.resolve():
    raise SystemExit("The scans folder and the target are the same folder.")
old = list(out.glob("*.webp")) if out.exists() else []
if old and not args.replace:
    raise SystemExit(f"{args.target} already has {len(old)} photos. Add --replace to swap them.")
out.mkdir(parents=True, exist_ok=True)

sizes, frames = set(), []
for number, scan in enumerate(scans, 1):
    image = Image.open(scan)
    sizes.add(image.size)
    image = image.convert("RGBA" if "A" in image.mode or "transparency" in image.info else "RGB")
    if image.width > args.width:
        image = image.resize((args.width, round(image.height * args.width / image.width)), Image.LANCZOS)
    frames.append(image)

# Every scan opened correctly, so it is safe to swap
for photo in old:
    photo.unlink()
for number, image in enumerate(frames, 1):
    image.save(out / f"{number:02d}.webp", quality=args.quality, method=5)

total = sum(f.stat().st_size for f in out.iterdir()) // 1024
print(f"{len(scans)} frames, {total} KB -> paintings/{args.target}")
config = root / "scenes.js"
text = config.read_text(encoding="utf-8")
text, found = re.subn(rf'(folder: "{re.escape(args.target)}", count: )\d+', rf"\g<1>{len(scans)}", text)
if found:
    config.write_text(text, encoding="utf-8")
    print(f"scenes.js: count set to {len(scans)}")
else:
    print(f'Now add this to scenes.js:  {{ folder: "{args.target}", count: {len(scans)} }}')
if len(sizes) > 1:
    print("Warning: the scans are different sizes, so the painting may jump between frames.", sorted(sizes))
