#!/usr/bin/env python3
"""Prepare the media the README and the site need for new entries.

For every work in data/videos.json that data/media.json does not know yet, this
  - reads three stills from the video and keeps the most legible one,
  - adds it to docs/reel.webp, the atlas behind the reel on the site,
  - saves it to docs/stills/ only when the post's own poster is blank or black,
  - records the poster's size and a representative colour.

Needs ffmpeg and Pillow. Then run scripts/build.py.
"""
import argparse, colorsys, json, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageChops, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parent.parent
MEDIA, ATLAS, STILLS = ROOT / "data/media.json", ROOT / "docs/reel.webp", ROOT / "docs/stills"
CELL, COLS, POINTS = (240, 135), 16, (22, 48, 74)


def score(im):
    im = im.convert("RGB").resize((96, 54))
    r, g, b = im.split()
    light = ImageStat.Stat(im.convert("L"))
    mean, spread = light.mean[0], light.stddev[0]
    rg, yb = (ImageStat.Stat(ImageChops.difference(c, g)) for c in (r, b))
    colour = rg.mean[0] + yb.mean[0] + rg.stddev[0] + yb.stddev[0]
    value = spread + 0.45 * colour - 2.2 * (max(0, 38 - mean) + max(0, mean - 215))
    return value, mean < 34 or mean > 225 or spread < 18


def colour(im):
    small = im.convert("RGB").resize((64, 36)).quantize(8)
    pal, best = small.getpalette(), None
    for n, i in small.getcolors():
        rgb = pal[i * 3:i * 3 + 3]
        _, s, v = colorsys.rgb_to_hsv(*(c / 255 for c in rgb))
        w = n ** 0.5 * (0.15 + s * v)
        if best is None or w > best[0]:
            best = w, rgb
    return "#%02x%02x%02x" % tuple(best[1])


def fetch(work, cache):
    slug, poster = work["slug"], cache / f"{work['slug']}.jpg"
    if not poster.exists():
        subprocess.run(["curl", "-sfL", "--retry", "3", "-o", poster, work["poster_url"]], check=True)
    for p in POINTS:
        out = cache / f"{slug}@{p}.jpg"
        for _ in range(3):
            if out.exists() and out.stat().st_size:
                break
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{work['duration_seconds'] * p / 100:.1f}",
                            "-i", work["video_url"], "-frames:v", "1", "-vf", "scale=960:-2", "-q:v", "3", out])
    first = Image.open(poster)
    stills = [Image.open(cache / f"{slug}@{p}.jpg") for p in POINTS]
    best = max(stills, key=lambda im: score(im)[0])
    (value, dull), top = score(first), score(best)[0]
    if dull and top > value + 5:
        still = best.convert("RGB")
        still.thumbnail((720, 720))
        still.save(STILLS / f"{slug}.webp", quality=74, method=6)
    else:
        dull = False
    cell = ImageOps.fit(best if top > value else first, CELL, Image.LANCZOS).convert("RGB")
    return slug, cell, {"w": first.width, "h": first.height, "colour": colour(cell), "still": dull}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", type=Path, help="folder that keeps downloaded frames between runs")
    args = ap.parse_args()
    works = json.loads((ROOT / "data/videos.json").read_text())
    known = json.loads(MEDIA.read_text()) if MEDIA.exists() else {}
    STILLS.mkdir(parents=True, exist_ok=True)
    cells = {}
    if known:
        old = Image.open(ATLAS).convert("RGB")
        for slug, m in known.items():
            x, y = m["cell"] % COLS * CELL[0], m["cell"] // COLS * CELL[1]
            cells[slug] = old.crop((x, y, x + CELL[0], y + CELL[1]))
    with tempfile.TemporaryDirectory() as tmp:
        cache = args.cache or Path(tmp)
        new = [w for w in works if w["slug"] not in known]
        with ThreadPoolExecutor(8) as pool:
            for slug, cell, m in pool.map(lambda w: fetch(w, cache), new):
                cells[slug], known[slug] = cell, m
    if not new:
        return print("Nothing new.")
    media = {}
    atlas = Image.new("RGB", (COLS * CELL[0], -(-len(works) // COLS) * CELL[1]))
    for i, w in enumerate(works):
        media[w["slug"]] = {**known[w["slug"]], "cell": i}
        atlas.paste(cells[w["slug"]], (i % COLS * CELL[0], i // COLS * CELL[1]))
    atlas.save(ATLAS, quality=70, method=6)
    MEDIA.write_text("{\n" + ",\n".join(f'  "{k}": {json.dumps(v)}' for k, v in media.items()) + "\n}\n")
    print(f"Added {len(new)} works.")


if __name__ == "__main__":
    main()
