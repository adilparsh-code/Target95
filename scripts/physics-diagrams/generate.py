#!/usr/bin/env python3
"""Generate SVG diagrams for ISC Class XI Physics chapters and link them in chapter JSON."""
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/visuals/physics"
CHAPTERS = ROOT / "src/app/data/boardprep/content/isc/class-11/physics/chapters"
FONT = "Arial, Helvetica, sans-serif"
INK = "#0f172a"
BODY = "#475569"
SLATE = "#334155"

MARKERS = {
    "arrow": "#334155",
    "arrow-red": "#b91c1c",
    "arrow-green": "#15803d",
    "arrow-blue": "#1e40af",
    "arrow-amber": "#92400e",
}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def text(x, y, s, size=13, weight=400, fill=BODY, anchor="middle", extra=""):
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-family="{FONT}" '
        f'font-size="{size}" font-weight="{weight}" fill="{fill}"{extra}>{esc(s)}</text>'
    )


def line(x1, y1, x2, y2, color=SLATE, width=2.5, marker=None, dash=None, start=False):
    a = (
        f'x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" '
        f'stroke-width="{width}" stroke-linecap="round"'
    )
    if marker:
        if start:
            a += f' marker-start="url(#{marker})"'
        a += f' marker-end="url(#{marker})"'
    if dash:
        a += f' stroke-dasharray="{dash}"'
    return f"<line {a}/>"


def path(d, stroke=SLATE, width=2.5, fill="none", marker=None, dash=None):
    a = (
        f'd="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" '
        f'stroke-linecap="round" stroke-linejoin="round"'
    )
    if marker:
        a += f' marker-end="url(#{marker})"'
    if dash:
        a += f' stroke-dasharray="{dash}"'
    return f"<path {a}/>"


def rect(x, y, w, h, fill, stroke, rx=12, sw=2, dash=None):
    a = f'x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"'
    if dash:
        a += f' stroke-dasharray="{dash}"'
    return f"<rect {a}/>"


def circle(cx, cy, r, fill, stroke, sw=2, dash=None):
    a = f'cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"'
    if dash:
        a += f' stroke-dasharray="{dash}"'
    return f"<circle {a}/>"


def poly(pts, color, width=3.5):
    d = "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in pts)
    return path(d, color, width)


def build(caption, desc, body):
    title = caption.replace("Figure: ", "", 1)
    defs = ["<defs>"]
    for k, c in MARKERS.items():
        defs.append(
            f'<marker id="{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" '
            f'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>'
        )
    defs.append("</defs>")
    return "\n".join([
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600" role="img" aria-labelledby="title desc">',
        f'<title id="title">{esc(title)}</title>',
        f'<desc id="desc">{esc(desc)}</desc>',
        *defs,
        '<rect width="960" height="600" rx="20" fill="#f8fafc"/>',
        text(480, 46, title, 28, 700, INK),
        text(480, 130, caption, 22, 700, INK),
        body,
        "</svg>",
        "",
    ])


# 1. Physical world and measurement
def d_vernier():
    b = [rect(150, 175, 28, 140, "#cbd5e1", SLATE, rx=4),
         rect(360, 175, 28, 140, "#dbeafe", "#1e40af", rx=4),
         circle(270, 245, 38, "#fef3c7", "#92400e", 2),
         text(270, 162, "external jaw measurement", 13, 600, INK),
         line(270, 170, 270, 203, "#92400e", 2, "arrow-amber"),
         rect(150, 330, 650, 44, "#ffffff", SLATE, rx=2)]
    for i in range(33):
        x = 150 + i * 20
        h = 18 if i % 5 == 0 else 10
        b.append(f'<line x1="{x}" y1="330" x2="{x}" y2="{330 + h}" stroke="{SLATE}" stroke-width="1.5"/>')
    b += [text(620, 310, "main scale reading", 13, 600, "#1e40af"),
          line(620, 318, 620, 334, "#1e40af", 2, "arrow-blue"),
          rect(340, 380, 300, 34, "#dbeafe", "#1e40af", rx=4)]
    for i in range(11):
        x = 340 + i * 30
        b.append(f'<line x1="{x}" y1="380" x2="{x}" y2="398" stroke="#1e40af" stroke-width="1.8"/>')
    b += [f'<line x1="520" y1="376" x2="520" y2="404" stroke="#b91c1c" stroke-width="3"/>',
          text(735, 470, "Vernier coincidence", 13, 600, "#b91c1c"),
          line(694, 462, 526, 400, "#b91c1c", 2, "arrow-red"),
          rect(690, 165, 215, 72, "#fef3c7", "#92400e", rx=10),
          text(797, 193, "least count", 14, 700, "#92400e"),
          text(797, 220, "= 0.01 cm", 15, 700, INK),
          text(480, 548, "Reading = main scale reading + (Vernier coincidence × least count)", 16, 700, INK)]
    return "\n".join(b)


