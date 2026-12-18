extends Reference
# Match facts and player ratings, FC style. One instance lives on Global (Global.ms) and is reset
# at every kick-off of a new match. Team index 0 = team1 (home), 1 = team2 (away).

var team = []        # per team dictionaries of counters
var players = {}     # "t:id" -> dictionary of counters
var names = {}       # "t:id" -> display name
var keepers = {}     # "t:id" -> true for goalkeepers
var pendingPass = null   # [t, id] of the last pass, until someone touches the ball
var lastShot = null      # [t, id] of the last shot, until it is saved, scored or dies
var lastHolder = -1      # team that last had the ball under control (for loose-ball tackles)
var active = false

const TEAM_KEYS = ["poss", "shots", "ontarget", "xg", "passes", "passok", "tackles", "inter", "fouls", "corners", "offsides", "saves", "goals"]

func reset():
	team = [{}, {}]
	for t in range(2):
		for k in TEAM_KEYS:
			team[t][k] = 0.0
	players = {}
	names = {}
	keepers = {}
	pendingPass = null
	lastShot = null
	lastHolder = -1
	active = true

func _ti(teamID):
	# teams use teamID 1 and 2
	return 0 if teamID == 1 else 1

func _pkey(t, id):
	return str(t) + ":" + str(id)

func _p(t, id):
	var k = _pkey(t, id)
	if not players.has(k):
		players[k] = {"goals": 0, "assists": 0, "shots": 0, "ontarget": 0, "passes": 0, "passok": 0,
			"tackles": 0, "inter": 0, "saves": 0, "conceded": 0, "fouls": 0, "xg": 0.0}
	return players[k]

func _who(pl):
	# player node -> [t, id] (keepers pass their AI node sometimes)
	if pl == null or not is_instance_valid(pl):
		return null
	if pl.get("myPlayer") != null:
		pl = pl.myPlayer
	if pl.get("myTeam") == null or pl.myTeam == null or pl.get("myID") == null:
		return null
	var w = [_ti(pl.myTeam.teamID), pl.myID]
	var k = _pkey(w[0], w[1])
	if not names.has(k):
		names[k] = pl.myTeam._nameOf(pl.myID) if pl.myTeam.has_method("_nameOf") else "Player"
		if pl.myID == 0:
			keepers[k] = true
	return w

# every player on the pitch gets a rating, even with no recorded events
func registerTeam(tm):
	if tm == null or tm.get("players") == null:
		return
	for pl in tm.players:
		if pl != null and is_instance_valid(pl):
			var w = _who(pl)
			if w != null:
				_p(w[0], w[1])

func register(t, id, nm, isKeeper):
	names[_pkey(t, id)] = nm
	if isKeeper:
		keepers[_pkey(t, id)] = true
	_p(t, id)

# ---- events ------------------------------------------------------------------
func possessionTick(t1has, t2has):
	if not active or not Global.gameOn:
		return
	if t1has:
		team[0].poss += 1
	elif t2has:
		team[1].poss += 1

func passMade(passer):
	var w = _who(passer)
	if w == null or not active or not Global.gameOn:
		return
	team[w[0]].passes += 1
	_p(w[0], w[1]).passes += 1
	pendingPass = w
	lastHolder = -1

func gained(teamID, id, stolen):
	# a player of teamID got the ball; stolen = taken straight off an opponent's feet
	if not active:
		return
	var t = _ti(teamID)
	if pendingPass != null:
		if pendingPass[0] == t:
			team[t].passok += 1
			_p(t, pendingPass[1]).passok += 1
		else:
			team[t].inter += 1
			_p(t, id).inter += 1
		pendingPass = null
	elif stolen or (lastHolder >= 0 and lastHolder != t and lastShot == null):
		# taken off his feet, or won back after a tackle knocked it loose
		team[t].tackles += 1
		_p(t, id).tackles += 1
	if lastShot != null and lastShot[0] != t:
		lastShot = null
	lastHolder = t

func gainedBy(pl, prevHolder):
	if not active or not Global.gameOn:
		return
	var w = _who(pl)
	if w == null:
		return
	var stolen = false
	var pw = _who(prevHolder)
	if pw != null and pw[0] != w[0]:
		stolen = true
	gained(1 if w[0] == 0 else 2, w[1], stolen)

func shot(shooter, pos, goalPos):
	var w = _who(shooter)
	if w == null or not active or not Global.gameOn:
		return
	pendingPass = null
	lastHolder = -1
	team[w[0]].shots += 1
	var p = _p(w[0], w[1])
	p.shots += 1
	var g = xg(pos, goalPos)
	team[w[0]].xg += g
	p.xg += g
	lastShot = w

# Simple expected-goals model: distance to goal and the angle the goal mouth opens up.
static func xg(pos, goalPos):
	var d = Vector2(pos.x - goalPos.x, pos.z - goalPos.z)
	var metres = d.length() / max(Global.ps, 0.01) * 0.38
	var ang = abs(d.angle_to(Vector2(-sign(goalPos.x), 0))) if d.length() > 0.01 else 0.0
	var v = 0.95 * exp(-metres / 8.5) * (0.35 + 0.65 * max(cos(ang), 0.0))
	return clamp(v, 0.01, 0.8)

func saved(keeper):
	if not active or not Global.gameOn:
		return
	var w = _who(keeper)
	if lastShot != null:
		var lastShotTeam = lastShot[0]
		team[lastShot[0]].ontarget += 1
		_p(lastShot[0], lastShot[1]).ontarget += 1
		lastShot = null
		if w == null:
			w = [1 - lastShotTeam, 0]
		team[w[0]].saves += 1
		_p(w[0], w[1]).saves += 1

