extends Node

# New UCL (tType 6): the 2026/27 Champions League, played 8v8.
# League phase: 36 clubs in one table, 8 matchdays against 8 different opponents.
# 1st-8th go straight to the last 16, 9th-24th play a knockout play-off, 25th-36th are out.
# Knockouts are single matches (penalties if level): play-off, last 16, quarters, semis, final.
# Matches the player isn't in are simulated from club strength, so big clubs usually win.

const TEAM_DIR = "res://Teams/6/"
const SAVE_FILE = "user://newucl2627.save"
# Two separate campaigns: slot 1 keeps the original save file, slot 2 has its own.
var slot = 1
static func slotFile(n):
	return SAVE_FILE if n == 1 else "user://newucl2627_%d.save" % n
const MATCHDAYS = 8
const ROUND_NAMES = ["Knockout play-off", "Round of 16", "Quarter-finals", "Semi-finals", "Final"]

# Club strength (about 65-92) for simulated results; also orders the clubs.
const RATINGS = {"Real Madrid": 95, "PSG": 94, "Arsenal": 91, "Bayern Munich": 93, "Barcelona": 93,
	"Man City": 89, "Liverpool": 89, "Inter": 87, "Atletico Madrid": 85, "Napoli": 84, "Dortmund": 83,
	"Aston Villa": 83, "Man Utd": 82, "Roma": 81, "Porto": 80, "Sporting CP": 80, "Villarreal": 80,
	"RB Leipzig": 80, "Fenerbahce": 80, "Galatasaray": 80, "Como": 79, "Stuttgart": 79, "Real Betis": 79,
	"Lille": 78, "PSV": 77, "Feyenoord": 74, "Lens": 77, "Club Brugge": 76, "Shakhtar Donetsk": 75,
	"AEK Athens": 74, "Bodo Glimt": 74, "Slavia Prague": 73, "LASK": 70, "Viking": 69, "Sabah": 67,
	"Slovan Bratislava": 67}

# Simulated scorelines: each side's expected goals is BASE_GOALS scaled by the strength gap.
# A 25-point gap (Madrid v Slovan Bratislava) is about 4.5 v 0.3 goals; level clubs about 1.3 each.
const BASE_GOALS = 1.3
const GAP_FACTOR = 0.06
const HOME_EDGE = 1.5
# In the knockouts, AI clubs rated this high (and any finalist) play with the sharpest AI (level 0).
const SHARP_AI_RATING = 84
# Big-game players: in the quarter-finals and later they step up (rating -> new value, capped at 10).
const BIG_GAME_PLAYERS = {"F Valverde": {"speed": 1.0, "aggression": 1.5, "agility": 1.0, "curl": 1.0, "smart": 0.5, "shoot": 1.0},
	"J Bellingham": {"speed": 1.0, "aggression": 1.0, "agility": 1.0, "curl": 0.5, "smart": 0.5}}
# Semi-finals and later only: extra shooting on top of the big-game boost.
const SEMI_SHOOT_PLAYERS = {"J Bellingham": 1.5}
const SEMI_ROUND = 3
# 2017 Real Madrid from the quarter-finals on: every player steps up by this much (cap 12),
# and Ronaldo gets extra on top.
const MADRID_2017_BOOST = {"speed": 1.5, "agility": 1.5, "curl": 1.5, "smart": 1.5, "shoot": 1.5}
const RONALDO_EXTRA = {"speed": 1.0, "shoot": 1.5, "agility": 0.5}
const MADRID_2017_CAP = 12.0
# Pace tops out at 11 (Mbappe is a one-off 13, see Team.gd PACE_OVERRIDES); boosted 2017 Madrid can go a little past 11.
const MADRID_2017_SPEED_CAP = 11.5
# Shooting stops at 10: past that the shot maths runs off its scale and drives shots into the ground.
const SHOOT_CAP = 10.0