def d_screwgauge():
    b = [rect(80, 245, 62, 130, "#cbd5e1", SLATE, rx=14),
         rect(142, 288, 66, 44, "#94a3b8", SLATE, rx=3),
         rect(258, 294, 62, 32, "#94a3b8", SLATE, rx=3),
         circle(233, 310, 20, "#fef3c7", "#92400e", 2),
         text(233, 232, "wire", 13, 600, "#92400e"),
         line(233, 240, 233, 286, "#92400e", 2, "arrow-amber"),
         rect(320, 280, 280, 60, "#ffffff", SLATE, rx=2),
         line(330, 310, 596, 310, SLATE, 1.5)]
    for i in range(14):
        x = 330 + i * 20
        ln = 20 if i % 2 == 0 else 12
        b.append(f'<line x1="{x}" y1="310" x2="{x}" y2="{310 - ln}" stroke="{SLATE}" stroke-width="1.5"/>')
    b += [rect(600, 240, 220, 140, "#dbeafe", "#1e40af", rx=14)]
    for i in range(9):
        y = 258 + i * 13
        b.append(f'<line x1="600" y1="{y}" x2="622" y2="{y}" stroke="#1e40af" stroke-width="1.8"/>')
    b += [f'<line x1="596" y1="310" x2="628" y2="310" stroke="#b91c1c" stroke-width="3"/>',
          text(765, 200, "head scale coincidence", 13, 600, "#b91c1c"),
          line(710, 214, 630, 304, "#b91c1c", 2, "arrow-red"),
          path("M 630 400 Q 710 442 790 400", "#1e40af", 2.5, marker="arrow-blue"),
          text(710, 464, "thimble rotation", 14, 600, "#1e40af"),
          rect(70, 470, 225, 80, "#fef3c7", "#92400e", rx=10),
          text(182, 502, "least count", 14, 700, "#92400e"),
          text(182, 530, "= 0.001 cm", 15, 700, INK),
          text(420, 540, "pitch scale reading", 13, 600, "#1e40af"),
          line(410, 522, 400, 344, "#1e40af", 2, "arrow-blue"),
          text(610, 578, "Reading = pitch scale reading + (head scale coincidence × least count)", 14, 700, INK)]
    return "\n".join(b)


def d_incline():
    b = [f'<polygon points="160,470 780,470 780,200" fill="#f1f5f9" stroke="{SLATE}" stroke-width="3" stroke-linejoin="round"/>']
    ang = math.atan2(270, 620)
    deg = math.degrees(ang)
    b.append(f'<path d="M 222 470 A 62 62 0 0 0 {160 + 62 * math.cos(ang):.1f} {470 - 62 * math.sin(ang):.1f}" fill="none" stroke="{SLATE}" stroke-width="2"/>')
    b.append(text(236, 452, "θ", 16, 700, INK))
    lx = 460
    ly = 470 - (lx - 160) * math.tan(ang)
    nx, ny = -math.sin(ang), -math.cos(ang)
    cx, cy = lx + 34 * nx, ly + 34 * ny
    b.append(f'<rect x="{cx - 48:.1f}" y="{cy - 30:.1f}" width="96" height="60" rx="5" fill="#dbeafe" stroke="#1e40af" stroke-width="2" transform="rotate({-deg:.1f} {cx:.1f} {cy:.1f})"/>')
    L = 140
    wx, wy = cx, cy + L
    b.append(line(cx, cy, wx, wy, "#b91c1c", 3, "arrow-red"))
    Ls = L * math.sin(ang)
    sx, sy = cx + Ls * (-math.cos(ang)), cy + Ls * math.sin(ang)
    b.append(line(cx, cy, sx, sy, "#b91c1c", 2.5, "arrow-red"))
    Lc = L * math.cos(ang)
    px, py = cx + Lc * math.sin(ang), cy + Lc * math.cos(ang)
    b.append(line(cx, cy, px, py, "#b91c1c", 2.5, "arrow-red"))
    b.append(line(sx, sy, wx, wy, "#b91c1c", 1.5, dash="6 5"))
    b.append(line(px, py, wx, wy, "#b91c1c", 1.5, dash="6 5"))
    Nx, Ny = cx + 120 * nx, cy + 120 * ny
    b.append(line(cx, cy, Nx, Ny, "#1e40af", 3, "arrow-blue"))
    Fx, Fy = cx + 98 * math.cos(ang), cy - 98 * math.sin(ang)
    b.append(line(cx, cy, Fx, Fy, "#15803d", 3, "arrow-green"))
    b += [text(415, 462, "weight mg", 13, 600, "#b91c1c", anchor="end"),
          text(378, 360, "mg sin θ", 13, 600, "#b91c1c"),
          text(540, 425, "mg cos θ", 13, 600, "#b91c1c", anchor="start"),
          text(345, 185, "normal reaction N", 14, 600, "#1e40af"),
          text(552, 258, "friction f", 14, 600, "#15803d", anchor="start"),
          text(480, 548, "Along the slope: mg sin θ balances friction; perpendicular to slope: N = mg cos θ", 15, 600, INK)]
    return "\n".join(b)