func goal(team1Scored, scorer, assistId):
	if not active or Global.isPenalties or Global.penOn:
		return
	var t = 0 if team1Scored else 1
	team[t].goals += 1
	var w = _who(scorer)
	if lastShot != null and lastShot[0] == t:
		team[t].ontarget += 1
		_p(t, lastShot[1]).ontarget += 1
	lastShot = null
	pendingPass = null
	if w != null and w[0] == t:
		_p(t, w[1]).goals += 1
		if assistId >= 0:
			_p(t, assistId).assists += 1
	# the conceding keeper and back line take a hit
	var o = 1 - t
	for k in players.keys():
		if k.begins_with(str(o) + ":") and keepers.has(k):
			players[k].conceded += 1

# The ball went out of play: an unfinished pass failed and a missed shot is over.
func deadBall():
	pendingPass = null
	lastShot = null
	lastHolder = -1

func foul(offender):
	var w = _who(offender)
	if w == null or not active:
		return
	team[w[0]].fouls += 1
	_p(w[0], w[1]).fouls += 1

func corner(teamID):
	if active:
		team[_ti(teamID)].corners += 1

func offside(teamIDOffending):
	if active:
		team[_ti(teamIDOffending)].offsides += 1

# ---- read out ----------------------------------------------------------------
func possession():
	var tot = team[0].poss + team[1].poss
	if tot <= 0:
		return [50, 50]
	var a = int(round(100.0 * team[0].poss / tot))
	return [a, 100 - a]

func passAcc(t):
	if team[t].passes <= 0:
		return 0
	return int(round(100.0 * team[t].passok / team[t].passes))

func rows():
	var pos = possession()
	return [
		["Possession", str(pos[0]) + "%", str(pos[1]) + "%", pos[0], pos[1]],
		["Shots", str(int(team[0].shots)), str(int(team[1].shots)), team[0].shots, team[1].shots],
		["Shots on target", str(int(team[0].ontarget)), str(int(team[1].ontarget)), team[0].ontarget, team[1].ontarget],
		["Expected goals (xG)", "%.1f" % team[0].xg, "%.1f" % team[1].xg, team[0].xg, team[1].xg],
		["Passes", str(int(team[0].passes)), str(int(team[1].passes)), team[0].passes, team[1].passes],
		["Pass accuracy", str(passAcc(0)) + "%", str(passAcc(1)) + "%", passAcc(0), passAcc(1)],
		["Tackles won", str(int(team[0].tackles)), str(int(team[1].tackles)), team[0].tackles, team[1].tackles],
		["Interceptions", str(int(team[0].inter)), str(int(team[1].inter)), team[0].inter, team[1].inter],
		["Fouls", str(int(team[0].fouls)), str(int(team[1].fouls)), team[0].fouls, team[1].fouls],
		["Corners", str(int(team[0].corners)), str(int(team[1].corners)), team[0].corners, team[1].corners],
		["Offsides", str(int(team[0].offsides)), str(int(team[1].offsides)), team[0].offsides, team[1].offsides],
		["Saves", str(int(team[0].saves)), str(int(team[1].saves)), team[0].saves, team[1].saves],
	]

# Match rating, FC style but strict: 6.0 is an ordinary game, 7 needs a goal or a real defensive
# shift, 8+ is a standout and 9+ needs something special (big numbers are squeezed above 8.5).
const RATING_SQUEEZE_FROM = 8.5
const RATING_SQUEEZE = 0.6
const RATING_PASS_MAX = 0.6       # passing alone can't lift a rating more than this
func rating(k):
	var p = players[k]
	var t = int(k.split(":")[0])
	var r = 6.0
	r += p.goals * 0.7 + p.assists * 0.45
	r += p.ontarget * 0.1 - (p.shots - p.ontarget) * 0.05 + p.xg * 0.2
	r += min(p.passok * 0.015, RATING_PASS_MAX) - (p.passes - p.passok) * 0.08
	r += p.tackles * 0.15 + p.inter * 0.1 - p.fouls * 0.12
	if keepers.has(k):
		r += p.saves * 0.25 - p.conceded * 0.3
		if p.conceded == 0 and team[1 - t].shots > 0:
			r += 0.4
	var diff = team[t].goals - team[1 - t].goals
	r += clamp(diff, -3, 3) * 0.12
	if diff > 0:
		r += 0.15
	if r > RATING_SQUEEZE_FROM:
		r = RATING_SQUEEZE_FROM + (r - RATING_SQUEEZE_FROM) * RATING_SQUEEZE
	return clamp(stepify(r, 0.1), 3.0, 10.0)

# [[key, name, rating], ...] best first, for one team or both (t = -1)
func ratings(t = -1):
	var out = []
	for k in players.keys():
		if t >= 0 and not k.begins_with(str(t) + ":"):
			continue
		var nm = names.get(k, "")
		if nm == "":
			continue
		out.append([k, nm, rating(k)])
	out.sort_custom(self, "_byRating")
	return out

func _byRating(a, b):
	return a[2] > b[2]

func motm():
	# best player on the winning side; on a draw, best overall
	var diff = team[0].goals - team[1].goals
	var r = ratings(-1 if diff == 0 else (0 if diff > 0 else 1))
	if r.empty():
		return null
	return r[0]
