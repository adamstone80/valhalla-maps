#!/usr/bin/env python3
"""Build isledead/3d/index.html from the in-game survey data (isledead/survey/index.html).

All levels are laid out together so every staircase is vertical and every other exit keeps
its compass direction. Needs scipy, and node modules three + esbuild (NODE_PATH or ./node_modules).
"""
import json, os, re, subprocess, sys
import numpy as np
from scipy.optimize import linprog

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(f"{HERE}/isledead/survey/index.html").read()
D, _ = json.JSONDecoder().raw_decode(src[src.index("const DATA=") + 11:])
R = {r["id"]: r for r in D["rooms"]}
ids = list(R); ix = {k: i for i, k in enumerate(ids)}; N = len(ids)
BENT = {("rn_0039", "w")}  # one-way exit that is diagonal in the game's own geometry

Aeq, Aub, bub, c = [], [], [], np.zeros(2 * N)
def row(a, b, s=1):
    v = np.zeros(2 * N); v[a] = s; v[b] = -s; return v
for r in D["rooms"]:
    for d, t in r["ex"].items():
        if t not in R or (r["short"], d) in BENT: continue
        a, b = ix[r["id"]], ix[t]
        if d in "ud":
            Aeq += [row(a, b), row(N + a, N + b)]
        else:
            same, along, s = {"e": (N, 0, 1), "w": (N, 0, -1), "n": (0, N, 1), "s": (0, N, -1)}[d]
            Aeq.append(row(same + a, same + b))
            Aub.append(row(along + a, along + b, s)); bub.append(-1)
            c[along + b] += s; c[along + a] -= s
res = linprog(c, A_ub=Aub, b_ub=bub, A_eq=Aeq, b_eq=np.zeros(len(Aeq)), bounds=[(-200, 200)] * (2 * N))
assert res.status == 0, res.message
for k, i in ix.items():
    R[k]["x"], R[k]["y"] = round(float(res.x[i])), round(float(res.x[N + i]))
for r in D["rooms"]:
    r.pop("hunt", None); r.pop("why", None)

# checks: unique positions, vertical stairs, straight directed exits, crossings
assert len({(r["x"], r["y"], r["z"]) for r in R.values()}) == N, "two rooms share a spot"
V = {"n": (0, 1), "s": (0, -1), "e": (1, 0), "w": (-1, 0)}
segs = []
for r in R.values():
    for d, t in r["ex"].items():
        o = R[t]; dx, dy = o["x"] - r["x"], o["y"] - r["y"]
        if (r["short"], d) in BENT: continue
        if d in "ud": assert (dx, dy) == (0, 0), (r["short"], d)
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

js = subprocess.run(["npx", "esbuild", f"{HERE}/tools/isle3d.js", "--bundle", "--minify", "--format=iife"],
                    capture_output=True, text=True, check=True, cwd=os.environ.get("NODE_DIR", HERE)).stdout
css = src[src.index("<style>"):src.index("</style>")]
fonts = re.search(r'<link rel="preconnect".*?rel="stylesheet">', src, re.S).group(0)
css += """
.home{display:inline-block;margin-bottom:6px;font-size:13px;color:var(--gold);text-decoration:none}
.home:hover,.home:focus-visible{text-decoration:underline}
#search{min-width:180px}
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
<title>Isle of the Dead in 3D · Valhalla MUD map</title>
<meta name="claude:search" content="Rotatable 3D map of the Isle of the Dead zone in the Valhalla MUD, with layers above, on and below ground joined by vertical stairs. Drag to orbit, zoom, search rooms or monsters and click a room for details. Fan-made game map.">
{fonts}
{css}
</head>
<body>
<header><a class="home" href="https://adamstone80.github.io/valhalla-maps/">← Valhalla Maps</a><h1>Isle of the Dead</h1><div class="sub">Above, on and below the ground</div>
<div class="bar"><div id="levels"></div>
<label class="toggle">Layer spacing <input type="range" id="gap" min="4" max="20" value="10"></label>
<label class="toggle"><input type="checkbox" id="scene" checked>Scenery</label>
<label class="toggle"><input type="checkbox" id="names" checked>Room names</label>
<button class="btn" id="home">3D view</button><button class="btn" id="top">Top down</button>
<input id="search" placeholder="Search rooms or monsters…"></div></header>
<main><div id="mapwrap"><div class="compass"><div id="needle">N</div></div><div id="tip"></div>
<div class="zoom"><button id="zin">+</button><button id="zout">−</button></div></div><aside id="panel"></aside></main>
<section id="help" aria-label="How to move the map"><h3>Controls</h3>
<span><b>Rotate:</b> drag (touch: one finger)</span>
<span><b>Slide:</b> right-drag, or Shift + drag (touch: two fingers)</span>
<span><b>Zoom:</b> scroll (touch: pinch)</span>
<span><b>Room details:</b> click or tap a room, then <b>Look closer</b></span>
<span><b>Re-centre:</b> 3D view or Top down</span></section>
<footer>Unofficial fan map from an in-game survey. The game is the final word. 3D drawing by three.js (MIT).</footer>
<script>window.DATA={data};</script>
<script>{js.replace('</script', '<\\/script')}</script>
</body>
</html>"""
os.makedirs(f"{HERE}/isledead/3d", exist_ok=True)
open(f"{HERE}/isledead/3d/index.html", "w").write(html)
print("rooms", N, "bytes", len(html))
