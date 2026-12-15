extends Node
# Headless repro: AI v AI match; force passes back to a keeper and watch whether he gets rid of it.
# Run with tools/backpass-repro/run.sh. Prints one HARNESS line per event and a RESULT line:
# "stuck" counts keepers still holding a pass back at their feet after 3 seconds.
var driver = false
var t = 0.0
var phase = 0
var trial = 0
var trials = 8
var watch = {}     # keeper -> time he has held the ball at his feet
var stuck = 0
var cleared = 0
var lastLine = {}
var follow = 0.0
var followMax = 0.0

func _ready():
	if not driver:
		var d = load("res://BackPassRepro.gd").new()
		d.driver = true
		get_tree().root.call_deferred("add_child", d)
		set_process(false)
		return
	Global._loadConfig()
	Global.team1 = "res://Teams/0/Argentina.tres"
	Global.team2 = "res://Teams/0/Belgium.tres"
	Global.p1human = false
	Global.p2human = false
	Global._loadTeams(false, false)
	Global.toLoad = 1
	Global.stadium = 1
	Global.final = false
	call_deferred("_go")

func _go():
	get_tree().change_scene("res://Scenes/Game.tscn")

func _keepers():
	return [Global.game.team1.players[0], Global.game.team2.players[0]]

func _process(delta):
	t += delta
	if phase == 0:
		if Global.gameOn and Global.game != null and t > 3.0:
			phase = 1
			t = 0.0
		elif t > 60:
			print("HARNESS timeout")
			get_tree().quit()
		return
	if follow > 0.0:
		followMax = max(followMax, Global.ballvel.length())
		follow -= delta
		if follow <= 0.0:
			print("HARNESS   ball after release: top speed %.1f, now at %s" % [followMax, Global.ballpos])
	for k in _keepers():
		if k.ball._isCaught() and k.ball.player == k and not watch.has("c%d" % k.myTeam.teamID):
			watch["c%d" % k.myTeam.teamID] = true
			print("HARNESS keeper %d caught it in his hands" % k.myTeam.teamID)
		elif not k.ball._isCaught():
			watch.erase("c%d" % k.myTeam.teamID)
	# Watch both keepers all the time.
	for k in _keepers():
		var b = k.ball
		if b.player != null and b.player != k and b._isTrapped() and trial > 0 and not watch.has("o"):
			watch["o"] = true
			print("HARNESS   outfield player %s (team %d) has it" % [b.player.name, b.player.myTeam.teamID])
		var atFeet = b.player == k and b._isTrapped()
		var line = "%s state=%s tostate=%s anim=%s canCtrl=%s gameOn=%s" % [k.myTeam.teamID, k.AI.pstate.keys()[k.AI.state], k.AI.pstate.keys()[k.AI.tostate] if k.AI.tostate != null else "null", k.myAState.get_current_node(), k.canControl, Global.gameOn]
		if atFeet:
			if not watch.has(k):
				watch[k] = 0.0
				print("HARNESS keeper %d has the ball at his feet: %s" % [k.myTeam.teamID, line])
			watch[k] += delta
			if lastLine.get(k) != line:
				print("HARNESS   %.2fs %s" % [watch[k], line])
				lastLine[k] = line
			if watch[k] > 3.0 and watch[k] - delta <= 3.0:
				stuck += 1
				print("HARNESS STUCK keeper %d still has it after 3s: %s pos=%s" % [k.myTeam.teamID, line, k.translation])
		elif watch.has(k):
			print("HARNESS keeper %d released after %.2fs, ball now %s vel %.1f, keeper %s anim %s" % [k.myTeam.teamID, watch[k], b.bstate.keys()[b.state], Global.ballvel.length(), k.AI.pstate.keys()[k.AI.state], k.myAState.get_current_node()])
			follow = 0.6
			followMax = 0.0
			if watch[k] <= 3.0:
				cleared += 1
			watch.erase(k)
			lastLine.erase(k)
	if t > 6.0:
		t = 0.0
		if trial >= trials:
			print("HARNESS RESULT trials=%d cleared=%d stuck=%d" % [trials, cleared, stuck])
			get_tree().quit()
			return
		if Global.gameOn and not Global.penOn:
			watch.erase("o")
			_forceBackPass(trial)
			trial += 1

func _forceBackPass(n):
	var team = Global.game.team2 if n % 2 == 0 else Global.game.team1
	var keeper = team.players[0]
	var side = sign(keeper.AI.dGoal.x)
	var ball = keeper.ball
	var bp = Vector3(side * (75.0 + 5.0 * (n % 3)) * Global.ps, 0.5, (n % 4 - 1.5) * 8.0)
	# Everyone else well away, except (every other trial) one attacker chasing the pass.
	for i in range(1, Global.squad):
		team.players[i].translation = Vector3(-side * 20.0, 0, (i - 3) * 12.0)
		team.opponent.players[i].translation = Vector3(-side * 40.0, 0, (i - 3) * 12.0)
	if n % 4 >= 2:
		team.opponent.players[1].translation = bp - Vector3(side * 6.0, 0.5, 0)
	var passer = team.players[1]
	passer.translation = bp - Vector3(side * 10.0, 0.5, -8.0)
	ball._ballFree()
	ball.translation = bp
	ball.linear_velocity = Vector3.ZERO
	team.posession = true
	team.opponent.posession = false
	team._passTo(keeper)
	var d = keeper.translation - bp
	d.y = 2
	ball._passBall(d, passer)
	keeper.AI._receivePass(bp, d, 0)
	print("HARNESS trial %d: pass back to keeper %d from %s (keeper at %s, chaser=%s)" % [n, team.teamID, bp, keeper.translation, n % 4 >= 2])
