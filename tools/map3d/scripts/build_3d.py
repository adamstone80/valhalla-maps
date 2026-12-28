#!/usr/bin/env python3
"""Build a 3D Valhalla zone map (one self-contained HTML page).

  build_3d.py DATA OUT.html --zone "Isle of the Dead" --short "the Isle" [--bent rn_0039:w]

DATA is a survey page containing `const DATA={...}`, or the same object as a .json file.
All levels are laid out together so every staircase is vertical and every other exit keeps its
compass direction. --bent names a room:direction that the game's geometry makes diagonal.
Needs scipy, and node modules three + esbuild in the folder given by NODE_DIR (default: cwd).
"""
import argparse, html as H, json, os, shutil, subprocess, tempfile
import numpy as np
from scipy.optimize import linprog

ap = argparse.ArgumentParser()
ap.add_argument("data"); ap.add_argument("out")
ap.add_argument("--zone", required=True); ap.add_argument("--short", default="this zone")
ap.add_argument("--subtitle", default="Above, on and below the ground")
ap.add_argument("--bent", action="append", default=[])
ap.add_argument("--keep", action="store_true")  # use the x, y already in the data (hand-placed)
ap.add_argument("--stretch", action="append", default=[])  # room:direction drawn two squares long
ap.add_argument("--note", default="Unofficial fan map from an in-game survey. Monsters wander and respawn. The game is the final word.")
args = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__))
NODE = os.path.abspath(os.environ.get("NODE_DIR", "."))
src = open(args.data).read()
D = json.loads(src) if args.data.endswith(".json") else json.JSONDecoder().raw_decode(src[src.index("const DATA=") + 11:])[0]
R = {r["id"]: r for r in D["rooms"]}
for r in D["rooms"]:  # optional survey fields
    for k, v in (("short", r["id"].split("@")[0]), ("desc", ""), ("out", {}), ("flags", {}), ("mobs", []),
                 ("guards", []), ("items", []), ("dead", False), ("hidden", False), ("boss", "")):
        r.setdefault(k, v)
    r.pop("hunt", None); r.pop("why", None)
    r["x2"], r["y2"] = r["x"], r["y"]  # the survey's own grid, used by the 2D view
ids = list(R); ix = {k: i for i, k in enumerate(ids)}; N = len(ids)
BENT = {tuple(b.split(":")) for b in args.bent}
LONG = {tuple(b.split(":")) for b in args.stretch}

Aeq, Aub, bub, c = [], [], [], np.zeros(2 * N)
def row(a, b, s=1):
    v = np.zeros(2 * N); v[a] = s; v[b] = -s; return v
for r in D["rooms"]:
    for d, t in r["ex"].items():
        if t not in R or (r["short"], d) in BENT: continue
        a, b = ix[r["id"]], ix[t]
        if d in "ud":
            Aeq += [row(a, b), row(N + a, N + b)]
        elif len(d) == 2:  # diagonal: only the quadrant is fixed
            sx, sy = {"ne": (1, 1), "nw": (-1, 1), "se": (1, -1), "sw": (-1, -1)}[d]
            Aub += [row(a, b, sx), row(N + a, N + b, sy)]; bub += [-1, -1]
            c[b] += sx; c[a] -= sx; c[N + b] += sy; c[N + a] -= sy
        else:
            same, along, s = {"e": (N, 0, 1), "w": (N, 0, -1), "n": (0, N, 1), "s": (0, N, -1)}[d]
            Aeq.append(row(same + a, same + b))
            Aub.append(row(along + a, along + b, s)); bub.append(-2 if (r["short"], d) in LONG else -1)
            c[along + b] += s; c[along + a] -= s
