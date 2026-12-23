#!/usr/bin/env python3
"""Build isledead/index.html, the 2D and 3D Isle of the Dead map, from isledead/data.json.

Needs scipy, and `npm i three esbuild` in the repo root.
"""
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, f"{HERE}/tools/map3d/scripts/build_3d.py", f"{HERE}/isledead/data.json",
                f"{HERE}/isledead/index.html", "--zone", "Isle of the Dead", "--short", "the Isle", "--bent", "rn_0039:w",
                "--note", "Unofficial fan map from an in-game survey of 19 December 2026. Monsters wander and respawn. The game is the final word."],
               check=True, env={**os.environ, "NODE_DIR": HERE})
