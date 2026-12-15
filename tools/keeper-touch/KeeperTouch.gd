extends Node
# Headless check of what keepers do with a ball they reach: passes back, weak shots, strong shots.
# Run with tools/keeper-touch/run.sh. HUMAN=1 makes team 1 human-controlled (nobody pressing
# anything) and sends everything at its keeper, so the human keeper is tested too.
# Prints one HARNESS line per trial and a RESULT line. "glued" counts trials where a keeper kept
# the ball at his feet for more than a second.
var driver = false
var human = false
var t = 0.0
var phase = 0
var trial = 0
var cur = null        # the trial being watched
var results = []

# kind, from distance, sideways offset, pace, control (human runs: "passer" or "keeper")
var PLAN = [
	["backpass", 75, -12, 0, "passer"], ["backpass", 80, -4, 0, "passer"],
	["backpass", 85, 4, 0, "keeper"], ["backpass", 75, 12, 0, "keeper"],
	["backpass_chased", 80, -12, 0, "passer"], ["backpass_chased", 85, 4, 0, "keeper"],
	["weakshot", 95, 0, 45, "passer"], ["weakshot", 100, 8, 50, "passer"],
	["weakshot", 90, -6, 40, "keeper"],
	["strongshot", 100, 6, 150, "passer"], ["strongshot", 105, -4, 140, "passer"],
]

func _ready():
	if not driver:
		var d = load("res://KeeperTouch.gd").new()
		d.driver = true
		get_tree().root.call_deferred("add_child", d)
		set_process(false)
		return
	human = OS.get_environment("HUMAN") == "1"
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

func _process(delta):
	t += delta
	if phase == 0:
		if Global.gameOn and Global.game != null and t > 3.0:
			phase = 1
			t = 0.0
			# Kick-off waits for a key press with a human side, so start AI v AI and hand team 1
			# to a (silent) human from here on.
			if human:
				Global.game.team1.AIteam = false
		elif t > 60:
			print("HARNESS timeout")
			get_tree().quit()
		return
	# A restart waits for a key press while a side is human: let the AI take those.
	if human:
		Global.game.team1.AIteam = not Global.gameOn
	if cur != null:
		_watch(delta)
	if t > 5.0:
		t = 0.0
		if cur != null:
			_finish()
		if trial >= PLAN.size():
			var glued = 0
			for r in results:
				if r.feet > 1.0:
					glued += 1
			print("HARNESS RESULT human=%s trials=%d glued=%d" % [human, results.size(), glued])
			get_tree().quit()
			return
		if Global.gameOn and not Global.penOn:
			_launch(trial)
			trial += 1
		else:
			t = 4.0

func _watch(delta):
	var k = cur.keeper
	var b = k.ball
	cur.time += delta
	if b.player == k and b._isTrapped():
		cur.feet += delta
		if cur.firstFeet < 0:
			cur.firstFeet = cur.time
	if b.player == k and b._isCaught() and cur.caught < 0:
		cur.caught = cur.time
	# The keeper has played it: it left him going upfield (or anywhere) with pace.
	if cur.played < 0 and b.shooter == k.AI.myPlayer and cur.arrive >= 0 and b.player == null and Global.ballvel.length() > 25.0:
		cur.played = cur.time
	# Direction of his kick, once it has taken over from the ball's incoming pace.
	if cur.played >= 0 and cur.playedVel == Vector3.ZERO and cur.time - cur.played > 0.15:
		cur.playedVel = Global.ballvel
	if cur.parried < 0 and b.lastPlayer == k and cur.played < 0 and cur.caught < 0 and b.player == null:
		cur.parried = cur.time
	if cur.played >= 0:
		cur.top = max(cur.top, Global.ballvel.length())
	if cur.arrive < 0 and (Global.ballpos - k.translation).length() < 6.0 * Global.ps:
		cur.arrive = cur.time
		cur.arriveSpeed = Global.ballvel.length()
	if not Global.gameOn and cur.stop == "":
		cur.stop = "then play stopped: %s" % Global.game.gameState.keys()[Global.game.state]

