#!/usr/bin/env python3
"""Draw a zone as an explorer's parchment chart from <zone>/data.json.

  python3 tools/parchment/make_parchment.py <zone>              draw, then write the page and web-client package
  python3 tools/parchment/make_parchment.py <zone> --page-only  keep the existing image and CSV, rewrite the page

Writes <zone>/parchment/{index.html, <zone>-parchment.jpg, <zone>-parchment-rooms.csv} and
<out>/<zone>-web-client.zip (<zone>.jpg 1100 px wide, <zone>.csv room,x,y, README.txt); <out> defaults to ../package.
Optional <zone>/parchment.json: {"name", "seed", "cell", "labels": {room: [text, dx, dy, anchor]},
"houses": [room], "water": [room], "roads": [room prefix], "omit": [room],
"terrain": "rock" (crags instead of trees), "levels": [name above, name below]}.
Rooms in a region named "Secret..." are left off the chart and the CSV.
Needs Pillow, Playwright, and `npm i @fontsource/im-fell-english @fontsource/im-fell-english-sc @fontsource/caveat`.
"""
import base64, collections, csv, json, math, os, random, sys, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
INK, SEPIA, RED, BLUE, GREEN = '#2c1a0c', '#5a3718', '#8a2414', '#2f5560', '#3c4420'
j = lambda amp: random.uniform(-amp, amp)
def font(pkg, name, style='normal'):
    d = base64.b64encode(open(f'{ROOT}/node_modules/@fontsource/{pkg}/files/{pkg}-latin-400-{style}.woff2', 'rb').read()).decode()
    return f"@font-face{{font-family:'{name}';font-style:{style};src:url(data:font/woff2;base64,{d}) format('woff2')}}"

FONTS = ''
out = []
a = out.append

def path(d, stroke=INK, w=2.2, fill='none', extra=''):
    a(f'<path d="{d}" stroke="{stroke}" stroke-width="{w}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round" {extra}/>')

def wob(p, q, amp=7, n=6):
    pts = [p]
    for i in range(1, n):
        t = i / n
        pts.append((p[0] + (q[0] - p[0]) * t + j(amp), p[1] + (q[1] - p[1]) * t + j(amp)))
    pts.append(q)
    d = f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
    for i in range(1, len(pts) - 1):
        m = ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
        d += f' Q{pts[i][0]:.1f} {pts[i][1]:.1f} {m[0]:.1f} {m[1]:.1f}'
    return d + f' L{q[0]:.1f} {q[1]:.1f}'

def text(x, y, s, size=30, fam='Hand', fill=INK, anchor='middle', rot=0, extra=''):
    for i, line in enumerate(s.split('\n')):
        yy = y + i * size * .95
        a(f'<text x="{x}" y="{yy}" font-family="{fam}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" '
          f'transform="rotate({rot} {x} {y})" {extra}>{line}</text>')

def tree(x, y, s, kind):
    if kind == 'pine':
        d = f'M{x} {y-s*1.5} L{x-s*.55} {y-s*.6} L{x-s*.25} {y-s*.68} L{x-s*.75} {y+s*.15} L{x-s*.3} {y} L{x-s*.85} {y+s*.7} L{x+s*.85} {y+s*.7} L{x+s*.3} {y} L{x+s*.75} {y+s*.15} L{x+s*.25} {y-s*.68} L{x+s*.55} {y-s*.6} Z'
        path(d, INK, 1.4, '#8d8450', 'fill-opacity=".55"')
        path(f'M{x} {y+s*.7} v{s*.45}', INK, 2.2)
        for i in range(4): path(f'M{x+s*.1+i*s*.14} {y+s*(.05+i*.14)} l{s*.08} {s*.3}', INK, 1)
    else:
        d = f'M{x-s*.7} {y} q{-s*.45} {-s*.6} {s*.1} {-s*.8} q{s*.1} {-s*.65} {s*.65} {-s*.5} q{s*.6} {-s*.3} {s*.7} {s*.4} q{s*.6} {s*.25} {s*.1} {s*.85} q{-s*.3} {s*.45} {-s*.75} {s*.2} q{-s*.45} {s*.35} {-s*.8} {-s*.15}'
        path(d, INK, 1.4, '#8d8450', 'fill-opacity=".45"')
        path(f'M{x} {y+s*.1} v{s*.8} M{x} {y+s*.4} l{-s*.3} {-s*.3}', INK, 1.8)
        for i in range(3): path(f'M{x+s*.15+i*s*.17} {y-s*.45+i*s*.18} q{s*.15} {s*.1} {s*.05} {s*.3}', INK, 1)