# The real 2026/27 league-phase draw: 8 matchdays of [home, away].
const REAL_FIXTURES = [
	[["AEK Athens", "LASK"], ["Club Brugge", "Aston Villa"], ["Dortmund", "Villarreal"], ["Porto", "Man City"], ["Lille", "Real Betis"], ["Real Madrid", "Inter"], ["Barcelona", "Feyenoord"], ["Stuttgart", "Viking"], ["Liverpool", "Atletico Madrid"], ["PSG", "Slovan Bratislava"], ["Sporting CP", "Galatasaray"], ["Napoli", "Arsenal"], ["Fenerbahce", "Roma"], ["PSV", "Shakhtar Donetsk"], ["Como", "RB Leipzig"], ["Bayern Munich", "Bodo Glimt"], ["Man Utd", "Sabah"], ["Slavia Prague", "Lens"]],
	[["Lens", "Sporting CP"], ["Sabah", "Slavia Prague"], ["Arsenal", "Lille"], ["Atletico Madrid", "Man Utd"], ["Inter", "Club Brugge"], ["Galatasaray", "Barcelona"], ["RB Leipzig", "PSV"], ["Viking", "Bayern Munich"], ["Villarreal", "Napoli"], ["Feyenoord", "Como"], ["LASK", "Liverpool"], ["Roma", "Real Madrid"], ["Aston Villa", "Fenerbahce"], ["Shakhtar Donetsk", "AEK Athens"], ["Bodo Glimt", "Dortmund"], ["Man City", "PSG"], ["Real Betis", "Porto"], ["Slovan Bratislava", "Stuttgart"]],
	[["Fenerbahce", "Slavia Prague"], ["Sabah", "Dortmund"], ["Roma", "Slovan Bratislava"], ["Porto", "PSV"], ["Liverpool", "Villarreal"], ["Man City", "AEK Athens"], ["PSG", "Barcelona"], ["Napoli", "Bodo Glimt"], ["Stuttgart", "Atletico Madrid"], ["Como", "Man Utd"], ["Lille", "Galatasaray"], ["Aston Villa", "Viking"], ["Club Brugge", "Lens"], ["Bayern Munich", "Arsenal"], ["Inter", "Shakhtar Donetsk"], ["Real Madrid", "RB Leipzig"], ["Real Betis", "Feyenoord"], ["Sporting CP", "LASK"]],
	[["Shakhtar Donetsk", "Sporting CP"], ["Galatasaray", "Stuttgart"], ["Atletico Madrid", "Bayern Munich"], ["Barcelona", "Aston Villa"], ["Feyenoord", "Inter"], ["Bodo Glimt", "Lille"], ["LASK", "Slovan Bratislava"], ["Man Utd", "Roma"], ["Villarreal", "PSG"], ["AEK Athens", "Real Madrid"], ["Fenerbahce", "Liverpool"], ["Dortmund", "Real Betis"], ["Porto", "Napoli"], ["PSV", "Club Brugge"], ["RB Leipzig", "Man City"], ["Lens", "Como"], ["Slavia Prague", "Arsenal"], ["Viking", "Sabah"]],
	[["Bodo Glimt", "LASK"], ["Galatasaray", "Aston Villa"], ["Arsenal", "Dortmund"], ["Como", "AEK Athens"], ["Feyenoord", "Porto"], ["Man City", "Napoli"], ["RB Leipzig", "Lens"], ["Real Madrid", "PSV"], ["Slovan Bratislava", "Real Betis"], ["Sabah", "Barcelona"], ["Slavia Prague", "Villarreal"], ["Atletico Madrid", "Viking"], ["Club Brugge", "Liverpool"], ["Inter", "Stuttgart"], ["Shakhtar Donetsk", "Fenerbahce"], ["Lille", "Bayern Munich"], ["PSG", "Roma"], ["Sporting CP", "Man Utd"]],
	[["Viking", "Feyenoord"], ["Villarreal", "Sabah"], ["AEK Athens", "Galatasaray"], ["Roma", "Sporting CP"], ["Aston Villa", "PSG"], ["Barcelona", "Man City"], ["Bayern Munich", "Slavia Prague"], ["Man Utd", "RB Leipzig"], ["Napoli", "Club Brugge"], ["Real Betis", "Como"], ["Slovan Bratislava", "Shakhtar Donetsk"], ["Arsenal", "Real Madrid"], ["Dortmund", "Inter"], ["LASK", "Fenerbahce"], ["Liverpool", "Porto"], ["PSV", "Atletico Madrid"], ["Lens", "Bodo Glimt"], ["Stuttgart", "Lille"]],
	[["Bodo Glimt", "Atletico Madrid"], ["Galatasaray", "Feyenoord"], ["AEK Athens", "Roma"], ["Aston Villa", "Dortmund"], ["Inter", "Liverpool"], ["Porto", "Slavia Prague"], ["Lille", "Slovan Bratislava"], ["Real Madrid", "LASK"], ["Stuttgart", "Club Brugge"], ["Fenerbahce", "Villarreal"], ["Sabah", "Napoli"], ["Como", "PSG"], ["Man Utd", "Bayern Munich"], ["RB Leipzig", "Shakhtar Donetsk"], ["Lens", "Man City"], ["Real Betis", "Arsenal"], ["Sporting CP", "Barcelona"], ["Viking", "PSV"]],
	[["Arsenal", "Sabah"], ["Roma", "Lille"], ["Atletico Madrid", "Fenerbahce"], ["Dortmund", "AEK Athens"], ["Club Brugge", "Bodo Glimt"], ["Bayern Munich", "Real Betis"], ["Barcelona", "Como"], ["Shakhtar Donetsk", "Real Madrid"], ["Feyenoord", "RB Leipzig"], ["LASK", "Porto"], ["Liverpool", "Lens"], ["Man City", "Sporting CP"], ["PSG", "Galatasaray"], ["PSV", "Stuttgart"], ["Slavia Prague", "Aston Villa"], ["Napoli", "Viking"], ["Villarreal", "Man Utd"], ["Slovan Bratislava", "Inter"]]
]

