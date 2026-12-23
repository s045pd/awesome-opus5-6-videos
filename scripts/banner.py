#!/usr/bin/env python3
"""Render assets/reel.webp (README banner) and docs/og.jpg (link preview).

The reel opens on eight of the picks in turn and plays about two seconds of each.
Run it when the total running time changes. Needs ffmpeg and Pillow.
"""
import json, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FPS, HOLD, MOVE = 12, 20, 6  # frames each clip stays open, frames to move on
CELL, COLS = (240, 135), 16
CLIPS = ["claudeai-949001", "claudeai-251836", "chetaslua-733481", "studio-yebisu-382474",
         "chetaslua-275008", "leo-elory-984366", "higgsfield-ai-230497", "localhost-4173-019751"]
INK, DIM, ROOM = "#f3f2ef", "#b4b3af", (17, 20, 22)

data = json.loads((ROOT / "docs/works.json").read_text(encoding="utf-8"))
works, starts = data["works"], {p["slug"]: p["start"] for p in data["picks"]}
index = {w["id"]: i for i, w in enumerate(works)}
total = sum(w["s"] for w in works)
atlas = Image.open(ROOT / "docs/reel.webp").convert("RGB")
cells = [atlas.crop((w["i"] % COLS * CELL[0], w["i"] // COLS * CELL[1], (w["i"] % COLS + 1) * CELL[0], (w["i"] // COLS + 1) * CELL[1])) for w in works]
HEAD = f"{total // 3600} hours {total % 3600 // 60} minutes of video, written as code"


def font(name, size, weight):
    f = ImageFont.truetype(str(ROOT / f"docs/fonts/{name}.woff2"), size)
    f.set_variation_by_axes([weight])
    return f


def fit(text, name, weight, width):
    size = 200
    while font(name, size, weight).getlength(text) > width:
        size -= 2
    return font(name, size, weight)


def clip(slug, size, tmp):
    w, out = works[index[slug]], Path(tmp) / slug
    out.mkdir()
    subprocess.run(["ffmpeg", "-v", "error", "-ss", str(starts[slug]), "-i", w["v"], "-frames:v", str(HOLD + 2 * MOVE),
                    "-vf", f"fps={FPS},scale={size[0]}:{size[1]}:force_original_aspect_ratio=increase,crop={size[0]}:{size[1]}",
                    "-q:v", "3", str(out / "%03d.jpg")], check=True)
    return [Image.open(p).convert("RGB") for p in sorted(out.iterdir())]


def scene(size, reel, opened, wide):
    """opened maps a work's index to (how far open 0..1, picture)."""
    W, H = size
    top, height = reel
    im = Image.new("RGB", size, ROOM)
    rest, x = W - wide * sum(o for o, _ in opened.values()), 0.0
    for i, w in enumerate(works):
        o, pic = opened.get(i, (0, None))
        width = w["s"] / total * rest + o * wide
        a, b = round(x), round(x + width)
        x += width
        if b <= a:
            continue
        src = pic or cells[i]
        part = min(1, (b - a) / height * src.height / src.width)
        cw = src.width * part
        ch = min(src.height, cw * height / (b - a))
        box = ((src.width - cw) / 2, (src.height - ch) / 2, (src.width + cw) / 2, (src.height + ch) / 2)
        im.paste(src.resize((b - a, height), Image.LANCZOS if pic else Image.BILINEAR, box=box), (a, top))
    return im


def banner(tmp):
    W, H, pad, top, height = 1280, 520, 28, 124, 340
    wide = round(height * 16 / 9)
    head, small = fit(HEAD, "sofia-sans-extra-condensed", 800, W - 2 * pad), font("sofia-sans", 25, 500)
    with ThreadPoolExecutor(8) as pool:
        clips = list(pool.map(lambda s: clip(s, (wide, height), tmp), CLIPS))
    frames = []
    for n, slug in enumerate(CLIPS):
        after = CLIPS[(n + 1) % len(CLIPS)]
        for f in range(HOLD + MOVE):
            t = max(0, f - HOLD + 1) / MOVE
            t = t * t * (3 - 2 * t)
            opened = {index[slug]: (1 - t, clips[n][min(f + MOVE, len(clips[n]) - 1)])}
            if t:
                opened[index[after]] = (t, clips[(n + 1) % len(CLIPS)][f - HOLD])
            im = scene((W, H), (top, height), opened, wide)
            d = ImageDraw.Draw(im)
            d.text((pad, 62), HEAD, font=head, fill=INK, anchor="lm")
            w = works[index[after if t > .5 else slug]]
            d.text((pad, 491), f"{w['t']} · @{w['a']}", font=small, fill=INK, anchor="lm")
            d.text((W - pad, 491), f"{len(works)} works", font=small, fill=DIM, anchor="rm")
            frames.append(im)
    (ROOT / "assets").mkdir(exist_ok=True)
    frames[0].save(ROOT / "assets/reel.webp", save_all=True, append_images=frames[1:], duration=round(1000 / FPS), loop=0, quality=52, method=4)


def preview():
    W, H = 1200, 630
    a = f"{total // 3600} hours {total % 3600 // 60} minutes of video,"
    head = fit(a, "sofia-sans-extra-condensed", 800, 820)
    slug = CLIPS[5]
    poster = subprocess.run(["curl", "-sfL", works[index[slug]]["p"]], check=True, capture_output=True).stdout
    with tempfile.NamedTemporaryFile(suffix=".jpg") as f:
        f.write(poster); f.flush()
        im = scene((W, H), (290, 340), {index[slug]: (1, Image.open(f.name).convert("RGB"))}, 604)
    d = ImageDraw.Draw(im)
    d.text((44, 92), a, font=head, fill=INK, anchor="lm")
    d.text((44, 92 + head.size * .95), "written as code", font=head, fill=INK, anchor="lm")
    d.text((W - 44, 92 + head.size * .95), f"{len(works)} works made with Claude Opus 5.6", font=font("sofia-sans", 29, 500), fill=DIM, anchor="rm")
    im.save(ROOT / "docs/og.jpg", quality=86)


with tempfile.TemporaryDirectory() as tmp:
    banner(tmp)
preview()