def mountain(x, y, s):
    px, py = x + j(s * .15), y - s * 1.1
    path(f'M{x-s} {y+s*.5} L{x-s*.45} {y-s*.25} L{x-s*.3} {y-s*.18} L{px} {py} L{x+s*.35} {y-s*.3} L{x+s*.5} {y-s*.38} L{x+s} {y+s*.5}', INK, 2.2, '#d9bd85')
    path(f'M{px} {py} L{x+s*.05} {y-s*.45} L{x-s*.12} {y-s*.1} L{x+s*.18} {y+s*.5} L{x+s} {y+s*.5} L{x+s*.5} {y-s*.38} L{x+s*.35} {y-s*.3} Z', 'none', 0, SEPIA, 'fill-opacity=".38"')
    for i in range(6):
        t = i / 6
        path(f'M{px+(x+s-px)*t*.8+4} {py+(y+s*.5-py)*t*.8+8} l{-s*.16} {s*.34}', INK, 1.1)

def hill(x, y, s):
    path(f'M{x-s} {y+s*.3} C{x-s*.6} {y-s*.75} {x+s*.4} {y-s*.85} {x+s} {y+s*.3}', INK, 2, '#d6b778', 'fill-opacity=".8"')
    for i in range(4):
        path(f'M{x+s*(.15+i*.16)} {y-s*(.38-i*.11)} q{s*.05} {s*.2} {-s*.08} {s*.4}', INK, 1.1)

def shrub(x, y):
    path(f'M{x-12} {y} q-4 -12 7 -10 q2 -12 12 -5 q12 -2 8 15', INK, 1.3, '#8d8450', 'fill-opacity=".4"')
    path(f'M{x-18} {y+3} h34', INK, 1)

def tuft(x, y):
    path(f'M{x-7} {y-6} L{x-2} {y+3} M{x} {y-10} L{x} {y+3} M{x+7} {y-6} L{x+2} {y+3}', GREEN, 1.3)


