#!/usr/bin/env python3
"""Build the 2D and 3D maps of Haon Dor and the zones around it from each folder's data.json
(the in-game survey of 28 December 2026, positions included).

  python3 build_haon.py [zone folder ...]      default: every folder listed in ZONES

Secret rooms are set apart and no connection to them is drawn or listed.
Needs scipy, and `npm i three esbuild` in the repo root.
"""
import json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
ZONES = {"gremlin": ("Barnham's farm, overrun by gremlins and grumpkins, and the caves above it", "farm_01@gremlin"),
         "warntz": ("The Warntz Forest, the Zendar Hills and the Tarceanian Mountains", "warntz_ent@warntz"),
         "neptune": ("Beneath the mountain lake: the merfolk town, castle and black tower", "path_und@neptune"),
         "haon_dor": ("The light, dense and deep forests of Haon Dor", "forest_edge@haon_dor"),
         "toy": ("A cottage in the woods, a giant's house, mouse holes and a wild river", "yard4@toy"),
         "clan_bus": ("The Business clan hall, west of Haon Dor (members only)", "clan_enter@clan_bus"),
         "fields": ("A burnt battlefield between the white and black castles", "path_8@fields"),
         "ogre1": ("Tandor Marsh and the tunnels of Moochan Tandor", "marsh_1@ogre1"),
         "forest": ("The white and black groves and castle moats around the Killing Fields", "forest_1@forest"),
         "ogre": ("Moochan Tandor, the ogre city, its slave pit and fungus farm", "city_1@ogre"),
         "wcastle": ("The White Castle: courtyard, keep, walls, stables and dungeon", "wcastle_wall@wcastle"),
         "blcastle": ("The Black Castle: courtyard, keep, walls, stables and dungeon", "bcastle_wall@blcastle"),
         "elfdom": ("The elven kingdom: forest, river and tree village", "ent_elf@elfdom"),
         "halfzon": ("Tassel Grove, the halfling town", "firepit@halfzon"),
         "midgaard": ("The city of Midgaard: streets, shops, cathedral, river, park and walls", "market_sq@midgaard"),
         "farm": ("Orchards, crops, barns, pastures, meadows and the pond", "farm_6@farm"),
         "cypress": ("The forest west of Midgaard: trails, stable yard, tree circle and river", "trail1@cypress"),
         "etznab": ("The ancient woods south of Midgaard, the central trail and the ancient tree", "n_incline@etznab"),
         "hades1": ('The first plane: fiery caverns, a rope bridge and marble courts', "ent_hell@hades1"),
         "hades2": ('Molting caves, tar pits and minotaur dwellings', "molt_entrance@hades2"),
         "hades3": ('The third plane, its fire pits and the lair of Ananta', "plane3_rm1@hades3"),
         "hades4": ('The Shadow Plane, the Maze of Shadows and the castle gates', "gateway_3@hades4"),
         "hades5": ('The lake of fire, the illusions, the graveyard and the throne', "plane5_rm1@hades5"),
         "hades6": ('The Abyss: edge, depths, floor and the edge of infinity', "entrance@hades6"),
         "hades7": ('The torments of the worldly and the soul-sellers', "center_room@hades7"),
         "hades8": ('The torments of the wicked and the soul-sellers', "center_room2@hades8")}
LINKS = {"udgaard", "haon_dor", "toy", "clan_bus", "fields", "ogre1", "elfdom", "halfzon", "forest", "ogre", "wcastle", "blcastle", "warntz", "neptune", "midgaard", "ratswarf", "farm", "cypress", "etznab", "hades1", "hades2", "hades3", "hades4", "hades5", "hades6", "hades7", "hades8"}  # neighbour folders that have a map to link to
V = {"n": (0, 1), "s": (0, -1), "e": (1, 0), "w": (-1, 0)}
def link_parchment(zone):
    """Add the '2D Parchment map' view button to zones that have one."""
    if not os.path.exists(f"{HERE}/{zone}/parchment/index.html"):
        return
    page = f"{HERE}/{zone}/index.html"
    html = open(page).read()
    tab = '<button class="tab" data-mode="3d">3D</button>'
    link = '<a class="tab" style="text-decoration:none" href="parchment/">2D Parchment map</a>'
    if link not in html:
        assert tab in html
        open(page, "w").write(html.replace(tab, tab + link, 1))


def flags(s):
    f = set(s.split()) if s != "NOBITS" else set()
    return {"tele": not f & {"no-teleport", "no-teleport-to"}, "summon": not f & {"no-summon", "no-summon-from"},
            "sacred": "sacred" in f, "nomob": "no-mobile" in f, "indoors": "indoors" in f, "read": True}
for zone in sys.argv[1:] or list(ZONES):
    sub, focus = ZONES[zone]
    D = json.load(open(f"{HERE}/{zone}/data.json"))
    REG = json.load(open(f"{HERE}/{zone}/regions.json"))
    R = D["rooms"]
    rooms, bent = [], []
    for i, r in R.items():
        x, y, z = r["pos"]
        for d, t in r["ex"].items():
            dx, dy, dz = R[t]["pos"][0] - x, R[t]["pos"][1] - y, R[t]["pos"][2] - z
            if d in V: ok = dx * V[d][1] == dy * V[d][0] and dx * V[d][0] + dy * V[d][1] > 0
            elif d in ("u", "d"): ok = (dx, dy) == (0, 0)
            elif len(d) == 2 and d != "in": ok = dx * (1 if "e" in d else -1) > 0 and dy * (1 if d[0] == "n" else -1) > 0
            else: ok = False
            if not ok: bent += ["--bent", (i.split("@")[0] if zone in ("gremlin", "farm") and (zone == "gremlin" or i.split("@")[1].startswith("farm")) or (zone == "midgaard" and i.endswith("@midgaard")) else i) + f":{d}"]
        o = {"id": i, "short": (i.split("@")[0] if zone in ("gremlin", "farm") and (zone == "gremlin" or i.split("@")[1].startswith("farm")) or (zone == "midgaard" and i.endswith("@midgaard")) else i), "name": r["title"], "desc": r["desc"], "x": x, "y": y, "z": z, "region": r["region"],
             "ex": r["ex"], "out": {}, "flags": flags(r["flags"]), "guards": [], "boss": "", "mobs": r["mobs"], "items": r["items"]}
        if "sign" in r:
            o["sign"] = r["sign"]
            n = i.split("@")[1]
            if n in LINKS: o["link"] = f"../{n}/"
        rooms.append(o)
    zs = sorted({r["z"] for r in rooms})
    names = {0: "Ground", 1: "Up", 2: "Higher", -1: "Below", -2: "Deeper"}
    used = [k for k in REG if any(r["region"] == k for r in rooms)]
    with tempfile.TemporaryDirectory() as tmp:
        json.dump({"rooms": rooms, "levels": [{"z": z, "name": names.get(z, f"Level {z}")} for z in zs], "focus": focus, "wrap2d": True,
                   "regions": {k: {"c": REG[k][0], "note": REG[k][1]} for k in used}}, open(f"{tmp}/map.json", "w"), ensure_ascii=False)
        subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{tmp}/map.json", f"{HERE}/{zone}/index.html",
                        "--keep", "--zone", D["title"], "--short", D["title"], "--subtitle", sub,
                        "--note", f"Unofficial fan map from an in-game survey of {D.get('date', '29 December 2026' if zone == 'gremlin' else '28 December 2026')}. Monsters wander. The game is the final word.", *bent],
                       check=True, env={**os.environ, "NODE_DIR": HERE})
        link_parchment(zone)