def d_thirdlaw():
    b = [rect(180, 160, 600, 62, "#dcfce7", "#15803d", rx=12),
         text(480, 198, "Forces are equal in magnitude and opposite in direction", 15, 700, "#14532d"),
         rect(300, 370, 360, 84, "#e2e8f0", SLATE, rx=4),
         rect(300, 370, 360, 16, "#cbd5e1", SLATE, rx=4),
         rect(355, 262, 250, 100, "#dbeafe", "#1e40af", rx=6),
         text(480, 318, "book", 18, 700, "#1e40af"),
         line(430, 374, 430, 450, "#b91c1c", 3.5, "arrow-red"),
         text(415, 438, "action: book on table", 14, 600, "#b91c1c", anchor="end"),
         line(530, 366, 530, 290, "#15803d", 3.5, "arrow-green"),
         text(548, 310, "reaction: table on book", 14, 600, "#15803d", anchor="start")]
    return "\n".join(b)


def d_workvariable():
    b = ['<path d="M 210 470 L 210 420 C 360 400 520 320 740 220 L 740 470 Z" fill="#dbeafe" stroke="none"/>',
         path("M 210 420 C 360 400 520 320 740 220", "#1e40af", 3.5),
         line(740, 220, 740, 470, "#64748b", 1.8, dash="6 5"),
         line(160, 470, 840, 470, SLATE, 3, "arrow"),
         line(160, 470, 160, 155, SLATE, 3, "arrow"),
         text(790, 505, "displacement x", 15, 600, SLATE),
         text(118, 300, "force F(x)", 15, 600, SLATE, extra=' transform="rotate(-90 118 300)"'),
         rect(200, 170, 300, 80, "#dcfce7", "#15803d"),
         text(350, 198, "positive work", 15, 700, "#14532d"),
         text(350, 222, "force and displacement act", 12, 400, BODY),
         text(350, 238, "in the same direction", 12, 400, BODY),
         rect(560, 170, 300, 80, "#fee2e2", "#b91c1c"),
         text(710, 198, "negative work", 15, 700, "#991b1b"),
         text(710, 222, "force and displacement act", 12, 400, BODY),
         text(710, 238, "in opposite directions", 12, 400, BODY),
         text(390, 545, "work = area under F-x curve", 16, 700, "#1e40af"),
         line(390, 528, 425, 445, "#1e40af", 2, "arrow-blue")]
    return "\n".join(b)


def d_conservation():
    b = [path("M 180 220 C 330 220 360 450 520 450 L 760 450", "#1e40af", 5),
         line(130, 450, 830, 450, SLATE, 3),
         circle(190, 198, 20, "#fef3c7", "#92400e", 2),
         circle(560, 430, 20, "#fef3c7", "#92400e", 2),
         line(130, 220, 180, 220, "#64748b", 1.8, dash="6 5"),
         line(120, 220, 120, 450, "#1e40af", 2.5, "arrow-blue", start=True),
         line(118, 220, 146, 220, "#1e40af", 2),
         line(118, 450, 146, 450, "#1e40af", 2),
         text(100, 335, "height h", 14, 600, "#1e40af", extra=' transform="rotate(-90 100 335)"'),
         text(400, 190, "At height h: U = mgh is maximum, K = 0", 14, 600, "#92400e"),
         rect(610, 160, 300, 86, "#dcfce7", "#15803d"),
         text(760, 188, "total energy E = K + U", 15, 700, "#14532d"),
         text(760, 212, "stays constant at every point", 12, 400, BODY),
         text(700, 392, "velocity v at bottom", 14, 600, "#1e40af"),
         line(672, 402, 582, 425, "#1e40af", 2, "arrow-blue"),
         text(560, 525, "At the bottom: K = ½mv² is maximum, U = 0", 15, 600, "#14532d")]
    return "\n".join(b)


def d_rotcylinder():
    b = [path("M 200 210 L 200 430 A 130 42 0 0 0 460 430 L 460 210 Z", "#1e40af", 2.5, fill="#dbeafe"),
         path("M 200 210 A 130 42 0 0 1 460 210 A 130 42 0 0 1 200 210 Z", "#1e40af", 2.5, fill="#bfdbfe"),
         text(330, 300, "mass M", 18, 700, "#1e40af"),
         line(330, 145, 330, 525, "#b91c1c", 2.2, dash="8 6"),
         text(330, 548, "axis of rotation", 14, 600, "#b91c1c"),
         line(330, 210, 454, 210, INK, 2.5, "arrow"),
         text(392, 188, "radius R", 14, 600, INK),
         path("M 250 482 A 90 24 0 0 1 410 482", "#1e40af", 2.5, marker="arrow-blue"),
         text(440, 505, "angular acceleration α", 14, 600, "#1e40af", anchor="start"),
         rect(560, 180, 330, 120, "#fef3c7", "#92400e"),
         text(725, 218, "moment of inertia", 16, 700, "#92400e"),
         text(725, 254, "I = ½ M R²", 22, 700, INK),
         text(725, 284, "torque τ = I α", 14, 600, BODY)]
    return "\n".join(b)


