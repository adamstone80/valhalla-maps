#!/usr/bin/env python3
"""Build mt_chen/index.html, the 2D and 3D map of the Holy Mount Chen, from the in-game survey mt_chen/data.json.

data.json holds the zone's rooms, their exits and the first room over each boundary.
The Quest Control Room is left out: it has no exits and players are not meant to be there.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/mt_chen/data.json"))
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "ne": "sw", "sw": "ne", "nw": "se", "se": "nw"}
REGIONS = {
    "Imperial Highway": ["#d8b878", "The old pilgrim road from Yamato south to the mountain."],
    "Imperial Forest": ["#6aa850", "A maze of trees, briars and hunting beasts."],
    "Temple of the Celestial Dragon": ["#c9605c", "The steps and halls inside Mt Chen."],
    "Halls of the Seasons": ["#e8c860", "Four murals and four jewelled statues."],
    "The Wheel of Time": ["#b39ddb", "A wind-scoured circle of tunnel around the inner temple."],
    "Beyond: Mt Chen": ["#e06aa8", "Next zone: the first room through each exit."],
}
HIGHWAY = {"imp01", "imp03", "imp07", "imp12", "imp18", "imp25", "imp31", "imp36", "imp40", "imp42"}
def region(n):
    if n.startswith("imp"): return "Imperial Highway" if n in HIGHWAY else "Imperial Forest"
    if "_sect" in n: return "Halls of the Seasons"
    if n.startswith("wheel"): return "The Wheel of Time"
    return "Temple of the Celestial Dragon"
def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}
THINGS = ("statue", "pool of water", "hollow log", "pouch", "gift", "dragon's head")
rooms = []
def add(i, reg, ex, **extra):
    r = D["rooms"][i]
    thing = lambda s: any(w in s for w in THINGS)
    rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "x": r["pos"][0], "y": r["pos"][1], "z": 0, "region": reg, "ex": ex,
                  "out": {}, "flags": flags(r["flags"]), "guards": [], "mobs": [s for s in r["seen"] if not thing(s)],
                  "items": [s for s in r["seen"] if thing(s)] + D["notes"].get(i, []), **extra})
for i, ex in D["dot"].items():
    add(i, region(i.split("@")[0]), dict(ex), boss="")
ZONES = {"yamato": "Yamato", "yamruins": "Yamato Ruins"}
for i, ex in D["dot"].items():
    for d, t in ex.items():
        if t in D["dot"] or any(r["id"] == t for r in rooms): continue
        add(t, "Beyond: Mt Chen", {BACK[d]: i}, sign=ZONES[t.split("@")[1]], link=f"../{t.split('@')[1]}/")
with tempfile.TemporaryDirectory() as tmp:
    json.dump({"rooms": rooms, "levels": [{"z": 0, "name": "Mt Chen"}], "focus": "imp01@mt_chen", "wrap2d": True,
               "regions": {k: {"c": c, "note": n} for k, (c, n) in REGIONS.items()}}, open(f"{tmp}/map.json", "w"), ensure_ascii=False)
    subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json", f"{HERE}/mt_chen/index.html",
                    "--keep", "--zone", "The Holy Mount Chen", "--short", "Mt Chen", "--subtitle", "Imperial Highway, temple and the Wheel of Time",
                    "--note", "Unofficial fan map from an in-game survey of 28 December 2026. This area is restricted to donors. Monsters wander. The game is the final word."],
                   check=True, env={**os.environ, "NODE_DIR": HERE})
