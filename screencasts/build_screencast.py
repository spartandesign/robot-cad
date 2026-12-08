#!/usr/bin/env python3
"""Build a Model & Make-style Onshape screencast from captured frames.

Usage: build_screencast.py spec.json outdir
spec: {"name": "rc1-onshape-frame", "label": "Module 1 · Build a drivetrain frame",
       "frames": [{"img": "frames/m1/01.jpg", "badge": "1 · New document",
                   "caption": "...", "mark": [x, y] | null, "box": [x0,y0,x1,y1] | null}]}
Coordinates in "mark"/"box" are in the 800-px-wide capture frame.
Writes <name>.mp4, <name>.vtt, <name>-poster.jpg, <name>-transcript.txt.
"""
import json, os, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 720
NAVY = (27, 42, 74)
ORANGE = (232, 119, 46)
WHITE = (255, 255, 255)
FONT_DIR = "/usr/share/fonts/opentype/inter"
F_CAP = ImageFont.truetype(f"{FONT_DIR}/Inter-SemiBold.otf", 26)
F_BADGE = ImageFont.truetype(f"{FONT_DIR}/Inter-Bold.otf", 19)
F_LABEL = ImageFont.truetype(f"{FONT_DIR}/Inter-Bold.otf", 17)


def wrap(draw, text, font, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=font) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


IMG_W = 1056          # screen area; the band below holds badge, label and caption
BAND = 108


def render(fr, label, base):
    src = Image.open(os.path.join(base, fr["img"])).convert("RGB")
    s = IMG_W / src.width
    ih = min(round(src.height * s), H - BAND)
    img = src.resize((IMG_W, round(src.height * s)), Image.LANCZOS).crop((0, 0, IMG_W, ih))
    canvas = Image.new("RGB", (W, H), NAVY)
    ox = (W - IMG_W) // 2
    canvas.paste(img, (ox, 0))
    d = ImageDraw.Draw(canvas, "RGBA")
    # annotation on the screen: ring and/or box
    if fr.get("box"):
        x0, y0, x1, y1 = [v * s for v in fr["box"]]
        d.rounded_rectangle([ox + x0 - 3, y0 - 3, ox + x1 + 3, y1 + 3], radius=9,
                            outline=ORANGE + (255,), width=5)
    if fr.get("mark"):
        x, y = ox + fr["mark"][0] * s, fr["mark"][1] * s
        for r, a in ((32, 80), (24, 255)):
            d.ellipse([x - r, y - r, x + r, y + r], outline=ORANGE + (a,), width=5)
    # band: step badge (left), lesson label (right), caption (center)
    by = ih + 10
    bw = d.textlength(fr["badge"], font=F_BADGE) + 26
    d.rounded_rectangle([ox, by, ox + bw, by + 30], radius=6, fill=ORANGE)
    d.text((ox + 13, by + 4), fr["badge"], font=F_BADGE, fill=WHITE)
    lw = d.textlength(label, font=F_LABEL)
    d.text((ox + IMG_W - lw, by + 6), label, font=F_LABEL, fill=(190, 202, 225))
    lines = wrap(d, fr["caption"], F_CAP, IMG_W - 40)
    lh = 33
    y = by + 36 + (2 - len(lines)) * lh / 2 if len(lines) <= 2 else by + 34
    for ln in lines:
        tw = d.textlength(ln, font=F_CAP)
        d.text(((W - tw) / 2, y), ln, font=F_CAP, fill=WHITE)
        y += lh
    return canvas


def dur(text):
    return max(3.6, round(len(text.split()) / 2.6 + 1.4, 2))


def ts(t):
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h):02d}:{int(m):02d}:{s:06.3f}"


def main(spec_path, outdir):
    spec = json.load(open(spec_path))
    base = os.path.dirname(os.path.abspath(spec_path))
    name, label = spec["name"], spec["label"]
    work = os.path.join(outdir, name + "_frames")
    os.makedirs(work, exist_ok=True)
    concat, vtt, t = [], ["WEBVTT", ""], 0.0
    for i, fr in enumerate(spec["frames"]):
        p = os.path.join(work, f"{i:02d}.png")
        render(fr, label, base).save(p)
        d = fr.get("dur") or dur(fr["caption"])
        concat += [f"file '{p}'", f"duration {d}"]
        vtt += [f"{ts(t + 0.3)} --> {ts(t + d - 0.2)}", fr["caption"], ""]
        t += d
    concat.append(f"file '{p}'")
    lst = os.path.join(work, "list.txt")
    open(lst, "w").write("\n".join(concat) + "\n")
    mp4 = os.path.join(outdir, name + ".mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst,
                    "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast",
                    "-crf", "23", "-tune", "stillimage", "-movflags", "+faststart", mp4], check=True)
    open(os.path.join(outdir, name + ".vtt"), "w").write("\n".join(vtt))
    poster = spec.get("poster", 0)
    Image.open(os.path.join(work, f"{poster:02d}.png")).convert("RGB").save(
        os.path.join(outdir, name + "-poster.jpg"), quality=85)
    open(os.path.join(outdir, name + "-transcript.txt"), "w").write(
        " ".join(f["caption"] for f in spec["frames"]))
    print(f"{name}: {len(spec['frames'])} frames, {t:.1f}s")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
