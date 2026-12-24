# Touchline

An original 11v11 football game that opens from the main menu's Touchline tile. It has its own engine, clubs, players and sound, and shares no code with the Godot game.

- `src/sim.js`, `src/ball.js`: the match itself, no graphics, 60 steps a second. `node tools/simtest.mjs 10 2` plays ten computer matches and prints averages; `node tools/humantest.mjs 6 1` puts a scripted person on the controls.
- `src/scene.js`, `src/human.js`, `src/anim.js`, `src/view.js`: stadium, players, movement, cameras and replays.
- `src/ui.js`, `src/input.js`, `src/audio.js`, `src/main.js`: menus, controls, sound, game flow.
- `npm install && npm run build` writes `game3/touchline/touchline.js`. `assets/players.wasm` is a data pack (not code) that must also be copied to `game3/touchline/`; the extension is only there so every host serves it.

Credits: three.js (MIT). Barlow Condensed (SIL Open Font License). Body shapes from MakeHuman (CC0). Movement from the CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, created with funding from NSF EIA-0196217.
