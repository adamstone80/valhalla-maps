#!/usr/bin/env python3
"""Build yamato/index.html and yamruins/index.html, the 2D and 3D maps of Yamato and the ruins of
Old Yamato, from the in-game surveys in each folder's data.json.

Left out of the ruins: the Inside the Stable and Throne Room rooms, which no way in was found for.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
BACK = {"n": "s", "s": "n", "e": "w", "w": "e", "u": "d", "d": "u"}
def span(p, a, b): return {f"{p}{i}" for i in range(a, b + 1)}
STREETS = span("yam", 8, 15) | span("yam", 18, 27)
def region_yamato(n):
    if n.startswith("field"): return "Prairie & Forest"
    if n in span("yam", 1, 6): return "Great Bay Docks"
    if n in STREETS: return "Celestial City Streets"
    if n in {"yam7", "yam16", "yam17", "yam28", "yam29", "yam30"}: return "Gates & Market"
    if n in span("pal", 8, 11): return "Imperial Suite"
    if n in span("pal", 12, 20): return "Training Hall & Dungeons"
    if n.startswith("pal"): return "Imperial Palace"
    if n.startswith(("trail", "yam_road")) or n == "ancient_temp": return "Old Trail & Temple"
    return "Shops of Yamato"
def region_ruins(n):
    k = int(n.split("_")[1])
    if k in (21, 28, 29, 30, 39): return "Square & Shrines"
    if k in (15, 47, 48, 49, 65, 66, 81): return "Shops of Old Yamato"
    if k in (14, 20, 22, 27, 31): return "Houses & Bunkhouses"
    if k in (83, 84): return "Path of Evil"
    if k in (86, 87): return "Forest Path & Ruins"
    return "Ruined Roads"
def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}
THINGS = ("stone is lying", "bulletin board", "chat board", "gateway", "gift", "rubble")
DUMMY = ("evil object", "metal object", "jewelry object", "stable object", "movement object", "throne object", "Christmas gift")
NOTES = {
    "pal18@yamato": ["The eastern cell door looks swelled shut, its locks rusted."],
    "room_29@yamruins": ["The tablet: wrong path venture west, right path east, undecided north.", "Entering the gateway leads to the Some Ruins room."],
    "room_87@yamruins": ["The gateway turns away the inexperienced. Where it leads was not confirmed."],
    "room_83@yamruins": ["The sign: 'Following does not help one here.'", "North loops back to this room. South leads to the Shrine of Evil, one way."],
    "room_84@yamruins": ["The throne room entrance is here; the way in was not found.", "South leads to the Shrine of Evil, one way."],
    "room_80@yamruins": ["The way into the stable was not found."],
}
ZONES = {
    "yamato": dict(title="Yamato", short="Yamato", sub="The Celestial City, its palace, docks and prairie", region=region_yamato,
                   focus="yam28@yamato", levels=[{"z": -1, "name": "Dungeons"}, {"z": 0, "name": "City"}, {"z": 1, "name": "Imperial Suite"}],
                   beyond={"mt_chen": ("Mt Chen", "../mt_chen/"), "hoy_mts": ("Hoy Mountains", None)}),
    "yamruins": dict(title="Yamato Ruins", short="the Ruins", sub="The fallen streets of Old Yamato", region=region_ruins,
                     focus="room_39@yamruins", levels=[{"z": 0, "name": "Old Yamato"}], beyond={"mt_chen": ("Mt Chen", "../mt_chen/")}),
}
REG = json.load(open(f"{HERE}/yamato/regions.json"))
for zone, Z in ZONES.items():
    D = json.load(open(f"{HERE}/{zone}/data.json"))
    ids = set(D["rooms"])
    rooms, used = [], []
    for i, r in D["rooms"].items():
        n = i.split("@")[0]
        ex = {d: t for d, t in D["dot"][i].items() if t in ids or t.split("@")[1] != zone}
        if i in ("room_83@yamruins", "room_84@yamruins"): ex.pop("s", None)
        if i == "room_83@yamruins": ex.pop("n", None)
        seen = [s for s in r["seen"] if not any(w in s for w in DUMMY)]
        rooms.append({"id": i, "name": r["title"], "desc": r["desc"], "x": D["pos"][i][0], "y": D["pos"][i][1], "z": D["pos"][i][2],
                      "region": Z["region"](n), "ex": ex, "out": {}, "flags": flags(r["flags"]), "guards": [], "boss": "",
                      "mobs": [s for s in seen if not any(w in s for w in THINGS)],
                      "items": [s for s in seen if any(w in s for w in THINGS)] + NOTES.get(i, [])})
    for i, b in D["beyond"].items():
        name, link = Z["beyond"][i.split("@")[1]]
        rooms.append({"id": i, "name": b["title"], "desc": b["desc"], "x": b["pos"][0], "y": b["pos"][1], "z": 0, "region": f"Beyond: {Z['title']}",
                      "ex": {b["dir"]: b["from"]}, "out": {}, "flags": flags(b["flags"]), "guards": [], "boss": "", "mobs": [], "items": [],
                      "sign": name, **({"link": link} if link else {})})
    used = [k for k in REG if any(r["region"] == k for r in rooms)]
    with tempfile.TemporaryDirectory() as tmp:
        json.dump({"rooms": rooms, "levels": Z["levels"], "focus": Z["focus"], "wrap2d": True,
                   "regions": {k: {"c": REG[k][0], "note": REG[k][1]} for k in used}}, open(f"{tmp}/map.json", "w"), ensure_ascii=False)
        subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json", f"{HERE}/{zone}/index.html",
                        "--keep", "--zone", Z["title"], "--short", Z["short"], "--subtitle", Z["sub"],
                        "--note", "Unofficial fan map from an in-game survey of 28 December 2026. Monsters wander. The game is the final word."],
                       check=True, env={**os.environ, "NODE_DIR": HERE})