def d_skater():
    b = [rect(70, 190, 380, 300, "#ffffff", "#cbd5e1", rx=16),
         rect(510, 190, 380, 300, "#ffffff", "#cbd5e1", rx=16)]
    for cx, span in ((260, 125), (700, 26)):
        b.append(circle(cx, 250, 22, "#bfdbfe", "#1e40af", 2.5))
        b.append(line(cx, 272, cx, 392, "#1e40af", 12))
        b.append(line(cx - span, 300, cx + span, 300, "#1e40af", 10))
        b.append(line(cx, 392, cx - 22, 438, "#1e40af", 10))
        b.append(line(cx, 392, cx + 22, 438, "#1e40af", 10))
        b.append(path(f"M {cx - 80} 245 A 80 24 0 0 1 {cx + 80} 245", "#1e40af", 2.5, marker="arrow-blue"))
        b.append(text(cx + 92, 238, "ω", 14, 700, "#1e40af", anchor="start"))
    b += [text(260, 462, "extended arms: large I, small ω", 14, 600, "#1e40af"),
          text(700, 462, "pulled-in arms: small I, large ω", 14, 600, "#1e40af"),
          rect(280, 515, 400, 58, "#dcfce7", "#15803d"),
          text(480, 542, "angular momentum L = Iω", 16, 700, "#14532d"),
          text(480, 562, "is conserved when no external torque acts", 12, 400, BODY)]
    return "\n".join(b)


def d_fieldlines():
    cx, cy, r0, r1 = 480, 360, 82, 200
    b = []
    for i in range(12):
        a = math.radians(i * 30)
        b.append(line(cx + r1 * math.cos(a), cy + r1 * math.sin(a),
                      cx + r0 * math.cos(a), cy + r0 * math.sin(a), "#1e40af", 2.2, "arrow-blue"))
    b += [circle(cx, cy, 72, "#dbeafe", "#1e40af", 2.5),
          text(cx, cy + 7, "mass M", 18, 700, "#1e40af")]
    a = math.radians(-20)
    px, py = cx + 165 * math.cos(a), cy + 165 * math.sin(a)
    b += [line(cx, cy, px, py, "#b91c1c", 2.2, dash="7 5"),
          text(px + 12, py - 8, "distance r", 14, 600, "#b91c1c", anchor="start"),
          text(240, 330, "gravitational field g", 14, 600, "#1e40af", anchor="end"),
          line(248, 340, 283, 358, "#1e40af", 2, "arrow-blue"),
          text(70, 498, "field line density", 14, 600, "#1e40af", anchor="start"),
          text(70, 520, "lines closer together =", 12, 400, BODY, anchor="start"),
          text(70, 536, "stronger field", 12, 400, BODY, anchor="start"),
          line(195, 494, 400, 430, "#1e40af", 1.8, "arrow-blue"),
          rect(60, 165, 200, 62, "#fef3c7", "#92400e"),
          text(160, 190, "gravitational field", 12, 600, "#92400e"),
          text(160, 214, "g = GM / r²", 18, 700, INK)]
    return "\n".join(b)


def d_satellite():
    ex, ey, R = 390, 330, 180
    b = [circle(ex, ey, R, "none", "#64748b", 2.5, dash="8 8"),
         circle(ex, ey, 70, "#dbeafe", "#1e40af", 2.5),
         text(ex, ey + 6, "Earth", 16, 700, "#1e40af")]
    a = math.radians(-45)
    sx, sy = ex + R * math.cos(a), ey + R * math.sin(a)
    b += [circle(sx, sy, 15, "#fef3c7", "#92400e", 2.5),
          text(sx + 26, sy - 14, "satellite", 14, 600, "#92400e", anchor="start"),
          line(sx, sy, sx - 78 * math.cos(a), sy - 78 * math.sin(a), "#b91c1c", 3.5, "arrow-red")]
    vx, vy = sx + 70 * 0.707, sy + 70 * 0.707
    b += [line(sx, sy, vx, vy, "#15803d", 3.5, "arrow-green"),
          text(vx + 14, vy + 16, "orbital velocity v", 14, 600, "#15803d", anchor="start"),
          text(70, 202, "gravitational force F_g", 14, 600, "#b91c1c", anchor="start"),
          text(70, 226, "acts as centripetal force F_c", 13, 600, "#b91c1c", anchor="start"),
          line(320, 224, 482, 234, "#b91c1c", 1.8, "arrow-red"),
          rect(630, 400, 290, 92, "#fef3c7", "#92400e"),
          text(775, 434, "orbital velocity", 15, 700, "#92400e"),
          text(775, 468, "v = √(G M / r)", 20, 700, INK)]
    return "\n".join(b)


