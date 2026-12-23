#!/usr/bin/env python3
"""Build pit/index.html, the 2D and 3D map of The Pit, from the in-game survey pit/data.json.

The first room over each boundary comes with the survey (pit2) or from deathlink/map.json.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/pit/data.json"))
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "u": "d", "d": "u"}
REGIONS = {
    "Upper Tunnels": ["#c9a46a", "Entry, the square tunnels and the wardens' rooms."],
    "Round & Shattered Tunnels": ["#9a8f86", "Round, polished and shattered tunnels up to the Great Gate."],
    "The Lower Domain": ["#d8c25a", "Temple chambers and the three portals."],
    "Harnack Caverns": ["#8fa0b0", "Black tunnels and granite caverns. Not joined on foot: beyond a portal."],
    "Ageless Chambers": ["#63b59a", "Dismal tunnels and the ageless chambers. Not joined on foot: beyond a portal."],
    "Endless Stair": ["#b39ddb", "Six flights down from below the third portal."],
    "Ancient Temple": ["#c9605c", "The temple, its aisles and the lair of Greyarnek."],
    "Beyond: Lower Pits": ["#e06aa8", "Next zone (pit2): click a room to open the Lower Pits map there."],
    "Beyond: Sanctuary End": ["#e06aa8", "Next zone: click a room to open the Sanctuary End map there."],
}
def region(n):
    if n in ("enter_pit", "ent_tun") or n.startswith(("sq_", "warden")): return "Upper Tunnels"
    if n.startswith(("rnd_", "rn_013", "shat_")) or n == "great_gate": return "Round & Shattered Tunnels"
    if n.startswith(("below_port1", "black_", "gran_", "balrog")): return "Harnack Caverns"
    if n.startswith(("below_port2", "dis_", "age_")): return "Ageless Chambers"
    if n.startswith(("below_p3", "end_st")): return "Endless Stair"
    if n.startswith(("anc_", "east_", "west_", "lair")): return "Ancient Temple"
    return "The Lower Domain"
def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}
ITEMS = ("pedestal", "parchment")

# depth: walk the up/down exits from each part's first room
dot = D["dot"]; ids = [i for i in D["rooms"] if i.endswith("@pit")]
START = {"enter_pit@pit": 0, "below_port1@pit": -4, "below_port2@pit": -4, "below_p3@pit": -4}
z = dict(START); todo = list(START)
while todo:
    a = todo.pop()
    for d, b in dot.get(a, {}).items():
        if b in ids and b not in z: z[b] = z[a] + {"u": 1, "d": -1}.get(d[0], 0); todo.append(b)
assert set(z) == set(ids), set(ids) - set(z)

rooms = []
def add(i, reg, depth, ex, **extra):
    r = D["rooms"][i]
    rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "x": 0, "y": 0, "z": depth, "region": reg, "ex": ex,
                  "out": {}, "flags": flags(r["flags"]), "guards": [],
                  "mobs": [s for s in r["seen"] if not any(w in s for w in ITEMS)],
                  "items": [s for s in r["seen"] if any(w in s for w in ITEMS)], **extra})
for i in ids:
    n = i.split("@")[0]
    add(i, region(n), z[i], {d[0]: t for d, t in dot[i].items()},
        boss="Greyarnek" if n == "lair3" else "")
# exits in the zone file that the game does not list: hidden, not yet searched
HIDDEN = {"rnd_tun4@pit": "west, to the Ancient Room", "mirror_rm@pit": "west, to the Lower Pits", "ark_rm@pit": "down, to the Lower Pits"}
for r in rooms:
    if r["id"] in HIDDEN: r["items"].append(f"Hidden exit {HIDDEN[r['id']]} (not shown by the game)")
# boundary rooms
DL = {r["id"]: r for r in json.load(open(f"{HERE}/deathlink/map.json"))["rooms"]}
for i in ids:
    for d, t in list(rooms[ids.index(i)]["ex"].items()):
        if t.endswith("@pit"): continue
        depth = z[i] + {"u": 1, "d": -1}.get(d, 0)
        if t.endswith("@pit2"):
            back = {BACK[d]: i} if BACK[d] in [x[0] for x in D["rooms"][t]["listed"]] else {}
            add(t, "Beyond: Lower Pits", depth, back, sign="Lower Pits", link="../pit2/")
        else:
            n = DL[t]
            rooms.append({**n, "x": 0, "y": 0, "z": depth, "region": "Beyond: Sanctuary End", "out": {},
                          "ex": {BACK[d]: i}, "sign": "Sanctuary End", "link": "../deathlink/"})
NAMES = {1: "Sanctuary End (above)", 0: "Entry", -1: "Square tunnels", -2: "Round tunnels", -3: "Lower Domain",
         -4: "Beyond the portals", -11: "Ancient Temple"}
levels = [{"z": d, "name": NAMES.get(d, f"Stair {-4 - d}")} for d in sorted({r["z"] for r in rooms}, reverse=True)]
used = {r["region"] for r in rooms}
with tempfile.TemporaryDirectory() as tmp:
    json.dump({"rooms": rooms, "levels": levels, "regions": {k: {"c": c, "note": n} for k, (c, n) in REGIONS.items() if k in used}},
              open(f"{tmp}/map.json", "w"), ensure_ascii=False)
    subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json", f"{HERE}/pit/index.html",
                    "--zone", "The Pit", "--short", "the Pit", "--subtitle", "From the entry tube down to the Ancient Temple",
                    "--bent", "lair3:e", "--bent", "lair3:w", "--bent", "east_aisle4:s", "--bent", "west_aisle4:s", "--stretch", "silver_rm:e",
                    "--note", "Unofficial fan map from an in-game survey of 24 December 2026. Three parts are reached through portals, not exits, and their depth here is only for layout. The game is the final word."],
                   check=True, env={**os.environ, "NODE_DIR": HERE})
