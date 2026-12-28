"""Render the biology figure SVGs to PNG previews for visual QA."""
import sys
from pathlib import Path
from resvg_py import svg_to_bytes
import matplotlib

FONT_DIR = Path(matplotlib.get_data_path()) / 'fonts/ttf'
FONT_FILES = [str(FONT_DIR / name) for name in ['DejaVuSans.ttf', 'DejaVuSans-Bold.ttf', 'DejaVuSans-Oblique.ttf', 'DejaVuSans-BoldOblique.ttf']]

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'public/visuals/biology'
OUT = ROOT / 'artifacts/bio-diagrams'
OUT.mkdir(parents=True, exist_ok=True)
names = sys.argv[1:] or sorted(p.name for p in SRC.glob('*.svg'))
for name in names:
    svg = (SRC / name).read_text(encoding='utf-8')
    png = svg_to_bytes(svg_string=svg, width=960, font_files=FONT_FILES, sans_serif_family='DejaVu Sans', font_family='DejaVu Sans')
    (OUT / (name[:-4] + '.png')).write_bytes(bytes(png))
print('rendered', len(names))
