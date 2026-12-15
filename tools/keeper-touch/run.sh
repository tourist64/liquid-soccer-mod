#!/bin/bash
# Headless check that keepers boot passes back and weak shots first time, and still save strong shots.
# usage: tools/keeper-touch/run.sh [path to Godot 3.5.3 headless binary]
# Builds the game the way the Pages workflow does, with this harness as the main scene, then runs
# the trials twice: AI v AI, and with team 1 human-controlled (HUMAN=1). Fails if any keeper kept
# the ball at his feet for more than a second.
set -e
GODOT=${1:-/tmp/godot/Godot_v3.5.3-stable_linux_headless.64}
REPO=$(cd "$(dirname "$0")/../.." && pwd)
WORK=$(mktemp -d)
cp -r "$REPO/source/advanced" "$WORK/proj"
cp "$REPO/tools/keeper-touch/KeeperTouch.gd" "$REPO/tools/keeper-touch/KeeperTouch.tscn" "$WORK/proj/"
sed -i 's#run/main_scene=.*#run/main_scene="res://KeeperTouch.tscn"#; s#run/disable_stdout=true#run/disable_stdout=false#; s#run/disable_stderr=true#run/disable_stderr=false#' "$WORK/proj/project.godot"
"$GODOT" --path "$WORK/proj" --export-pack "Linux/X11" "$WORK/source.pck" > "$WORK/export.log" 2>&1
python3 "$REPO/tools/build_remaster.py" --base "$REPO/game3/index-mod.pck" --source "$WORK/source.pck" --output "$WORK/run.pck" > /dev/null
cd "$WORK"
HUMAN=0 timeout 220 "$GODOT" --main-pack "$WORK/run.pck" > "$WORK/ai.log" 2>&1 &
HUMAN=1 timeout 220 "$GODOT" --main-pack "$WORK/run.pck" > "$WORK/human.log" 2>&1 &
wait
grep -h "HARNESS" "$WORK/ai.log" "$WORK/human.log"
grep -q "HARNESS RESULT human=False .* glued=0" "$WORK/ai.log" && grep -q "HARNESS RESULT human=True .* glued=0" "$WORK/human.log"