# Read by Game.gd / Hud.gd like the other tournaments.
var cup = 2
var leg = 0
var aggscore = Vector2.ZERO
var knockoutStage = false

var files = []
var names = []
var shorts = []
var ratings = []
var tTeam = -1
var fixtures = []      # [matchday] -> Array of [home, away]
var results = []       # [matchday] -> Array of [home goals, away goals] (empty until played)
var matchday = 0
var table = []         # [club] -> {"p", "w", "d", "l", "gf", "ga", "pts"}
var koRound = 0
var ties = []          # current knockout round: Array of [a, b]
var koResults = []     # [round] -> Array of {"a", "b", "s": [a goals, b goals], "pens", "w"}
var champion = -1
# Two-legged ties (all knockout rounds except the final): the lower seed hosts the first leg.
# koLeg is the player's next leg (1 or 2); firstLeg is that tie's first-leg score [home, away].
var koLeg = 1
var firstLeg = []
var playerOut = false

func _init():
	for f in _sortedFiles():
		var t = load(TEAM_DIR + f + ".tres")
		files.append(f)
		names.append(t.teamname)
		shorts.append(t.shortname)
		ratings.append(RATINGS[f])

func _sortedFiles():
	var out = RATINGS.keys()
	out.sort_custom(self, "_byRating")
	return out

func _byRating(a, b):
	if RATINGS[a] != RATINGS[b]:
		return RATINGS[a] > RATINGS[b]
	return a < b

# Picking Real Madrid you can take the 2017 side (Ronaldo, Modric, Kroos) instead of today's.
const MADRID_2017 = "res://Teams/5/Real Madrid 2017.tres"
var madrid2017 = false

func path(i):
	if madrid2017 and files[i] == "Real Madrid":
		return MADRID_2017
	return TEAM_DIR + files[i] + ".tres"

# --- New tournament -------------------------------------------------------------------------

func start(player):
	randomize()
	tTeam = player
	matchday = 0
	koRound = 0
	ties = []
	koResults = []
	champion = -1
	playerOut = false
	knockoutStage = false
	table = []
	for _i in range(files.size()):
		table.append({"p": 0, "w": 0, "d": 0, "l": 0, "gf": 0, "ga": 0, "pts": 0})
	_makeFixtures()
	saveState()

