#!/usr/bin/env python3
"""Build udgaard/index.html, the 2D and 3D map of Udgaard, from the in-game survey udgaard/data.json.

data.json holds the village rooms, their exits and the first room over each boundary.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(f"{HERE}/udgaard/data.json"))
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "u": "d", "d": "u", "ne": "sw", "sw": "ne", "nw": "se", "se": "nw"}
REGIONS = {
    "Udgaard Streets": ["#c9a46a", "The square, the village road and the path to Ben's trading post."],
    "Udgaard Shops": ["#d8905a", "Shops, the bank, the post office and records."],
    "Udgaard Temple": ["#e8d8a0", "Temple of Odin, healing centre, donation room and crypt."],
    "Guards & Jail": ["#8f9ab8", "The guard office. The captain stops you going further."],
    "The Chicken's Rest": ["#b9774a", "The inn and the back rooms where teachers wait."],
    "Udgaard Market": ["#d8c25a", "Small stalls south of the square."],
    "Watchtowers": ["#7fa86a", "Three wooden towers at the edges of the village."],
    "River & Outskirts": ["#5f9fd0", "The boat bridge, the river and the waste heap."],
    "The Moot Hall": ["#c9605c", "The Hall of Broken Arms, ground floor."],
    "Moot Upstairs": ["#b39ddb", "Hallways, libraries and apartments above the hall."],
    "Beyond: Udgaard": ["#e06aa8", "Next zone: the first room through each exit."],
}
def region(n):
    if n.startswith("moot_"):
        return "Moot Upstairs" if n.startswith(("moot_uha", "moot_lib", "moot_dres", "moot_urm", "moot_stor", "moot_prac")) else "The Moot Hall"
    if n.startswith(("watch_", "up_tower")): return "Watchtowers"
    if n.startswith("inn"): return "The Chicken's Rest"
    if n in ("temple", "heal_room", "udonate", "crypt", "command_chat", "newbie_chat"): return "Udgaard Temple"
    if n in ("accuse_room", "jail"): return "Guards & Jail"
    if n in ("market", "mageshop", "side_alley", "heal_shop", "field_shop", "tobacco_shop"): return "Udgaard Market"
    if n in ("bridge", "river", "dump"): return "River & Outskirts"
    if n in ("square", "post_path") or n.startswith("village_"): return "Udgaard Streets"
    return "Udgaard Shops"
def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}
THINGS = ("Yule", "Tree", "board", "safe", "beacon", "bottle", "cup", "loaf", "paper", "pole", "Sign", "statue", "bucket", "mistletoe", "coin")

dot = D["dot"]; ids = [i for i in D["rooms"] if i.endswith("@udgaard")]
z = {"square@udgaard": 0}; todo = list(z)
while todo:  # walk every link, both ways, so one-way rooms get a depth too
    a = todo.pop()
    links = [(d, b) for d, b in dot.get(a, {}).items()] + [(BACK[d], s) for s, v in dot.items() for d, b in v.items() if b == a]
    for d, b in links:
        if b in ids and b not in z: z[b] = z[a] + {"u": 1, "d": -1}.get(d, 0); todo.append(b)
assert set(z) == set(ids), set(ids) - set(z)

# Only rooms a player can walk (or swim, or climb) to from the square are drawn. Checked in game on
# 24 December 2026: there is no way north from the village road into the Moot Hall (the hall's door only
# leads out), and the captain stops anyone going south from the guard office to the jail.
STOPPED = {("accuse_room@udgaard", "s")}
walk = ["square@udgaard"]; reach = set(walk)
while walk:
    a = walk.pop()
    for d, b in dot.get(a, {}).items():
        if (a, d) not in STOPPED and b in ids and b not in reach: reach.add(b); walk.append(b)
hidden_ids = set(ids) - reach
ids = [i for i in ids if i in reach]
dot = {a: {d: b for d, b in v.items() if b not in hidden_ids} for a, v in dot.items() if a not in hidden_ids}
print("left out, no player access:", len(hidden_ids), sorted(i.split("@")[0] for i in hidden_ids))

rooms = []
def add(i, reg, depth, ex, **extra):
    r = D["rooms"][i]
    seen = [s for s in r["seen"]]
    rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "x": r["pos"][0], "y": r["pos"][1], "z": depth, "region": reg, "ex": ex,
                  "out": {}, "flags": flags(r["flags"]), "guards": [],
                  "mobs": [s for s in seen if not any(w in s for w in THINGS)],
                  "items": [s for s in seen if any(w in s for w in THINGS)] + D["notes"].get(i, []), **extra})
for i in ids:
    add(i, region(i.split("@")[0]), z[i], dict(dot.get(i, {})), boss="")
ZONES = {"cypress": "Cypress Forest", "haon_dor": "Haon-Dor", "hamlet": "Farming Hamlet", "udsewer": "Udgaard Sewers",
         "uhouses": "Village Houses", "offices": "Offices"}
for i in ids:
    for d, t in list(rooms[ids.index(i)]["ex"].items()):
        if t.endswith("@udgaard") or any(r["id"] == t for r in rooms): continue
        back = {BACK[d]: i} if BACK[d] in D["rooms"][t]["listed"] else {}
        add(t, "Beyond: Udgaard", z[i] + {"u": 1, "d": -1}.get(d, 0), back, sign=ZONES[t.split("@")[1]])
used = {r["region"] for r in rooms}
REGIONS = {k: v for k, v in REGIONS.items() if k in used}
levels = [{"z": 1, "name": "Upstairs & towers"}, {"z": 0, "name": "Village"}, {"z": -1, "name": "Below"}]
with tempfile.TemporaryDirectory() as tmp:
    json.dump({"rooms": rooms, "levels": levels, "focus": "square@udgaard", "regions": {k: {"c": c, "note": n} for k, (c, n) in REGIONS.items()}},
              open(f"{tmp}/map.json", "w"), ensure_ascii=False)
    bent = [a for b in D["bent"] for a in ("--bent", b)] + [a for b in D.get("stretch", []) for a in ("--stretch", b)]
    subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json", f"{HERE}/udgaard/index.html",
                    "--keep", "--zone", "Village of Udgaard", "--short", "Udgaard", "--subtitle", "Square, shops, market, river and watchtowers", *bent,
                    "--note", "Unofficial fan map from an in-game survey of 24 December 2026, during Yule. Monsters and decorations change. The game is the final word."],
                   check=True, env={**os.environ, "NODE_DIR": HERE})
