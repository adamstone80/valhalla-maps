#!/usr/bin/env python3
"""Build pit2/index.html, the 2D and 3D map of the Lower Pits (pit2), from the in-game survey pit2/data.json.

The first room over each boundary comes from pit/data.json.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/pit2/data.json"))
PIT = json.load(open(f"{HERE}/pit/data.json"))["rooms"]
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "u": "d", "d": "u"}
REGIONS = {
    "Burial Passages": ["#c9a46a", "From the golden room: mummies, a grand hall and a burial chamber."],
    "Dank Catacombs": ["#7fa86a", "From the platinum room: flooded catacombs. A boat helps."],
    "Massive Tower": ["#b39ddb", "From the mirror room: a great tower with a library and a wizard."],
    "Caverns of Doom": ["#c9605c", "North of the smithy: scavengers, zombies and corpse eaters."],
    "Torture Chambers": ["#5f8fd0", "Up from the bed room: the blue room to the smithy."],
    "Fire Tunnels": ["#e8803a", "Down from the ark room: magma, steam and glass tunnels."],
    "Beyond: The Pit": ["#e06aa8", "Previous zone: click a room to open the Pit map there."],
}
def region(n):
    if n.startswith(("bur_", "grand")): return "Burial Passages"
    if n.startswith("dank_"): return "Dank Catacombs"
    if n.startswith(("first_", "second_", "third_", "fourth_", "corridor", "librar", "wiz_", "tow_", "aro_")): return "Massive Tower"
    if n.startswith("cav_"): return "Caverns of Doom"
    if n in ("blue_room", "oak_room", "rack", "guil", "gallows", "pit", "smithy"): return "Torture Chambers"
    return "Fire Tunnels"
def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}

dot = D["dot"]; ids = list(D["rooms"])
# depth: 0 is the level of the Lower Domain doors; walk up/down from where each part joins the Pit
START = {"bur_pass@pit2": 0, "dank_pass@pit2": 0, "tow_pass1@pit2": 0, "ent_1@pit2": -1, "blue_room@pit2": 1}
z = dict(START); todo = list(START)
while todo:
    a = todo.pop()
    for d, b in dot.get(a, {}).items():
        if b in ids and b not in z: z[b] = z[a] + {"u": 1, "d": -1}.get(d[0], 0); todo.append(b)
assert set(z) == set(ids), set(ids) - set(z)

rooms = []
def add(i, r, reg, depth, ex, **extra):
    rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "x": 0, "y": 0, "z": depth, "region": reg, "ex": ex,
                  "out": {}, "flags": flags(r["flags"]), "guards": [], "mobs": r["seen"], "items": [], **extra})
for i in ids:
    add(i, D["rooms"][i], region(i.split("@")[0]), z[i], {d[0]: t for d, t in dot[i].items()}, boss="")
for i in ids:
    for d, t in list(rooms[ids.index(i)]["ex"].items()):
        if not t.endswith("@pit"): continue
        r = {**PIT[t], "seen": [s for s in PIT[t]["seen"] if "pedestal" not in s and "parchment" not in s]}
        add(t, r, "Beyond: The Pit", z[i] + {"u": 1, "d": -1}.get(d, 0), {BACK[d]: i}, sign="The Pit", link="../pit/")
NAMES = {4: "Tower top", 3: "Tower, fourth", 2: "Tower, third", 1: "Second floor & torture", 0: "Passages & caverns",
         -1: "Dark tunnel", -2: "Magma"}
levels = [{"z": d, "name": NAMES.get(d, f"Level {d}")} for d in sorted({r["z"] for r in rooms}, reverse=True)]
used = {r["region"] for r in rooms}
with tempfile.TemporaryDirectory() as tmp:
    json.dump({"rooms": rooms, "levels": levels, "regions": {k: {"c": c, "note": n} for k, (c, n) in REGIONS.items() if k in used}},
              open(f"{tmp}/map.json", "w"), ensure_ascii=False)
    subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json", f"{HERE}/pit2/index.html",
                    "--bent", "cav_doom1:e", "--bent", "cav_doom12:e", "--bent", "path_4:w", "--zone", "The Lower Pits", "--short", "the Lower Pits", "--subtitle", "Catacombs, a tower, caverns and fire below the Pit",
                    "--note", "Unofficial fan map from an in-game survey of 24 December 2026. The parts join only through the Pit. Grisly rooms are shown with symbols. The game is the final word."],
                   check=True, env={**os.environ, "NODE_DIR": HERE})
