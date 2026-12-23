#!/usr/bin/env python3
"""Build isledead/index.html, the 2D and 3D Isle of the Dead map, from isledead/data.json.

The first room over each Sanctuary End boundary comes from deathlink/map.json (run build_deathlink.py
first) and links to the Sanctuary End map. Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(f"{HERE}/isledead/data.json").read()
D = json.loads(src)
DL = {r["id"].split("@")[0]: r for r in json.load(open(f"{HERE}/deathlink/map.json"))["rooms"]}
STEP = {"n": (0, 1, 0), "s": (0, -1, 0), "e": (1, 0, 0), "w": (-1, 0, 0), "u": (0, 0, 1), "d": (0, 0, -1)}
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "u": "d", "d": "u"}
taken = {(r["x"], r["y"], r["z"]) for r in D["rooms"]}
new = []
for r in D["rooms"]:
    for d, label in list(r.get("out", {}).items()):
        key = label[label.index("(") + 1:-1].replace(" ", "_")
        n = DL[key]; dx, dy, dz = STEP[d]
        x, y, z = r["x"] + dx, r["y"] + dy, r["z"] + dz
        while dz == 0 and (x, y, z) in taken: x, y = x + dx, y + dy  # keep the 2D grid free of overlaps
        taken.add((x, y, z))
        r["ex"][d] = n["id"]; del r["out"][d]
        new.append({**n, "x": x, "y": y, "z": z, "region": "Beyond: Sanctuary End", "out": {},
                    "ex": {BACK[d]: r["id"]}, "sign": "Sanctuary End", "link": "../deathlink/"})
D["rooms"] += new
D["regions"]["Beyond: Sanctuary End"] = {"c": "#e06aa8", "note": "Next zone: click a room to open the Sanctuary End map there."}
with tempfile.TemporaryDirectory() as tmp:
    json.dump(D, open(f"{tmp}/map.json", "w"), ensure_ascii=False)
    subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json",
                    f"{HERE}/isledead/index.html", "--zone", "Isle of the Dead", "--short", "the Isle", "--bent", "rn_0039:w",
                    "--note", "Unofficial fan map from an in-game survey of 19 and 24 December 2026. Monsters wander and respawn. The game is the final word."],
                   check=True, env={**os.environ, "NODE_DIR": HERE})