# The real 2026/27 league-phase fixtures, home and away as drawn.
func _makeFixtures():
	var idx = {}
	for i in range(files.size()):
		idx[files[i]] = i
	fixtures = []
	results = []
	for m in range(MATCHDAYS):
		var day = []
		for f in REAL_FIXTURES[m]:
			day.append([idx[f[0]], idx[f[1]]])
		fixtures.append(day)
		results.append([])

# --- What the player plays next -------------------------------------------------------------

# [home, away] of the player's next match, or [] if there is none.
func nextMatch():
	if champion != -1 or playerOut:
		return []
	if not knockoutStage:
		for f in fixtures[matchday]:
			if f[0] == tTeam or f[1] == tTeam:
				return f
		return []
	for t in ties:
		if t[0] == tTeam or t[1] == tTeam:
			if _twoLegged() and koLeg == 1:
				return [t[1], t[0]]
			return t
	return []

func _twoLegged():
	return knockoutStage and koRound < 4

# Read by Game.gd: 1 = first leg (no shootout), 2 = second leg (aggregate + shootout), 0 = single.
func _syncLeg():
	leg = (1 if koLeg == 1 else 2) if _twoLegged() else 0
	aggscore = Vector2(firstLeg[0], firstLeg[1]) if (leg == 2 and firstLeg.size() == 2) else Vector2.ZERO

func isFinal():
	return knockoutStage and koRound == 4

func stageName():
	if champion != -1:
		return "Champions: " + names[champion]
	if not knockoutStage:
		return "League phase - Matchday " + str(matchday + 1) + " of " + str(MATCHDAYS)
	if _twoLegged() and nextMatch().size() == 2:
		return ROUND_NAMES[koRound] + (" - 1st leg" if koLeg == 1 else " - 2nd leg")
	return ROUND_NAMES[koRound]

# --- Results --------------------------------------------------------------------------------

# Called by Hud.gd after the player's match: score.x is the home side (team1), score.y the away.
# Second legs arrive as the aggregate (Game.gd adds the first leg and any shootout), seen from
# the second leg's home side, which is the tie's first club.
func _gamePlayed(score):
	var f = nextMatch()
	if f.size() == 2:
		if _twoLegged() and koLeg == 1:
			firstLeg = [int(score.x), int(score.y)]
			koLeg = 2
		else:
			_advance([int(score.x), int(score.y)])
	_syncLeg()
	saveState()

# Plays out the rest of the current matchday or round around the player's result.
func _advance(playerScore):
	if not knockoutStage:
		var day = []
		for f in fixtures[matchday]:
			var s = playerScore if (playerScore != null and (f[0] == tTeam or f[1] == tTeam)) else _simScore(f[0], f[1], true)
			day.append(s)
			_record(f[0], f[1], s)
		results[matchday] = day
		matchday += 1
		if matchday >= MATCHDAYS:
			_startKnockouts()
		return
	var rnd = []
	var winners = []
	for t in ties:
		var s
		var pens = false
		var w
		var mine = t[0] == tTeam or t[1] == tTeam
		var legs = []
		if playerScore != null and mine:
			s = playerScore
			if _twoLegged() and firstLeg.size() == 2:
				legs = [[firstLeg[1], firstLeg[0]], [s[0] - firstLeg[1], s[1] - firstLeg[0]]]
			# Game.gd adds the shootout to the score, so a level score here can't happen; just in case:
			w = t[0] if s[0] >= s[1] else t[1]
		else:
			if _twoLegged():
				# Aggregate over both legs: first at the lower seed's ground (t[1]), then at t[0].
				var l1 = firstLeg if (mine and koLeg == 2 and firstLeg.size() == 2) else _firstLegScore(t[1], t[0])
				secondLegSim = true
				var l2 = _simScore(t[0], t[1], true)
				secondLegSim = false
				s = [l1[1] + l2[0], l1[0] + l2[1]]
				legs = [[l1[1], l1[0]], [l2[0], l2[1]]]
			else:
				s = _simScore(t[0], t[1], false)
			if s[0] == s[1]:
				pens = true
				w = t[0] if randf() < _penEdge(t[0], t[1]) else t[1]
			else:
				w = t[0] if s[0] > s[1] else t[1]
		if (t[0] == tTeam or t[1] == tTeam) and w != tTeam:
			playerOut = true
		rnd.append({"a": t[0], "b": t[1], "s": s, "pens": pens, "w": w, "l": legs})
		winners.append(w)
	koResults.append(rnd)
	koLeg = 1
	firstLeg = []
	_nextRound(winners)
	_syncLeg()

