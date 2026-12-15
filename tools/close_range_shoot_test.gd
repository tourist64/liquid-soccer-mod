# Headless close-range shooting test (not part of the game build).
# Mbappe (the player with closeRange > 0) shoots from random spots 12 to 45 units from goal at the
# AI keeper, defenders cleared, and the goals are counted per 10 units of distance.
# Usage: copy into source/advanced as _shoot_test.gd, export the pack and build index.pck as the
# Pages workflow does (results go to the out= file, since the project turns stdout off), then
#   Godot_v3.5.3-stable_linux_headless.64 --main-pack index.pck --fixed-fps 60 \
#     -s res://_shoot_test.gd close=1 n=200 seed=777 out=/tmp/close1.txt
# close= sets Mbappe's pCloseRange for the run (0 = before, 1 = his squad value).
extends SceneTree
# Headless close-range shooting test: Mbappe shoots from set spots at the AI keeper, defenders cleared.
var G
var game
var mb
var phase = "boot"
var wait = 0
var trial = 0
var N = 200
var close = 1.0
var goals = 0
var onTarget = 0
var results = {}
var rng = RandomNumberGenerator.new()
var spot
var targ
var dist
var scored = false
var started = 0
var offFrames = 0
var holdFrames = 0
var fails = 0
var score0 = Vector2.ZERO

var logf = File.new()
var outp = "/tmp/shoottest/out.txt"
var caught = 0
func _log(a, b="", c="", d="", e="", f="", g="", h="", i=""):
	logf.store_line(str(a) + str(b) + str(c) + str(d) + str(e) + str(f) + str(g) + str(h) + str(i))
	logf.flush()

func _initialize():
	for a in OS.get_cmdline_args():
		if a.begins_with("out="):
			outp = a.split("=")[1]
	logf.open(outp, File.WRITE)
	_log("init")
	var args = OS.get_cmdline_args()
	for a in args:
		if a.begins_with("close="):
			close = float(a.split("=")[1])
		if a.begins_with("out="):
			outp = a.split("=")[1]
		if a.begins_with("n="):
			N = int(a.split("=")[1])
	rng.seed = 12345
	for a in args:
		if a.begins_with("seed="):
			rng.seed = int(a.split("=")[1])
	G = root.get_node("Global")
	G._loadConfig()
	G.loadLanguage()
	G.setEightMode(true)
	G.team1 = "res://Teams/5/Real Madrid.tres"
	G.team2 = "res://Teams/5/Man City.tres"
	G._loadTeams(false, false)
	G.toLoad = 1
	G.stadium = 1
	G.final = false
	change_scene("res://Scenes/Game.tscn")

func _findMbappe():
	for t in [game.team1, game.team2]:
		for p in t.players:
			if is_instance_valid(p) and p.get("pCloseRange") != null and p.pCloseRange > 0.0:
				return p
	return null

func _iteration(_d):
	if phase == "boot":
		game = current_scene
		if game != null and game.get("team1") != null and G.gameOn:
			mb = _findMbappe()
			if mb == null:
				for p in game.team1.players:
					_log("player props: ", p.name, " ", p.get("pName"), " ", p.get("myName"))
				quit(); return false
			mb.pCloseRange = close
			_log("found Mbappe pShoot=", mb.pShoot, " close=", mb.pCloseRange)
			phase = "place"
		elif game != null and game.get("state") != null and started > 300 and started % 120 == 0 and (game.state == 2 or game.state == 17):
			_log("forcing at ", started, " state=", game.state)
			if game.state == 2:
				G.teamsReady[0] = true
				G.teamsReady[1] = true
			else:
				game.goGamePen()
		elif started % 600 == 0:
			_log("frame ", started, " scene=", current_scene.name if current_scene else "null", " state=", current_scene.get("state") if current_scene else "", " gameOn=", G.gameOn)
		if started > 60*120:
			_log("never started"); quit()
		started += 1
		return false
	if not G.gameOn:
		offFrames += 1
		if offFrames % 90 == 0:
			game.goGamePen()
		return false
	offFrames = 0
	var ball = game.ball
	var other = mb.myTeam.opponent
	if phase == "place":
		if ball._isCaught() or ball.player != null and ball.player != mb:
			holdFrames += 1
			if holdFrames < 180:
				return false
			if ball.player != null and ball.player.get("AI") != null:
				ball.player.AI._losePosession()
			ball._ballFree()
			ball.canSave = true
		holdFrames = 0
		if trial >= N:
			_log("RESULT close=", close, " goals=", goals, "/", N, " caughtByKeeper=", caught)
			for k in results:
				_log("  dist ", k, ": ", results[k][0], "/", results[k][1])
			quit(); return false
		var gc = mb.AI.myGoal
		var outward = -sign(gc.x)
		dist = rng.randf_range(12.0, 45.0)
		var ang = rng.randf_range(-0.6, 0.6)
		spot = Vector3(gc.x + outward * dist * cos(ang), 0, gc.z + dist * sin(ang))
		targ = mb.AI.myGoalL.linear_interpolate(mb.AI.myGoalR, rng.randf_range(0.08, 0.92))
		for p in other.players:
			if p != other.players[0]:
				p.translation = Vector3(-gc.x * 0.5, p.translation.y, p.translation.z)
		var k = other.players[0]
		k.translation = Vector3(gc.x + outward * 4.0, k.translation.y, gc.z)
		mb.translation = Vector3(spot.x, mb.translation.y, spot.z)
		mb.look_at(Vector3(gc.x, mb.translation.y, gc.z), Vector3.UP)
		ball.linear_velocity = Vector3.ZERO
		ball.angular_velocity = Vector3.ZERO
		ball.global_transform.origin = Vector3(spot.x - outward * 2.0, 1.0, spot.z)
		ball.state = 0
		phase = "shoot"; wait = 3
		return false
	if phase == "shoot":
		wait -= 1
		if wait > 0:
			ball.linear_velocity = Vector3.ZERO
			ball.global_transform.origin = Vector3(spot.x + sign(mb.AI.myGoal.x) * 2.0, 1.0, spot.z)
			return false
		mb.shotcharge = rng.randf_range(0.2, 0.5)
		mb.lowshot = rng.randf() > 0.7
		mb.shotcurl = Vector3(0.0, rng.randf_range(-1.0, 1.0), 0.0) * mb.pCurl
		score0 = game.score
		mb.shoot(targ)
		if not ball._isShooting():
			# shot didn't happen: let the game play on a little, then retry
			fails += 1
			if fails % 20 == 0:
				_log("shot failed ", fails, " times")
			phase = "settle"; wait = 45
			return false
		phase = "watch"; wait = 100; scored = false
		return false
	if phase == "watch":
		if game.score != score0:
			scored = true
		wait -= 1
		if wait <= 0 or scored:
			var bucket = int(dist / 10) * 10
			if not results.has(bucket): results[bucket] = [0, 0]
			results[bucket][1] += 1
			if scored:
				goals += 1; results[bucket][0] += 1
			elif ball._isCaught():
				caught += 1
			trial += 1
			_log("trial ", trial, " d=", int(dist), " goal=", scored)
			phase = "settle"; wait = 30
		return false
	if phase == "settle":
		wait -= 1
		if wait <= 0:
			phase = "place"
	return false