def d_depth():
    b = [rect(222, 220, 396, 248, "#e0f2fe", "none", rx=0),
         path("M 220 180 L 220 470 L 620 470 L 620 180", SLATE, 4),
         line(222, 220, 618, 220, "#0369a1", 3)]
    for x in (330, 420, 510):
        b.append(line(x, 186, x, 214, SLATE, 2.2, "arrow"))
    b += [text(420, 172, "atmospheric pressure P₀", 14, 600, SLATE),
          line(640, 212, 620, 220, "#0369a1", 1.8),
          text(650, 210, "liquid surface", 14, 600, "#0369a1", anchor="start"),
          line(170, 220, 170, 420, "#0369a1", 2.5, "arrow-blue", start=True),
          line(160, 220, 180, 220, "#0369a1", 2),
          line(160, 420, 180, 420, "#0369a1", 2),
          line(170, 420, 520, 420, "#64748b", 1.6, dash="6 5"),
          text(140, 320, "depth h", 14, 600, "#0369a1", extra=' transform="rotate(-90 140 320)"'),
          line(250, 300, 280, 300, "#0369a1", 2.5, "arrow-blue"),
          line(250, 420, 306, 420, "#0369a1", 3, "arrow-blue"),
          rect(660, 235, 270, 130, "#dbeafe", "#1e40af"),
          text(795, 266, "pressure at depth h", 15, 700, "#1e40af"),
          text(795, 304, "P = P₀ + ρ g h", 20, 700, INK),
          text(795, 332, "ρ = density of liquid", 12, 400, BODY),
          text(795, 350, "g = acceleration due to gravity", 11, 400, BODY),
          text(660, 425, "pressure P", 15, 700, "#0369a1", anchor="start"),
          text(660, 450, "increases linearly with depth", 13, 400, BODY, anchor="start")]
    return "\n".join(b)


def d_buoyancy():
    b = [rect(182, 260, 376, 218, "#e0f2fe", "none", rx=0),
         path("M 180 190 L 180 480 L 560 480 L 560 190", SLATE, 4),
         line(182, 260, 558, 260, "#0369a1", 3),
         rect(290, 300, 130, 105, "#fef3c7", "#92400e", rx=6),
         text(160, 340, "object", 14, 600, "#92400e", anchor="end"),
         line(166, 336, 286, 325, "#92400e", 1.8),
         line(355, 345, 355, 235, "#15803d", 3.5, "arrow-green"),
         line(355, 360, 355, 458, "#b91c1c", 3.5, "arrow-red"),
         text(600, 205, "upthrust (buoyancy)", 14, 600, "#15803d", anchor="start"),
         line(594, 210, 368, 246, "#15803d", 1.8, "arrow-green"),
         rect(615, 250, 120, 105, "#e0f2fe", "#0369a1", rx=6, dash="7 5"),
         line(675, 268, 675, 338, "#b91c1c", 3, "arrow-red"),
         text(675, 382, "displaced fluid weight", 14, 600, "#b91c1c"),
         text(190, 440, "apparent weight", 13, 600, "#b91c1c", anchor="start"),
         text(190, 456, "in fluid", 13, 600, "#b91c1c", anchor="start"),
         text(480, 555, "Archimedes' principle: upthrust = weight of displaced fluid", 16, 700, INK)]
    return "\n".join(b)


def d_carnot():
    b = [line(160, 500, 850, 500, SLATE, 3, "arrow"),
         line(160, 500, 160, 170, SLATE, 3, "arrow"),
         text(135, 170, "P", 18, 700, INK),
         text(866, 520, "V", 18, 700, INK),
         '<path d="M 270 220 Q 400 250 500 290 Q 545 350 560 430 Q 450 420 330 400 Q 290 300 270 220 Z" fill="#dbeafe" stroke="none"/>',
         path("M 270 220 Q 400 250 500 290", "#1e40af", 3.5, marker="arrow-blue"),
         path("M 500 290 Q 545 350 560 430", "#1e40af", 3.5, marker="arrow-blue"),
         path("M 560 430 Q 450 420 330 400", "#1e40af", 3.5, marker="arrow-blue"),
         path("M 330 400 Q 290 300 270 220", "#1e40af", 3.5, marker="arrow-blue"),
         text(640, 190, "isothermal expansion at T_hot", 14, 600, "#1e40af", anchor="start"),
         line(634, 187, 390, 250, "#64748b", 1.8),
         text(645, 350, "adiabatic expansion to T_cold", 14, 600, "#1e40af", anchor="start"),
         line(639, 348, 541, 363, "#64748b", 1.8),
         text(420, 488, "isothermal compression at T_cold", 14, 600, "#1e40af"),
         line(447, 475, 446, 424, "#64748b", 1.8),
         text(180, 160, "adiabatic compression to T_hot", 14, 600, "#1e40af", anchor="start"),
         line(262, 170, 298, 298, "#64748b", 1.8),
         text(480, 580, "Area enclosed by the cycle = net work done per cycle", 13, 400, BODY)]
    return "\n".join(b)


def d_isotherms():
    b = [line(160, 490, 840, 490, SLATE, 3, "arrow"),
         line(160, 490, 160, 170, SLATE, 3, "arrow"),
         text(135, 172, "P", 18, 700, INK),
         text(858, 512, "V", 18, 700, INK)]

    def pts(k):
        return [(x, 460 - k / (x - 120)) for x in range(230, 781, 10)]

    b += [poly(pts(12000), "#1e40af"), poly(pts(24000), "#b91c1c"),
          text(360, 462, "T = constant (T₁)", 14, 600, "#1e40af"),
          text(600, 300, "T = constant (T₂ > T₁)", 14, 600, "#b91c1c", anchor="start"),
          line(636, 312, 622, 400, "#64748b", 1.8),
          text(480, 552, "PV = nRT: each curve is a constant-temperature hyperbola", 15, 600, INK)]
    return "\n".join(b)