if not args.keep:
    res = linprog(c, A_ub=Aub, b_ub=bub, A_eq=Aeq, b_eq=np.zeros(len(Aeq)), bounds=[(-200, 200)] * (2 * N))
    assert res.status == 0, "no layout fits: find the conflicting exit and pass it with --bent (" + res.message + ")"
    for k, i in ix.items():
        R[k]["x"], R[k]["y"] = round(float(res.x[i])), round(float(res.x[N + i]))
    for r in D["rooms"]:
        r.pop("hunt", None); r.pop("why", None)
    # a room whose exits are all bent has no constraint: set it just below the middle of its neighbours
    for r in R.values():
        out = all((r["short"], d) in BENT for d, t in r["ex"].items() if t in R)
        into = all((o["short"], d) in BENT for o in R.values() for d, t in o["ex"].items() if t == r["id"])
        free = out and into  # a straight exit in or out already fixes its place
        nb = [R[t] for t in r["ex"].values() if t in R]
        if free and nb:
            r["x"] = round(sum(o["x"] for o in nb) / len(nb)); r["y"] = min(o["y"] for o in nb) - 1
    # parts of a zone that only join through another zone have no fixed position: set them side by side
    adj = {k: set() for k in R}
    for r in R.values():
        for t in r["ex"].values():
            if t in R: adj[r["id"]].add(t); adj[t].add(r["id"])
    parts, seen = [], set()
    for k in R:
        if k in seen: continue
        part, todo = [], [k]; seen.add(k)
        while todo:
            a = todo.pop(); part.append(R[a])
            for b in adj[a] - seen: seen.add(b); todo.append(b)
        parts.append(part)
    if len(parts) > 1:
        parts.sort(key=len, reverse=True)
        edge, mid = None, None
        for p in parts:
            lo, hi = min(r["x"] for r in p), max(r["x"] for r in p)
            cy = (min(r["y"] for r in p) + max(r["y"] for r in p)) // 2
            if edge is None: edge, mid = hi, cy; continue
            dx, dy = edge + 3 - lo, mid - cy
            for r in p: r["x"] += dx; r["y"] += dy
            edge = hi + dx
if not any(r["x2"] or r["y2"] for r in D["rooms"]):  # no survey grid: the 2D view uses this layout
    for r in D["rooms"]:
        r["x2"], r["y2"] = r["x"], r["y"]

# checks: unique positions, vertical stairs, straight directed exits, crossings
import collections as _c
_d = [k for k, v in _c.Counter((r["x"], r["y"], r["z"]) for r in R.values()).items() if v > 1]
assert not _d, "two rooms share a spot: " + str([[r["short"] for r in R.values() if (r["x"], r["y"], r["z"]) == k] for k in _d])
V = {"n": (0, 1), "s": (0, -1), "e": (1, 0), "w": (-1, 0)}
segs = []
for r in R.values():
    for d, t in r["ex"].items():
        o = R[t]; dx, dy = o["x"] - r["x"], o["y"] - r["y"]
        if (r["short"], d) in BENT: continue
        if d in "ud": assert (dx, dy) == (0, 0), (r["short"], d)
        elif len(d) == 2:
            sx, sy = {"ne": (1, 1), "nw": (-1, 1), "se": (1, -1), "sw": (-1, -1)}[d]
            assert dx * sx > 0 and dy * sy > 0, (r["short"], d)
            segs.append((r["z"], frozenset((r["id"], t)), (r["x"], r["y"]), (o["x"], o["y"])))
        else:
            assert dx * V[d][1] == dy * V[d][0] and dx * V[d][0] + dy * V[d][1] > 0, (r["short"], d)
            segs.append((r["z"], frozenset((r["id"], t)), (r["x"], r["y"]), (o["x"], o["y"])))
