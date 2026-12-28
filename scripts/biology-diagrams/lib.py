"""Shared SVG helpers for the BoardPrep ICSE Biology figure diagrams."""
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public/visuals/biology'
FONT = 'Arial, Helvetica, sans-serif'

INK = '#0f172a'
MUTED = '#475569'
LINE = '#334155'


def t(x, y, s, size=17, anchor='start', weight=400, fill=INK, italic=False):
    style = ' font-style="italic"' if italic else ''
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" fill="{fill}"{style}>{escape(s)}</text>')


def rect(x, y, w, h, fill='#ffffff', stroke=LINE, sw=2.5, rx=10, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{extra}/>'


def circle(cx, cy, r, fill='#ffffff', stroke=LINE, sw=2.5, extra=''):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{extra}/>'


def ellipse(cx, cy, rx, ry, fill='#ffffff', stroke=LINE, sw=2.5, extra=''):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{extra}/>'


def path(d, fill='none', stroke=LINE, sw=2.5, extra=''):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"{extra}/>'


def line(x1, y1, x2, y2, stroke=LINE, sw=2.5, extra=''):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round"{extra}/>'


def poly(points, fill='#ffffff', stroke=LINE, sw=2.5, extra=''):
    pts = ' '.join(f'{x},{y}' for x, y in points)
    return f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"{extra}/>'


def arr(x1, y1, x2, y2, stroke=LINE, sw=3):
    return line(x1, y1, x2, y2, stroke, sw, ' marker-end="url(#arrow)"')


def arr2(x1, y1, x2, y2, stroke=LINE, sw=3):
    """Double-headed arrow."""
    return line(x1, y1, x2, y2, stroke, sw, ' marker-start="url(#arrow)" marker-end="url(#arrow)"')


def lab(ax, ay, tx, ty, text, anchor='start', size=17, weight=600, fill=INK):
    """Leader line from a structure point (ax, ay) to a label at (tx, ty)."""
    ex = tx - 6 if anchor == 'start' else (tx + 6 if anchor == 'end' else tx)
    px = tx + (4 if anchor == 'start' else (-4 if anchor == 'end' else 0))
    py = ty + (5 if anchor != 'middle' else 0)
    return (line(ax, ay, ex, ty, '#64748b', 1.8) + circle(ax, ay, 3.5, '#334155', '#334155', 1) +
            t(px, py, text, size=size, anchor=anchor, weight=weight, fill=fill))


def wrap(title, desc, elements, width=960, height=600):
    body = '\n'.join(e for e in elements if e)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-labelledby="title desc">
<title id="title">{escape(title)}</title>
<desc id="desc">{escape(desc)}</desc>
<defs>
<marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{LINE}"/></marker>
</defs>
<rect width="{width}" height="{height}" rx="20" fill="#f8fafc"/>
{t(480, 46, title, size=28, anchor='middle', weight=700)}
{body}
</svg>
'''


def save(name, svg):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(svg, encoding='utf-8')
    return name