def d_shm_graph():
    b = [line(140, 330, 850, 330, SLATE, 2.5, "arrow"),
         line(190, 510, 190, 155, SLATE, 2.5, "arrow"),
         text(820, 362, "time t", 15, 600, SLATE),
         text(118, 300, "displacement x", 15, 600, SLATE, extra=' transform="rotate(-90 118 300)"')]
    pts = [(px, 330 - 120 * math.cos(2 * math.pi * (px - 190) / 300)) for px in range(190, 791, 5)]
    b += [poly(pts, "#1e40af"),
          line(172, 330, 172, 210, "#1e40af", 2.2, "arrow-blue", start=True),
          text(202, 200, "amplitude A", 14, 600, "#1e40af", anchor="start"),
          line(190, 210, 190, 175, "#64748b", 1.6, dash="5 4"),
          line(490, 210, 490, 175, "#64748b", 1.6, dash="5 4"),
          line(190, 178, 490, 178, "#1e40af", 2.2, "arrow-blue", start=True),
          text(340, 168, "period T", 14, 600, "#1e40af"),
          text(580, 190, "angular frequency ω = 2π/T", 14, 600, "#1e40af", anchor="start")]
    return "\n".join(b)


def d_shm_energy():
    b = [line(160, 480, 840, 480, SLATE, 2.5, "arrow"),
         line(160, 480, 160, 155, SLATE, 2.5, "arrow"),
         text(126, 305, "energy E", 15, 600, SLATE, extra=' transform="rotate(-90 126 305)"')]
    H = 150

    def pts(kind):
        out = []
        for px in range(240, 761, 8):
            u = (px - 500) / 260
            y = 480 - H * (u * u if kind == "U" else 1 - u * u)
            out.append((px, y))
        return out

    b += [poly(pts("U"), "#b91c1c"), poly(pts("K"), "#15803d"),
          line(240, 330, 760, 330, INK, 2.5, dash="9 6"),
          text(500, 312, "total energy E (constant)", 14, 700, INK),
          text(240, 506, "−A", 14, 600, INK),
          text(500, 506, "0", 14, 600, INK),
          text(760, 506, "+A", 14, 600, INK),
          text(500, 548, "position x (zero at equilibrium)", 15, 600, SLATE),
          text(645, 465, "potential energy U", 14, 700, "#b91c1c"),
          text(645, 352, "kinetic energy K", 14, 700, "#15803d")]
    return "\n".join(b)


def d_projectile():
    b = [line(140, 470, 840, 470, SLATE, 3)]
    pts = [(px, 470 - 1000 * (px - 180) * (780 - px) / 360000) for px in range(180, 781, 6)]
    b += [poly(pts, "#1e40af"),
          circle(180, 470, 10, "#fef3c7", "#92400e", 2),
          circle(480, 220, 7, "#1e40af", "#1e40af", 2)]
    ang = math.radians(55)
    ux, uy = 180 + 130 * math.cos(ang), 470 - 130 * math.sin(ang)
    b += [line(180, 470, ux, uy, "#b91c1c", 3, "arrow-red"),
          line(184, 466, ux, 466, "#15803d", 3, "arrow-green"),
          line(ux, 466, ux, uy, "#b91c1c", 2.5, "arrow-red"),
          path(f"M 232 470 A 52 52 0 0 0 {180 + 52 * math.cos(ang):.1f} {470 - 52 * math.sin(ang):.1f}", "#64748b", 2),
          text(240, 458, "θ", 15, 700, INK),
          text(25, 330, "initial velocity u at angle θ", 14, 600, "#b91c1c", anchor="start"),
          text(200, 500, "horizontal component u cos θ", 14, 600, "#15803d", anchor="start"),
          text(272, 415, "vertical component u sin θ", 14, 600, "#b91c1c", anchor="start"),
          line(480, 220, 480, 470, "#64748b", 1.8, dash="7 5"),
          text(500, 330, "maximum height H", 14, 600, "#1e40af", anchor="start"),
          line(180, 452, 780, 452, "#1e40af", 2.2, "arrow-blue", start=True),
          line(180, 442, 180, 462, "#1e40af", 2),
          line(780, 442, 780, 462, "#1e40af", 2),
          text(480, 440, "range R", 14, 600, "#1e40af")]
    return "\n".join(b)