func _record(h, a, s):
	for side in [[h, s[0], s[1]], [a, s[1], s[0]]]:
		var row = table[side[0]]
		row["p"] += 1
		row["gf"] += side[1]
		row["ga"] += side[2]
		if side[1] > side[2]:
			row["w"] += 1
			row["pts"] += 3
		elif side[1] == side[2]:
			row["d"] += 1
			row["pts"] += 1
		else:
			row["l"] += 1

# 2017 Real Madrid in the quarter-finals and later: Champions League mode, far stronger.
const MADRID_2017_KO_RATING = 10.0
func strength(i):
	var r = ratings[i]
	if madrid2017 and files[i] == "Real Madrid" and knockoutStage and koRound >= 2:
		r += MADRID_2017_KO_RATING
	# Second legs: the Bernabeu edge, Madrid a bit stronger still (the comeback kings, within reason).
	if secondLegSim and files[i] == "Real Madrid":
		r += MADRID_SECOND_LEG
	return r

# Semi-final first legs only: once in a while Madrid get beaten away from home (0-2, sometimes
# 0-3) and have to pull off a comeback at the Bernabeu.
const COLLAPSE_CHANCE = 0.1
const MADRID_SECOND_LEG = 8.0
var secondLegSim = false
func _firstLegScore(home, away):
	if files[away] == "Real Madrid" and koRound == SEMI_ROUND and randf() < COLLAPSE_CHANCE:
		var r = randf()
		return [2 if r < 0.7 else 3, 0]
	return _simScore(home, away, true)

func _simScore(a, b, homeEdge):
	var gap = strength(a) - strength(b) + (HOME_EDGE if homeEdge else 0.0)
	var top = 4.5
	return [_poisson(clamp(BASE_GOALS * exp(GAP_FACTOR * gap), 0.25, top)),
		_poisson(clamp(BASE_GOALS * exp(- GAP_FACTOR * gap), 0.25, top))]

func _poisson(lam):
	var l = exp(- lam)
	var k = 0
	var p = randf()
	while p > l and k < 9:
		k += 1
		p *= randf()
	return k

# Chance the first club wins a shootout: slightly favours the stronger side.
func _penEdge(a, b):
	return clamp(0.5 + 0.01 * (strength(a) - strength(b)), 0.35, 0.65)

# --- Table and knockouts --------------------------------------------------------------------

# Club indices from 1st to 36th: points, goal difference, goals scored, then strength.
func standings():
	var order = range(files.size())
	order.sort_custom(self, "_byTable")
	return order

func _byTable(a, b):
	var ta = table[a]
	var tb = table[b]
	if ta.pts != tb.pts:
		return ta.pts > tb.pts
	if ta.gf - ta.ga != tb.gf - tb.ga:
		return ta.gf - ta.ga > tb.gf - tb.ga
	if ta.gf != tb.gf:
		return ta.gf > tb.gf
	return ratings[a] > ratings[b]

func position(i):
	return standings().find(i) + 1

func _startKnockouts():
	knockoutStage = true
	koRound = 0
	var st = standings()
	if st.find(tTeam) >= 24:
		playerOut = true
	# 9th v 24th, 10th v 23rd ... 16th v 17th; the higher-placed club is at home.
	ties = []
	for k in range(8):
		ties.append([st[8 + k], st[23 - k]])
	koResults = []
	koLeg = 1
	firstLeg = []
	_syncLeg()