func _finish():
	var c = cur
	var side = sign(c.keeper.AI.dGoal.x)
	var how = "no touch"
	if c.caught >= 0:
		how = "caught in his hands at %.2fs" % c.caught
	if c.played >= 0:
		var up = - c.playedVel.x * side > 0
		how = "%s; played at %.2fs, %s at %.0f (top %.0f)" % [how if c.caught >= 0 else "kicked", c.played, "upfield" if up else "BACK TOWARDS HIS GOAL", c.playedVel.length(), c.top]
	elif c.caught < 0 and c.feet <= 0:
		how = "parried at %.2fs" % c.parried if c.parried >= 0 else "not touched by him"
	var holder = "loose"
	if c.keeper.ball.player != null:
		holder = "%s of team %d" % ["keeper" if c.keeper.ball.player.myID == 0 else "player %d" % c.keeper.ball.player.myID, c.keeper.ball.player.myTeam.teamID]
	how += ", ball now " + holder
	var feet = "never at his feet" if c.feet <= 0 else "AT HIS FEET %.2fs" % c.feet
	print("HARNESS %-15s ctrl=%-6s keeper %d  reached him at %.2fs (%.0f pace) | %s | %s %s" % [c.kind, c.ctrl, c.keeper.myTeam.teamID, c.arrive, c.arriveSpeed, feet, how, c.stop])
	results.append(c)
	cur = null

func _launch(n):
	var p = PLAN[n]
	var kind = p[0]
	var team = Global.game.team1 if human or n % 2 == 1 else Global.game.team2
	var keeper = team.players[0]
	var side = sign(keeper.AI.dGoal.x)
	var ball = keeper.ball
	var bp = Vector3(side * p[1] * Global.ps, 0.5, p[2])
	for i in range(1, Global.squad):
		team.players[i].translation = Vector3(-side * 20.0, 0, (i - 3) * 12.0)
		team.opponent.players[i].translation = Vector3(-side * 40.0, 0, (i - 3) * 12.0)
	keeper.translation = Vector3(side * 118.0 * Global.ps, 0, 0)
	if kind == "backpass_chased":
		team.opponent.players[1].translation = bp - Vector3(side * 6.0, 0.5, 0)
	ball._ballFree()
	ball.translation = bp
	ball.linear_velocity = Vector3.ZERO
	cur = {"kind": kind, "ctrl": p[4] if human else "AI", "keeper": keeper, "time": 0.0, "feet": 0.0, "firstFeet": -1, "caught": -1, "parried": -1,
		"played": -1, "playedVel": Vector3.ZERO, "top": 0.0, "arrive": -1, "arriveSpeed": 0.0, "stop": ""}
	if kind.begins_with("backpass"):
		var passer = team.players[1]
		passer.translation = bp - Vector3(side * 10.0, 0.5, -8.0)
		team.posession = true
		team.opponent.posession = false
		if human:
			team._switchPControl(keeper if p[4] == "keeper" else passer)
		team._passTo(keeper)
		var d = keeper.translation - bp
		d.y = 2
		ball._passBall(d, passer)
		keeper.AI._receivePass(bp, d, 0)
	else:
		var shooter = team.opponent.players[1]
		shooter.translation = bp - Vector3(side * 3.0, 0.5, 0)
		if human:
			team._switchPControl(keeper if p[4] == "keeper" else team.players[2])
		team.posession = false
		team.opponent.posession = true
		var aim = Vector3(side * 140.0 * Global.ps, 0.6, p[2] * 0.3) - bp
		var v = aim.normalized() * p[3]
		v.y = 0.5
		ball._shootBall(shooter, v, Vector3.ZERO)
		team.opponent._shot(shooter.myID, v, Vector3.ZERO, 0)