def paper(W, H):
    # ---------- the parchment ----------
    def edge():
        pts = []
        m = 26
        corners = [(m, m), (W - m, m), (W - m, H - m), (m, H - m)]
        for c in range(4):
            (x0, y0), (x1, y1) = corners[c], corners[(c + 1) % 4]
            n = int(math.hypot(x1 - x0, y1 - y0) / 11)
            nx, ny = -(y1 - y0), x1 - x0
            l = math.hypot(nx, ny); nx, ny = nx / l, ny / l
            bites = [(random.uniform(.08, .92), random.uniform(.015, .06), random.uniform(14, 46)) for _ in range(4)]
            drift = 0
            for i in range(n):
                t = i / n
                drift = drift * .8 + j(5)
                inset = 6 + drift + j(3.5) + sum(dep * math.exp(-((t - at) / wd) ** 2) for at, wd, dep in bites)
                if c == 2 and t < .1: inset += (1 - t / .1) * 80 + j(9)   # torn, burnt-away corner
                if c == 3 and t > .92: inset += (t - .92) / .08 * 50 + j(9)
                pts.append((x0 + (x1 - x0) * t + nx * inset, y0 + (y1 - y0) * t + ny * inset))
        return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ' Z'

    E = edge()

    def blob(x, y, r, n=26, rough=.3):
        pts = [(x + r * (1 + j(rough)) * math.cos(t * 2 * math.pi / n), y + r * (1 + j(rough)) * math.sin(t * 2 * math.pi / n)) for t in range(n)]
        return 'M' + ' L'.join(f'{a_:.1f} {b:.1f}' for a_, b in pts) + ' Z'

    base = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
    <defs><clipPath id="sheet"><path d="{E}"/></clipPath>
    <filter id="b6" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="hole" x="0" y="0" width="{W}" height="{H}" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="b22" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="rag" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".035" numOctaves="4" seed="3"/><feDisplacementMap in="SourceGraphic" scale="34"/></filter>
    <filter id="ink" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse"><feTurbulence baseFrequency=".09" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="1.2"/></filter>
    <filter id="mottle" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004" numOctaves="5" seed="11"/>
    <feColorMatrix values="0 0 0 0 .42  0 0 0 0 .24  0 0 0 0 .07  0 0 0 2.4 -1.05"/></filter>
    <filter id="fibre" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55 .25" numOctaves="3" seed="2"/>
    <feColorMatrix values="0 0 0 0 .3  0 0 0 0 .18  0 0 0 0 .06  0 0 0 1.5 -.62"/></filter>
    <radialGradient id="pg" cx=".48" cy=".45" r=".75"><stop offset="0" stop-color="#ecd7a4"/><stop offset=".6" stop-color="#ddbf85"/><stop offset="1" stop-color="#b98d50"/></radialGradient></defs>
    <rect width="{W}" height="{H}" fill="#1c1209"/>
    <path d="{E}" fill="#000" opacity=".7" filter="url(#b22)" transform="translate(14 22)"/>
    <g clip-path="url(#sheet)"><rect width="{W}" height="{H}" fill="url(#pg)"/><rect width="{W}" height="{H}" filter="url(#mottle)" opacity=".75"/><rect width="{W}" height="{H}" filter="url(#fibre)" opacity=".55"/>'''

    over = [f'<g filter="url(#rag)">']
    # folds
    for d in (f'M{W*.515} 0 L{W*.505} {H}', f'M0 {H*.335} L{W} {H*.345}', f'M0 {H*.668} L{W} {H*.66}'):
        over.append(f'<path d="{d}" stroke="#7a5124" stroke-width="14" opacity=".13" fill="none"/><path d="{d}" stroke="#f8e8c0" stroke-width="3" opacity=".5" fill="none" transform="translate(5 5)"/>')
    # stains
    for x, y, r, o in ((W*.85, H*.45, 95, .17), (280, H-260, 70, .2), (800, 215, 46, .14)):
        over.append(f'<path d="{blob(x, y, r, 40, .05)}" fill="#8a5418" fill-opacity="{o*.6}" stroke="#6a3a0c" stroke-opacity="{o*2.2}" stroke-width="5"/>')
    for x, y, r in ((520, H-150, 9), (544, H-162, 4)):
        over.append(f'<path d="{blob(x, y, r, 14, .35)}" fill="#5c1a0c" opacity=".75"/>')
    over.append('</g>')
    # scorched edges
    for wid, col, op, f in ((190, '#8a4a12', .38, 'b22'), (100, '#5a2a06', .6, 'b22'), (52, '#321204', .85, 'b6'), (22, '#0e0500', 1, 'b6')):
        over.append(f'<g filter="url(#{f})"><path d="{E}" fill="none" stroke="{col}" stroke-width="{wid}" opacity="{op}" filter="url(#rag)"/></g>')
    over.append(f'<path d="{E}" fill="none" stroke="#120702" stroke-width="7"/>')
    # burn holes
    for x, y, r in ((W-40, H*.6, 24), (50, H*.7, 19), (1270, 62, 14), (44, 700, 22)):
        d = blob(x, y, r, 22, .35)
        over.append(f'<path d="{d}" fill="none" stroke="#6a3208" stroke-width="42" opacity=".7" filter="url(#hole)"/><path d="{d}" fill="#1c1209" stroke="#160802" stroke-width="9"/>')
    over.append('</g></svg>')

    return base, over


HALO = 'stroke="#e3c992" stroke-width="10" stroke-linejoin="round" paint-order="stroke"'
STEP = {'n': (0, -1), 's': (0, 1), 'e': (1, 0), 'w': (-1, 0), 'ne': (.7, -.7), 'nw': (-.7, -.7), 'se': (.7, .7), 'sw': (-.7, .7), 'u': (.7, -.7), 'd': (.7, .7)}

def label(x, y, s, size=34, fam='Fell', fill=INK, anchor='middle'):
    text(x, y, s, size, fam, fill, anchor, 0, HALO)

def poly(pts, fill, stroke=INK, w=2.2):
    a(f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round"/>')

def segd(px, py, u, v):
    (x1, y1), (x2, y2) = u, v
    dx, dy = x2 - x1, y2 - y1
    t = max(0, min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy or 1)))
    return math.hypot(px - x1 - t * dx, py - y1 - t * dy)

def arrow(p, q, f=.55):
    t = math.atan2(q[1] - p[1], q[0] - p[0])
    x, y = p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f
    poly([(x + 17 * math.cos(t), y + 17 * math.sin(t)), (x + 14 * math.cos(t + 2.5), y + 14 * math.sin(t + 2.5)), (x + 14 * math.cos(t - 2.5), y + 14 * math.sin(t - 2.5))], RED)


def draw(zone, D, cfg, out_jpg):
    random.seed(cfg.get('seed', 11))
    del out[:]
    short = lambda i: i[:-len(zone) - 1] if i.endswith('@' + zone) else i
    omit = set(cfg.get('omit', []))
    rooms = {i: r for i, r in D['rooms'].items()
             if 'sign' not in r and short(i) not in omit and not r['region'].startswith('Secret')}
    by_z = collections.defaultdict(list)
    for i, r in rooms.items():
        by_z[r['pos'][2]].append(i)
    ground = max(by_z, key=lambda z: len(by_z[z]))
    others = sorted((z for z in by_z if z != ground), reverse=True)
    W, cell, top = 2360, cfg.get('cell', 180), 520

    def place(ids, y0):
        xs, ys = [rooms[i]['pos'][0] for i in ids], [rooms[i]['pos'][1] for i in ids]
        c = min(cell, (W - 560) / max(1, max(xs) - min(xs)))
        x0 = (W - (max(xs) - min(xs)) * c) / 2
        return {i: (x0 + (rooms[i]['pos'][0] - min(xs)) * c, y0 + (max(ys) - rooms[i]['pos'][1]) * c) for i in ids}, (max(ys) - min(ys)) * c

    P, gh = place(by_z[ground], top)
    y, panels = top + gh + 340, []
    for z in others:
        pts, h = place(by_z[z], y + 190)
        panels.append((y, 'Above' if z > ground else 'Below', z - ground, pts))
        P.update(pts)
        y += h + 330
    H = int(y + 90)
    level = {i: rooms[i]['pos'][2] for i in P}

    links, oneway = set(), []
    for i in P:
        for d, t in rooms[i]['ex'].items():
            if t in P and level[t] == level[i] and d not in ('u', 'd'):
                links.add(tuple(sorted((i, t))))
                if i not in rooms[t]['ex'].values():
                    oneway.append((i, t))
    segs = [(P[u], P[v]) for u, v in links]

    wet = [P[i] for i in P if short(i) in cfg.get('water', [])]
    for x, y_ in wet:
        path(wob((x - cell / 2, y_), (x + cell / 2, y_), 5), '#8fa89a', 92, extra='stroke-opacity=".75"')
    placed = []
    for _ in range(9000):
        x, y_ = random.uniform(130, W - 130), random.uniform(330, top + gh + 150)
        near = min(math.hypot(x - px, y_ - py) for px, py in P.values())
        if near < 52 or near > cell * 1.25 or any(segd(x, y_, *s) < 36 for s in segs) or any(math.hypot(x - u, y_ - v) < 34 for u, v in placed):
            continue
        placed.append((x, y_))
        if cfg.get('terrain') == 'rock':
            if random.random() < .5:
                mountain(x, y_, random.uniform(10, 17))
            continue
        if random.random() < .82:
            tree(x, y_, random.uniform(13, 19), 'oak' if random.random() < .35 else 'pine')
        else:
            tuft(x, y_)

    roads = tuple(cfg.get('roads', []))
    for u, v in sorted(links):
        line = wob(P[u], P[v], 2.5)
        if roads and short(u).startswith(roads) and short(v).startswith(roads):
            path(line, INK, 24); path(line, '#eed9a6', 17)
        else:
            path(line, '#dcc08a', 11); path(line, INK, 3.4, extra='stroke-dasharray="11 8"')
    for u, v in oneway:
        arrow(P[u], P[v])

    for i, (x, y_) in P.items():
        for d, t in rooms[i]['ex'].items():
            beyond = D['rooms'].get(t, {}).get('sign')
            if not beyond or d not in STEP:
                continue
            dx, dy = STEP[d]
            ex, ey = x + dx * 78, y_ + dy * 78
            path(f'M{x} {y_} L{ex} {ey}', RED, 5, extra='stroke-dasharray="7 6"')
            poly([(ex, ey - 15), (ex + 15, ey), (ex, ey + 15), (ex - 15, ey)], RED)
            anchor = 'start' if dx > .5 and x < W - 450 else 'end' if dx < -.5 and x > 450 else 'middle'
            label(ex, ey + (48 if dy > .5 else -28), 'to ' + beyond, fill=RED, anchor=anchor)

    for i, (x, y_) in P.items():
        if short(i) in cfg.get('houses', []):
            poly([(x - 26, y_ - 16), (x + 26, y_ - 16), (x + 26, y_ + 22), (x - 26, y_ + 22)], '#e6d0a0')
            poly([(x - 33, y_ - 16), (x, y_ - 42), (x + 33, y_ - 16)], '#b8743f')
        a(f'<circle cx="{x}" cy="{y_}" r="10" fill="#e3c992" stroke="{INK}" stroke-width="3.5"/>')
        for d, dy in (('u', -20), ('d', 20)):
            if d in rooms[i]['ex'] and rooms[i]['ex'][d] in rooms:
                poly([(x - 36, y_ + dy - (-9 if d == 'u' else 9)), (x - 18, y_ + dy - (-9 if d == 'u' else 9)), (x - 27, y_ + dy + (-9 if d == 'u' else 9))], SEPIA)

    by_short = {short(i): p for i, p in P.items()}
    for s, (words, dx, dy, anchor) in cfg.get('labels', {}).items():
        x, y_ = by_short[s]
        label(x + dx, y_ + dy, words, anchor=anchor)
    for py, word, n, _ in panels:
        path(wob((300, py), (W - 300, py), 3, 40), INK, 3)
        label(W / 2, py + 75, cfg.get('levels', ['Above ground', 'Below ground'])[word == 'Below'] + (f' ({abs(n)})' if abs(n) > 1 else ''), 56, 'FellSC')

    cx = W - 520
    poly([(cx - 330, 105), (cx + 330, 95), (cx + 345, 265), (cx - 340, 275)], '#e6d0a0', INK, 4)
    text(cx, 160, 'A True Chart of', 34, 'Fell', INK, extra='font-style="italic"')
    name = cfg.get('name', D['title'])
    text(cx, 228, name, min(62, int(1100 / max(1, len(name)))), 'FellSC')
    ox, oy = 360, 265
    a(f'<circle cx="{ox}" cy="{oy}" r="88" fill="none" stroke="{INK}" stroke-width="2.4"/>')
    for k in range(8):
        t, L = k * math.pi / 4, 112 if k % 2 == 0 else 62
        poly([(ox + L * math.sin(t), oy - L * math.cos(t)), (ox + 17 * math.sin(t + 1.2), oy - 17 * math.cos(t + 1.2)), (ox, oy),
              (ox + 17 * math.sin(t - 1.2), oy - 17 * math.cos(t - 1.2))], INK if k % 2 == 0 else '#e6d0a0')
    for s, dx, dy, fill in (('N', 0, -128, RED), ('S', 0, 158, INK), ('E', 142, 12, INK), ('W', -142, 12, INK)):
        text(ox + dx, oy + dy, s, 40, 'FellSC', fill)

    art_layer = ''.join(out)
    del out[:]
    base, over = paper(W, H)
    svg = base + '<g filter="url(#ink)">' + art_layer + '</g>' + ''.join(over)
    page = f'<!doctype html><meta charset="utf-8"><style>{FONTS}body{{margin:0;width:{W}px;height:{H}px}}svg{{display:block}}</style>{svg}'
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1100 / W)
        pg.set_content(page)
        pg.evaluate('document.fonts.ready')
        pg.wait_for_timeout(2000)
        pg.screenshot(path=out_jpg, type='jpeg', quality=90)
        b.close()
    xy = {short(i): (round(x * 1100 / W), round(y_ * 1100 / W)) for i, (x, y_) in P.items()}
    from PIL import Image
    iw, ih = Image.open(out_jpg).size
    assert len(xy) == len(rooms) and len(set(xy.values())) == len(xy), 'two rooms share a spot'
    assert all(0 <= x < iw and 0 <= y_ < ih for x, y_ in xy.values()), 'a room is outside the image'
    return xy, (iw, ih)


def web_page(zone, title, size, folder):
    iw, ih = size
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · 2D Parchment map · Valhalla MUD</title>
<style>
body{{margin:0;background:#1a130b;color:#e9dcc0;font-family:Georgia,serif;text-align:center}}
header,footer{{padding:12px 16px}}h1{{margin:6px 0;font-size:22px}}
a{{color:#e8c878}}nav{{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;font-size:14px}}
#map{{display:block;width:100%;max-width:{iw}px;height:auto;margin:0 auto;cursor:zoom-in}}
#map.full{{width:{iw * 2}px;max-width:none;cursor:zoom-out}}
#wrap{{overflow:auto}}footer{{font-size:12px;opacity:.7}}
</style></head><body>
<header><nav><a href="https://adamstone80.github.io/valhalla-maps/">← Valhalla Maps</a><a href="../">3D and 2D map</a><a href="{zone}-parchment.jpg" download>Download image</a></nav>
<h1>{title} · 2D Parchment map</h1><div>Click or tap the chart to zoom in and out.</div></header>
<div id="wrap"><img id="map" src="{zone}-parchment.jpg" width="{iw}" height="{ih}" alt="Parchment map of {title}"></div>
<footer>Unofficial fan map from an in-game survey. The game is the final word.</footer>
<script>
var m=document.getElementById('map'),w=document.getElementById('wrap');
m.onclick=function(e){{var r=m.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;
var full=m.classList.toggle('full');if(full){{var n=m.getBoundingClientRect();w.scrollLeft=fx*n.width-w.clientWidth/2;window.scrollBy(0,n.top+fy*n.height-e.clientY)}}}};
</script></body></html>
"""
    open(f'{folder}/index.html', 'w').write(html)


if __name__ == '__main__':
    zone = sys.argv[1]
    out_dir = os.path.join(os.path.dirname(ROOT), 'package', zone)
    D = json.load(open(f'{ROOT}/{zone}/data.json'))
    cfg_file = f'{ROOT}/{zone}/parchment.json'
    cfg = json.load(open(cfg_file)) if os.path.exists(cfg_file) else {}
    folder = f'{ROOT}/{zone}/parchment'
    os.makedirs(folder, exist_ok=True)
    jpg, table = f'{folder}/{zone}-parchment.jpg', f'{folder}/{zone}-parchment-rooms.csv'
    if '--page-only' in sys.argv:
        from PIL import Image
        web_page(zone, D['title'], Image.open(jpg).size, folder)
        sys.exit()
    FONTS = (font('im-fell-english', 'Fell') + font('im-fell-english', 'Fell', 'italic') +
             font('im-fell-english-sc', 'FellSC') + font('caveat', 'Hand'))
    xy, size = draw(zone, D, cfg, jpg)
    with open(table, 'w', newline='') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(['room', 'x', 'y'])
        w.writerows([k, *xy[k]] for k in sorted(xy))
    web_page(zone, D['title'], size, folder)
    os.makedirs(out_dir, exist_ok=True)
    readme = (f'Map for the Valhalla web client: {zone}\n\n{zone}.jpg   {size[0]} x {size[1]} px, JPG. Copy to vme/www/img/{zone}.jpg\n'
              f'{zone}.csv   room,x,y ({len(xy)} rooms). Pixels from the top left to the room centre.\n\n'
              f'Zone file (vme/zone/{zone}.zon): set gmap(x,y) in these rooms from the CSV.\n'
              'Room names are from the in-game survey; check them against the zone file, then recompile and restart.\n')
    with zipfile.ZipFile(f'{out_dir}/{zone}-web-client.zip', 'w') as z:
        z.write(jpg, f'{zone}.jpg'); z.write(table, f'{zone}.csv'); z.writestr('README.txt', readme)
    print(zone, size, len(xy), 'rooms ->', out_dir)
