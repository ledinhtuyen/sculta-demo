# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static GitHub Pages site (no bundler, no package.json) showing 3D/CAD models generated with [Sculta](https://github.com/wrong-nebula/sculta), a pure-Rust modeling engine driven by the `Sculta-Pipe` language. Models are conceptual, not manufacturing data. The site is served from the repo root on `main`.

## Commands

```sh
# Serve locally
python3 -m http.server 3000

# Rebuild every model's .step/.svg/.png/.glb (overwrites all committed outputs)
SCULTA_CLI=/abs/path/to/sculta/bin/sculta.mjs bash scripts/build.sh
# build.sh defaults to ../sculta/bin/sculta.mjs (clone https://github.com/wrong-nebula/sculta next to this repo).
# Outputs were produced with Sculta commit bdf8553; other versions may change the files.

# Rebuild a single model without cloning Sculta
npx -y sculta-3d eval --strict --scene --view iso --out models/pump/pump.glb --render models/pump/pump.png models/pump/pump.txt

# Validate STEP/SVG outputs (needs `pip install cadquery-ocp`)
python scripts/check_cad.py
```

`check_cad.py` asserts, per `models/*/*.txt`: the SVG parses, the STEP loads, every solid is valid in Open CASCADE, and the solid count equals the number of ` = ` assignment lines in the `.txt`. So a new top-level part means a new `name = ...` line, and any other line containing ` = ` (e.g. an extra assignment) will break the count. It does not check part interference or tolerances.

## Architecture

- **`models/{pump,rocket,computer}/<view>.txt`** is the source of truth: Sculta-Pipe code. Each `.txt` generates a sibling `.glb`, `.png`, `.step` and `.svg`. Never hand-edit the generated files; edit the `.txt` and rebuild. Views are `<model>` (exterior), `inside`, `exploded`, `detail` (computer also has `closed` and `open`). Exploded scenes encode the displaced positions.
- **`scripts/build.sh`** picks the render camera per view with a `case` (e.g. `detail` uses `front`/`right`, others `iso`). Add a case there when a new view needs a non-iso camera. Every `.txt` is run twice: once for STEP + SVG, once for PNG + GLB, both with `--strict --scene`.
- **Gallery (`index.html`, `src/gallery.js`, `src/gallery.css`)**: `gallery.js` holds a `models` array, where each entry has `key`, `views` (`[file, number, Japanese caption]`), `label` and `orbit` camera. Vietnamese is the default UI language and `?lang=ja` switches to Japanese. The `labels` and `translations` arrays are parallel to `models`, so they must keep the same order. Routing is by URL hash (`#pump`, `#pump/inside`, `#pump/detail`). Rendering uses `<model-viewer>` from `vendor/viewer.js` (Google model-viewer 4.0.0, vendored).
- **Adding a model**: create `models/<key>/` with `.txt` and generated `.glb`/`.png` (plus `.step`/`.svg`), then add the entry to the `models` array in `gallery.js`, to the nav in `index.html`, and to `labels`/`translations`, all in the same order.
- **`chibi/`** is a separate mini-site (`index.html`, `studio.js`, `studio.css`) for static character GLBs (`pair`, `male`, `portrait`, `character`). These were built in Blender, not Sculta, and have no `.txt` source or build step. The viewer offers a gray model view and a GLB download.
- **`chibi/sculta/`** is a second viewer (`index.html`, `hust.js`) for the HUST characters (`female`, `male`, `pair`) modeled in Sculta-Pipe. Each has a relaxed pose and a T-pose (`*-T.txt`) with sibling `.glb`/`.png`. Every `.txt` assigns its parts to `_`-prefixed local variables and ends with `body = union([...])`, so each GLB is one closed mesh per character (the pair has two shells). `male.txt` must be built without `--strict` (strict rejects a shifted-tool boolean). It is not covered by `scripts/build.sh` or `check_cad.py`. Rebuild by running Sculta from inside that directory, for example `node $SCULTA_CLI eval --strict --scene --out female.glb --render female.png --view front --size 920 female.txt`. Arms are posed by the `angle` variable at the top of each `.txt` (46 relaxed, 0 for T-pose). `pair-T.txt` exists because the pair needs more spacing. `female.fbx` and `male.fbx` are rigged in Blender from the T-pose GLBs (23 bones, rigid weights, no animation clips), so regenerating a GLB does not update them. They still come from the older multi-mesh model (the female one still has the HUST lettering). `chibi/sculta/README.md` has the details (in Vietnamese).

## Notes

- `README.md` is mixed Japanese and Vietnamese. Keep each section's existing language when editing.
- The GLB/STEP/SVG/PNG files are large generated artifacts. Avoid reformatting or touching them unless you rebuilt them deliberately.