func _nextRound(winners):
	koRound += 1
	if koRound == 1:
		# Last 16: the top 8 meet the play-off winners (1st plays the 16th/17th winner and so on),
		# ordered so 1st and 2nd can only meet in the final.
		var st = standings()
		var seeded = []
		for k in range(8):
			seeded.append([st[k], winners[7 - k]])
		ties = [seeded[0], seeded[7], seeded[3], seeded[4], seeded[1], seeded[6], seeded[2], seeded[5]]
		return
	if winners.size() == 1:
		champion = winners[0]
		ties = []
		return
	ties = []
	for k in range(0, winners.size(), 2):
		ties.append([winners[k], winners[k + 1]])

# A round the player isn't in (e.g. the play-off when they finished top 8).
func simulateRound():
	_advance(null)
	saveState()

# The player's own "simulate" button: in a two-legged tie only the next leg is simulated, so
# either leg can still be played by hand. Everything else plays out with the round as before.
func simulateMatch():
	var f = nextMatch()
	if f.size() == 2 and _twoLegged() and koLeg == 1:
		firstLeg = _firstLegScore(f[0], f[1])
		koLeg = 2
		_syncLeg()
		saveState()
		return
	simulateRound()

# After the player is knocked out: play everything out to the final.
func simulateToEnd():
	while champion == -1:
		_advance(null)
	saveState()

# --- Save / load ----------------------------------------------------------------------------

func saveState():
	var f = File.new()
	if f.open(slotFile(slot), File.WRITE) != OK:
		return
	f.store_line(to_json({"files": files, "tTeam": tTeam, "fixtures": fixtures, "results": results,
		"matchday": matchday, "table": table, "koRound": koRound, "ties": ties, "koResults": koResults,
		"champion": champion, "playerOut": playerOut, "knockoutStage": knockoutStage,
		"koLeg": koLeg, "firstLeg": firstLeg, "madrid2017": madrid2017}))
	f.close()

static func hasSave(n = 1):
	return File.new().file_exists(slotFile(n))

func loadState():
	var f = File.new()
	if not f.file_exists(slotFile(slot)) or f.open(slotFile(slot), File.READ) != OK:
		return false
	var d = parse_json(f.get_line())
	f.close()
	if typeof(d) != TYPE_DICTIONARY:
		return false
	# Saves store clubs by position in the rating order; if the ratings changed since, map the
	# saved positions onto today's order (same clubs, different order).
	var saved = d.get("files", [])
	if saved.size() != files.size():
		return false
	var m = []
	for fname in saved:
		var k = files.find(fname)
		if k == -1:
			return false
		m.append(k)
	tTeam = _map(m, int(d.tTeam))
	madrid2017 = bool(d.get("madrid2017", false))
	fixtures = []
	for md in _ints(d.fixtures):
		var day = []
		for fx in md:
			day.append([m[fx[0]], m[fx[1]]])
		fixtures.append(day)
	results = _ints(d.results)
	matchday = int(d.matchday)
	table = []
	for _i in range(files.size()):
		table.append({})
	for i in range(d.table.size()):
		var r = {}
		for k in d.table[i]:
			r[k] = int(d.table[i][k])
		table[m[i]] = r
	koRound = int(d.koRound)
	ties = []
	for tie in _ints(d.ties):
		ties.append([m[tie[0]], m[tie[1]]])
	koResults = []
	for rnd in d.koResults:
		var rr = []
		for t in rnd:
			rr.append({"a": m[int(t.a)], "b": m[int(t.b)], "s": _ints(t.s), "pens": bool(t.pens), "w": _map(m, int(t.w)), "l": _ints(t.get("l", []))})
		koResults.append(rr)
	champion = _map(m, int(d.champion))
	playerOut = bool(d.playerOut)
	knockoutStage = bool(d.knockoutStage)
	koLeg = int(d.get("koLeg", 1))
	firstLeg = _ints(d.get("firstLeg", []))
	_syncLeg()
	return true

func _map(m, i):
	return m[i] if i >= 0 and i < m.size() else i

# JSON brings numbers back as floats; turn nested arrays of numbers back into ints.
func _ints(v):
	if typeof(v) == TYPE_ARRAY:
		var out = []
		for x in v:
			out.append(_ints(x))
		return out
	if typeof(v) == TYPE_REAL:
		return int(v)
	return v