segs = list({s[1]: s for s in segs}.values())
def on(p, a, b): return min(a[0], b[0]) <= p[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= p[1] <= max(a[1], b[1])
cross = []
for i, (z, k, a, b) in enumerate(segs):
    for z2, k2, p, q in segs[i + 1:]:
        if z != z2 or k & k2: continue
        if max(min(a[0], b[0]), min(p[0], q[0])) <= min(max(a[0], b[0]), max(p[0], q[0])) and \
           max(min(a[1], b[1]), min(p[1], q[1])) <= min(max(a[1], b[1]), max(p[1], q[1])):
            cross.append([sorted(R[x]["short"] for x in k), sorted(R[x]["short"] for x in k2)])
thru = [(R[x]["short"] for x in k) for z, k, a, b in segs for r in R.values()
        if r["z"] == z and r["id"] not in k and on((r["x"], r["y"]), a, b)]
print("corridor crossings:", cross, "| corridors through rooms:", len(thru))

# esbuild resolves "three" from the entry file's folder, so bundle from a copy beside node_modules
tmp = tempfile.mkdtemp(dir=NODE)
for f in ("map3d.js", "map2d.js", "scenery.js", "udgaard.js", "mtchen.js", "yamato.js", "haon.js", "around.js"):
    shutil.copy(f"{HERE}/{f}", tmp)
js = subprocess.run(["npx", "esbuild", f"{tmp}/map3d.js", "--bundle", "--minify", "--format=iife"],
                    capture_output=True, text=True, check=True, cwd=NODE).stdout
shutil.rmtree(tmp)
fonts = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=IM+Fell+English+SC&family=IM+Fell+English:ital@0;1&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">'
css = "<style>\n" + open(f"{HERE}/../assets/base.css").read()
css += """
.home{display:inline-block;margin-bottom:6px;font-size:13px;color:var(--gold);text-decoration:none}
.home:hover,.home:focus-visible{text-decoration:underline}
#search{min-width:180px}
canvas{display:block}
body:not(.m2) .only2d,body.m2 .only3d,body.m2 #mapwrap canvas{display:none!important}
#map2{touch-action:none}
#help{display:flex;flex-wrap:wrap;gap:6px 26px;padding:10px 20px;border-top:1px solid var(--line);background:var(--panel);font-size:13px;color:var(--dim)}
#help b{color:var(--ink);font-weight:500}#help h3{margin:0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold)}
main{min-height:560px}
canvas{display:block;touch-action:none;cursor:grab}
.compass{position:absolute;left:14px;top:14px;width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--panel2);pointer-events:none}
#needle{position:absolute;inset:0;text-align:center;font-size:13px;color:var(--gold);font-weight:600;line-height:18px}
.btn{background:var(--panel2);border:1px solid var(--line);color:var(--ink);padding:7px 14px;border-radius:999px;cursor:pointer;font-size:13px}
#levels{display:flex;flex-wrap:wrap;gap:6px}
.mood{margin:12px 0 10px;padding:12px 14px;border-radius:10px;font-family:'IM Fell English',serif;font-style:italic;font-size:16px;border-left:4px solid var(--c);background:linear-gradient(100deg,color-mix(in srgb,var(--c) 28%,transparent),transparent)}
@media (max-width:900px){header{padding:12px 14px}.sub{display:none}}
</style>"""
data = json.dumps(D, ensure_ascii=False).replace("</", "<\\/")
html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{H.escape(args.zone)} · Valhalla MUD map</title>
<meta name="claude:search" content="Rotatable 3D and flat 2D map of the {H.escape(args.zone)} zone in the Valhalla MUD, with layers above, on and below ground joined by vertical stairs. Drag to orbit, zoom, search rooms or monsters and click a room for details. Fan-made game map.">
{fonts}
{css}
</head>
<body>
<header><a class="home" href="https://adamstone80.github.io/valhalla-maps/">← Valhalla Maps</a><h1>{H.escape(args.zone)}</h1><div class="sub">{H.escape(args.subtitle)}</div>
<div class="bar"><div class="tabs" role="group" aria-label="View"><button class="tab" data-mode="2d">2D</button><button class="tab" data-mode="3d">3D</button></div>
<div class="tabs only2d" id="tabs"></div><div id="levels" class="only3d"></div>
<label class="toggle only3d">Layer spacing <input type="range" id="gap" min="4" max="20" value="10"></label>
<label class="toggle only3d"><input type="checkbox" id="scene" checked>Scenery</label>
<label class="toggle"><input type="checkbox" id="names" checked>Room names</label>
<button class="btn only3d" id="home">3D view</button><button class="btn only3d" id="top">Top down</button>
<input id="search" placeholder="Search rooms or monsters…"></div></header>
<main><div id="mapwrap"><svg id="map2" class="only2d" xmlns="http://www.w3.org/2000/svg"></svg><div class="compass only3d"><div id="needle">N</div></div><div id="tip"></div>
<div class="zoom"><button id="zin">+</button><button id="zout">−</button><button id="zfit" class="only2d" title="Fit">⤢</button></div></div><aside id="panel"></aside></main>
<section id="help" aria-label="How to move the map"><h3>Controls</h3>
<span class="only3d"><b>Rotate:</b> drag (touch: one finger)</span>
<span class="only3d"><b>Slide:</b> right-drag, or Shift + drag (touch: two fingers)</span>
<span class="only2d"><b>Slide:</b> drag</span>
<span><b>Zoom:</b> scroll (touch: pinch)</span>
<span><b>Room details:</b> click or tap a room<span class="only3d">, then <b>Look closer</b></span></span>
<span><b>Re-centre:</b> <span class="only3d">3D view or Top down</span><span class="only2d">⤢</span></span></section>
<footer>{H.escape(args.note)} 3D drawing by three.js (MIT).</footer>
<script>window.DATA={data};window.ZONE={json.dumps({"short": args.short})};</script>
<script>{js.replace('</script', '<\\/script')}</script>
</body>
</html>"""
os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
open(args.out, "w").write(html)
print("rooms", N, "bytes", len(html))
