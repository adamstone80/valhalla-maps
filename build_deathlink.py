#!/usr/bin/env python3
"""Build deathlink/index.html, the 2D and 3D Sanctuary End map, from the in-game survey deathlink/data.json.

deathlink/neighbours.json holds the first room over each zone boundary.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/deathlink/data.json")); NB = json.load(open(f"{HERE}/deathlink/neighbours.json"))
V = {"n": (0, 1), "s": (0, -1), "e": (1, 0), "w": (-1, 0), "u": (0, 0), "d": (0, 0)}
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "u": "d", "d": "u"}
REGIONS = {
    "Town Streets": ["#a9b4bd", "The lanes on both sides of the Chaste Way."],
    "Shops and Houses": ["#d9a95c", "Bank, silversmith, baker, post office and other trades."],
    "Underwood Inn": ["#b8704c", "Tavern, bar, rooms upstairs and the wine cellar."],
    "Rough Tunnel": ["#8d7b6d", "A rough hewn tunnel from Djardin Way down to the pit."],
    "Old Road": ["#b9a36a", "The clearing, the old road and the small path to the shore."],
    "Beach and Waves": ["#5fa8d3", "The beachhead and eight rooms of open water. A boat is needed."],
    "Cemetery Path": ["#9aa57e", "The narrow path between Main Street and the cemetery."],
    "Tower Rooms": ["#9d86d0", "Isildur's antechamber and the west tower."],
    "Beyond: Isle of the Dead": ["#e06aa8", "Next zone: the first room on the Isle of the Dead."],
    "Beyond: Cemetery": ["#c85fd0", "Next zone: the cemetery gate."],
    "Beyond: Thieves' Forest": ["#f07c8c", "Next zone: a date grove on the Trade Road."],
    "Beyond: The Pit": ["#e0524a", "Next zone: the room below the pit."],
}
def region(n, title):
    if n.startswith("cemlin"): return "Cemetery Path"
    if n.startswith("water") or n == "beach_head": return "Beach and Waves"
    if n == "clearing" or n.startswith("path"): return "Old Road"
    if n in ("private", "west_tower"): return "Tower Rooms"
    if n in ("rn_x", "rn_y", "rn_z", "rn_aa", "rn_bb", "wine_cellar", "hallway", "hall1", "bed1", "bed2"): return "Underwood Inn"
    if n in ("rn_jj", "rn_kk", "rn_ll", "rn_mm", "rn_nn", "rn_oo"): return "Rough Tunnel"
    if title.startswith(("The ", "A Ramsh", "Post", "Rest", "Kitch")): return "Shops and Houses"
    return "Town Streets"
def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}
Z = {"wine_cellar": -1, "hallway": 1, "hall1": 1, "bed1": 1, "bed2": 1, "west_tower": 1}
PEOPLE = r"alchemist stands|baker stands|cooking food|Postman|silversmith stands"
def who(look):
    after = look.split("Exits:", 1)[-1].split("\n")[1:]
    return [l.strip() for l in after if l.strip() and not re.search(r"arrived|leaves|^\d+m/|^\[|^Unit|wstat", l)]

rooms = []
for i in D["order"]:
    r = D["rooms"][i]; n = i.split("@")[0]; seen = who(r.get("look", ""))
    rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "z": Z.get(n, 0), "region": region(n, r["title"]),
                  "ex": dict(D["dot"][i]), "out": {}, "flags": flags(r["flags"]),
                  "guards": ["Sanctuarian Royal Order"] if any("Sanctuarian" in l for l in seen) else [],
                  "items": [l for l in seen if re.search(PEOPLE, l) or "barrel" in l], "mobs": []})
# the first room over each boundary
NEXT = {  # id: (z, monsters, guards, also here)
    "rn_0004@isledead": (0, ["Fiend"], [], ["A big sign on a post"]),
    "rn_0006@isledead": (0, [], [], ["A weatherbeaten sign"]),
    "rn_0013@isledead": (0, [], ["Sanctuarian Royal Order", "Sanctuarian Priest"], []),
    "rn_0017@isledead": (0, [], ["Sanctuarian Royal Order"], []),
    "rn_0031@isledead": (0, [], [], []),
    "rn_0107@isledead": (-1, ["Ulthar the lich"], [], []),
    "cemetery_gate@cemetery": (0, [], [], []),
    "ft99@fthieves": (0, ["Sasanian guard"], [], []),
    "enter_pit@pit": (-1, ["Daemon hound"], [], []),
}
ZONE = {"isledead": "Isle of the Dead", "cemetery": "Cemetery", "fthieves": "Thieves' Forest", "pit": "The Pit"}
for i, (z, mobs, guards, items) in NEXT.items():
    r = NB[i]; ex = {}
    for a in rooms:
        for d, t in a["ex"].items():
            if t == i and BACK[d] in r["listed"] and i != "rn_0107@isledead":
                # the Landing's south exit goes elsewhere on the Isle, not back to the antechamber
                if not (i == "rn_0004@isledead" and d == "n"): ex[BACK[d]] = a["id"]
    rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "z": z, "region": "Beyond: " + ZONE[i.split("@")[1]],
                  "ex": ex, "out": {}, "flags": flags(r["flags"]), "mobs": mobs, "guards": guards, "items": items, "sign": ZONE[i.split("@")[1]]})
    if i.endswith("@isledead"): rooms[-1]["link"] = "../isledead/"  # zones that have a map of their own
    if i.endswith("@pit"): rooms[-1]["link"] = "../pit/"
for r in rooms:  # survey grid for the builder's 2D view, filled from a first walk over the exits
    r["x"] = r["y"] = 0
ids = {r["id"] for r in rooms}
assert len(ids) == 85 and all(t in ids for r in rooms for t in r["ex"].values())
json.dump({"rooms": rooms, "regions": {k: {"c": c, "note": n} for k, (c, n) in REGIONS.items()}},
          open(f"{HERE}/deathlink/map.json", "w"), ensure_ascii=False)
subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{HERE}/deathlink/map.json",
                f"{HERE}/deathlink/index.html", "--zone", "Sanctuary End", "--short", "Sanctuary End",
                "--subtitle", "76 Sanctuary End rooms, plus the first room of each neighbouring zone",
                "--bent", "water4:n", "--bent", "water8:n", "--note",
                "Unofficial fan map from an in-game survey of 24 December 2026. Pink and red rooms belong to the next zone. The water exits need a boat. The game is the final word."],
               check=True, env={**os.environ, "NODE_DIR": HERE})