def d_vtgraph():
    b = [line(200, 470, 840, 470, SLATE, 3, "arrow"),
         line(200, 470, 200, 160, SLATE, 3, "arrow"),
         '<polygon points="200,400 660,200 660,470 200,470" fill="#dbeafe" stroke="none"/>',
         line(200, 400, 660, 200, "#1e40af", 3.5),
         line(660, 200, 660, 470, "#64748b", 1.8, dash="7 5"),
         line(200, 400, 660, 400, "#64748b", 1.8, dash="7 5"),
         line(460, 313, 560, 313, "#92400e", 1.8, dash="5 4"),
         line(560, 313, 560, 243.5, "#92400e", 1.8, dash="5 4"),
         text(150, 405, "initial velocity u", 14, 600, "#1e40af", anchor="end"),
         line(156, 400, 196, 400, "#1e40af", 1.8, "arrow-blue"),
         text(690, 205, "final velocity v", 14, 600, "#1e40af", anchor="start"),
         line(684, 202, 666, 200, "#1e40af", 1.8, "arrow-blue"),
         text(660, 505, "time t", 14, 600, SLATE),
         text(585, 310, "acceleration a", 14, 700, "#92400e", anchor="start"),
         text(585, 332, "= slope of v-t graph", 12, 400, BODY, anchor="start"),
         text(380, 440, "area = displacement s", 15, 700, "#1e40af")]
    return "\n".join(b)


def d_transverse():
    b = [line(150, 330, 840, 330, "#64748b", 2, dash="7 5")]
    pts = [(px, 330 - 85 * math.sin(2 * math.pi * (px - 150) / 340)) for px in range(150, 831, 5)]
    b += [poly(pts, "#1e40af", 4),
          line(235, 245, 235, 330, "#b91c1c", 2.2, "arrow-red", start=True),
          text(215, 300, "amplitude A", 14, 600, "#b91c1c", anchor="end"),
          line(235, 245, 235, 205, "#64748b", 1.6, dash="5 4"),
          line(575, 245, 575, 205, "#64748b", 1.6, dash="5 4"),
          line(235, 205, 575, 205, "#1e40af", 2.2, "arrow-blue", start=True),
          text(405, 195, "wavelength λ", 14, 600, "#1e40af"),
          text(610, 235, "crest", 14, 600, "#1e40af", anchor="start"),
          text(790, 420, "trough", 14, 600, "#1e40af", anchor="start"),
          line(180, 500, 330, 500, "#334155", 3, "arrow"),
          text(360, 505, "wave direction", 14, 600, SLATE, anchor="start"),
          line(660, 245, 660, 415, "#b91c1c", 2.5, "arrow-red", start=True),
          text(690, 250, "particle oscillation (vertical)", 14, 600, "#b91c1c", anchor="start")]
    return "\n".join(b)


