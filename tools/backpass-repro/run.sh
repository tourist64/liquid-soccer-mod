#!/bin/bash
# Headless check that AI keepers boot passes back clear instead of standing on the ball.
# usage: tools/backpass-repro/run.sh [path to Godot 3.5.3 headless binary]
# Builds the game the way the Pages workflow does, with this harness as the main scene, then
# plays an AI v AI match and forces 8 passes back to the keepers.
set -e
GODOT=${1:-/tmp/godot/Godot_v3.5.3-stable_linux_headless.64}
REPO=$(cd "$(dirname "$0")/../.." && pwd)
WORK=$(mktemp -d)
cp -r "$REPO/source/advanced" "$WORK/proj"
cp "$REPO/tools/backpass-repro/BackPassRepro.gd" "$REPO/tools/backpass-repro/BackPassRepro.tscn" "$WORK/proj/"
sed -i 's#run/main_scene=.*#run/main_scene="res://BackPassRepro.tscn"#; s#run/disable_stdout=true#run/disable_stdout=false#; s#run/disable_stderr=true#run/disable_stderr=false#' "$WORK/proj/project.godot"
"$GODOT" --path "$WORK/proj" --export-pack "Linux/X11" "$WORK/source.pck" > "$WORK/export.log" 2>&1
python3 "$REPO/tools/build_remaster.py" --base "$REPO/game3/index-mod.pck" --source "$WORK/source.pck" --output "$WORK/run.pck"
cd "$WORK"
timeout 110 "$GODOT" --main-pack "$WORK/run.pck" > "$WORK/run.log" 2>&1 || true
grep "HARNESS" "$WORK/run.log" | grep -v "HARNESS   [0-9]"
grep -q "HARNESS RESULT .* stuck=0" "$WORK/run.log"
