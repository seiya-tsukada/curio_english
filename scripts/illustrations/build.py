"""Regenerates every category illustration as a hand-drawn-style SVG.

Run from the repo root:  python3 scripts/illustrations/build.py
Covers go to public/images/<category>.svg, the rest to public/images/variants/<category>-N.svg.
The shared look (wobbly ink, offset colour fills, paper grain) lives in style.py.
"""
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from style import svg  # noqa: E402
import drawings_samples, drawings_space_tech, drawings_history_world, drawings_business_psychology, drawings_sports_pop_quotes  # noqa: E402

DRAWINGS = {**drawings_samples.D, **drawings_space_tech.D, **drawings_history_world.D, **drawings_business_psychology.D, **drawings_sports_pop_quotes.D}
IMAGES = HERE.parent.parent / "public" / "images"

for name, (bg, fill, ink, seed) in DRAWINGS.items():
    target = IMAGES / "variants" / f"{name}.svg" if name[-2] == "-" else IMAGES / f"{name}.svg"
    target.write_text(svg(bg, fill, ink, seed))
print(f"wrote {len(DRAWINGS)} illustrations")