def d_standing():
    b = []
    rows = [(245, 55, 1, "fundamental (λ/2)"), (375, 48, 2, "first overtone (λ)"), (505, 45, 3, "second overtone (3λ/2)")]
    for cy, amp, loops, label in rows:
        b.append(line(200, cy, 760, cy, "#64748b", 1.8, dash="6 5"))
        pts = [(px, cy - amp * math.sin(loops * math.pi * (px - 200) / 560)) for px in range(200, 761, 4)]
        b.append(poly(pts, "#1e40af", 3.5))
        for x in range(200, 761, 560 // loops):
            b.append(circle(x, cy, 6, INK, INK, 1))
        b.append(text(185, cy + 5, label, 14, 600, "#1e40af", anchor="end"))
    b += [line(190, 185, 190, 555, SLATE, 5),
          line(770, 185, 770, 555, SLATE, 5),
          text(480, 172, "antinode (max amplitude)", 14, 600, "#b91c1c"),
          line(480, 178, 480, 184, "#b91c1c", 1.8, "arrow-red"),
          text(520, 388, "node (zero amplitude)", 14, 600, INK, anchor="start"),
          line(525, 382, 486, 376, "#334155", 1.8, "arrow"),
          text(480, 582, "Fixed ends are always nodes; distance between adjacent nodes = λ/2", 13, 400, BODY)]
    return "\n".join(b)


DIAGRAMS = [
    ("physical-world-and-measurement", d_vernier, "Vernier calipers measuring an external dimension", "Main scale reading plus Vernier scale coincidence gives a precise measurement with least count 0.01 cm.", "Vernier Calipers"),
    ("physical-world-and-measurement", d_screwgauge, "Screw gauge measuring a wire diameter", "Pitch scale reading plus head scale coincidence; the thimble rotates to advance the screw; least count 0.001 cm.", "Screw Gauge"),
    ("laws-of-motion", d_incline, "Free-body diagram for a block on an incline", "Weight mg resolves into mg sin θ down the slope and mg cos θ into the surface; normal reaction N acts perpendicular to the slope.", "Block on an Incline"),
    ("laws-of-motion", d_thirdlaw, "Newton's third law action-reaction pair", "A book on a table: the book pushes down on the table and the table pushes up on the book.", "Action and Reaction Pair"),
    ("work-energy-and-power", d_workvariable, "Work done by a variable force", "Force-displacement graph showing the work done by a variable force as the area under the curve.", "Work by a Variable Force"),
    ("work-energy-and-power", d_conservation, "Conservation of mechanical energy", "A ball on a curved track: total energy E = K + U stays constant as potential energy changes to kinetic energy.", "Conservation of Energy"),
    ("system-of-particles-and-rotational-motion", d_rotcylinder, "Moment of inertia for a solid cylinder", "A solid cylinder of mass M and radius R with its axis through the centre gives I = ½MR²; torque produces angular acceleration.", "Solid Cylinder"),
    ("system-of-particles-and-rotational-motion", d_skater, "Angular momentum conservation (ice skater)", "With arms extended the moment of inertia is large and angular speed is small; pulling the arms in makes I small and ω large.", "Angular Momentum Conservation"),
    ("gravitation", d_fieldlines, "Gravitational field lines around a spherical mass", "Field lines point toward the mass and their density shows field strength; g = GM/r².", "Gravitational Field Lines"),
    ("gravitation", d_satellite, "Satellite in circular orbit", "Orbital velocity v = √(GM/r); the gravitational force provides the centripetal force.", "Satellite in Orbit"),
    ("properties-of-bulk-matter", d_depth, "Pressure-depth relationship in a liquid", "P = P₀ + ρgh; pressure increases linearly with depth below the liquid surface.", "Pressure and Depth"),
    ("properties-of-bulk-matter", d_buoyancy, "Buoyant force on a submerged object", "Upthrust acts upward on a submerged object and equals the weight of the displaced fluid.", "Buoyant Force"),
    ("heat-and-thermodynamics", d_carnot, "P-V diagram for a Carnot cycle", "Isothermal expansion at T_hot, adiabatic expansion to T_cold, isothermal compression at T_cold and adiabatic compression back to T_hot.", "Carnot Cycle"),
    ("heat-and-thermodynamics", d_isotherms, "PV = nRT isotherms", "Hyperbolic curves at constant temperature; PV stays constant, and the curve for a higher temperature lies farther from the origin.", "Isotherms"),
    ("oscillations", d_shm_graph, "Simple harmonic motion displacement-time graph", "Cosine curve x = A cos(ωt) with amplitude A, period T and angular frequency ω = 2π/T.", "SHM Displacement-Time Graph"),
    ("oscillations", d_shm_energy, "Energy in SHM: kinetic vs potential", "Kinetic energy is maximum at equilibrium and potential energy is maximum at the extremes; total energy stays constant.", "Energy in SHM"),
    ("kinematics", d_projectile, "Projectile motion trajectory", "Parabolic path with horizontal motion at constant velocity and vertical motion under constant gravity g.", "Projectile Motion"),
    ("kinematics", d_vtgraph, "Velocity-time graph for uniform acceleration", "A straight line from (0, u) to (t, v); the slope gives acceleration a and the area under the line gives displacement s.", "Velocity-Time Graph"),
    ("waves", d_transverse, "Transverse wave on a string", "Particles oscillate vertically while the wave travels horizontally; amplitude, wavelength, crest and trough are marked.", "Transverse Wave on a String"),
    ("waves", d_standing, "Standing wave on a string fixed at both ends", "Nodes have zero displacement and antinodes have maximum displacement; the harmonics are integer multiples of λ/2.", "Standing Waves"),
]


def link_figures():
    files = sorted(CHAPTERS.glob("*.json"))
    total = 0
    for f in files:
        txt = f.read_text(encoding="utf-8")
        marker = '"figures": ['
        pos = txt.find(marker)
        if pos < 0:
            continue
        head, tail = txt[:pos], txt[pos:]
        blocks = list(re.finditer(r"\{[^{}]*\}", tail))
        if not blocks:
            continue
        slug = f.stem
        out = []
        last = 0
        idx = 0
        for m in blocks:
            block = m.group(0)
            out.append(tail[last:m.start()])
            last = m.end()
            cap_m = re.search(r'"caption":\s*"((?:[^"\\]|\\.)*)"', block)
            if not cap_m or not block.lstrip('{').strip().startswith('"caption"'):
                out.append(block)
                continue
            idx += 1
            if '"image"' in block:
                out.append(block)
                continue
            caption_raw = cap_m.group(1)
            img = f"/visuals/physics/isc-11-{slug}-{idx}.svg"
            inserted = re.sub(
                r'(\n\s*\])(\s*\n\s*\})',
                lambda mm: f'{mm.group(1)},\n      "image": "{img}",\n      "imageAlt": "{caption_raw}"{mm.group(2)}',
                block,
                count=1,
            )
            if inserted == block:
                raise SystemExit(f"Could not insert image fields for {f.name} figure {idx}")
            total += 1
            out.append(inserted)
        out.append(tail[last:])
        f.write_text(head + "".join(out), encoding="utf-8")
        json.loads(f.read_text(encoding="utf-8"))
    print(f"Linked {total} figure records")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    counters = {}
    written = 0
    for slug, func, caption, desc, title in DIAGRAMS:
        counters[slug] = counters.get(slug, 0) + 1
        n = counters[slug]
        svg = build(caption, desc, func())
        (OUT / f"isc-11-{slug}-{n}.svg").write_text(svg, encoding="utf-8")
        written += 1
    print(f"Wrote {written} SVGs to {OUT}")
    link_figures()


if __name__ == "__main__":
    main()
