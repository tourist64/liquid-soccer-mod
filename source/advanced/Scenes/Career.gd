extends Node

# Player career (tType 7), "Climb to the Top": you are a tall, athletic, physical striker who
# takes the striker's place at a small club. Goals and wins improve your ratings, bigger clubs
# send offers once you're good enough, and the aim is to become a world class striker.
# Matches are played 8v8 with the Champions League squads in Teams/6.

const UCL = preload("res://Scenes/UCL.gd")
const TEAM_DIR = "res://Teams/6/"
# false: you manage the whole side with the normal controls. true: you control only your
# striker and the team plays long balls to him.
const PLAYER_LOCK = false
# Your team-mates read the game at least this well, however small the club.
const MATE_SMART = 10.0
const SAVE_FILE = "user://career.save"
const START_CLUBS = ["Slovan Bratislava", "Sabah", "Viking", "LASK"]

const START_STATS = {"speed": 7.5, "shoot": 6.0, "agility": 6.5, "smart": 6.5, "curl": 4.5,
	"aerial": 8.5, "strength": 9.0, "aggression": 8.0}
# Shooting stops at 10: past that the shot maths runs off its scale.
const STAT_CAPS = {"speed": 11.5, "shoot": 10.0, "agility": 10.0, "smart": 10.5, "curl": 9.0,
	"aerial": 11.0, "strength": 10.5, "aggression": 10.0}
const STAT_ORDER = ["shoot", "speed", "agility", "smart", "curl", "aerial", "strength", "aggression"]
const STAT_NAMES = {"speed": "Pace", "shoot": "Finishing", "agility": "Agility", "smart": "Positioning",
	"curl": "Technique", "aerial": "Heading", "strength": "Strength", "aggression": "Work rate"}

# How each stat grows: [per goal, for a win, for just playing].
const GROWTH = {"shoot": [0.11, 0.05, 0.02], "speed": [0.04, 0.04, 0.015], "agility": [0.04, 0.04, 0.015],
	"smart": [0.05, 0.07, 0.02], "curl": [0.07, 0.03, 0.01], "aerial": [0.04, 0.02, 0.01],
	"strength": [0.03, 0.02, 0.01], "aggression": [0.02, 0.03, 0.01]}
# Scales all growth: lower makes the climb longer.
const GROWTH_RATE = 0.65
# An assist is worth this much of a goal.
const ASSIST_SHARE = 0.5
# More than this many goals in one match doesn't add any more.
const GOALS_COUNTED = 4

# Overall rating: a weighted average of the stats, spread so you start on 64.
const WEIGHTS = {"shoot": 0.3, "speed": 0.2, "agility": 0.15, "smart": 0.15, "aerial": 0.1, "strength": 0.1}
const START_OVERALL = 64
const OVERALL_PER_POINT = 9.0
const WORLD_CLASS = 90

# The game runs on stats of about 0-10 (a few stars go higher). These turn them into EA FC style
# ratings for the screen: [stat, rating] points, straight lines between. Gameplay is unchanged.
const CURVE = [[0.0, 20.0], [4.0, 45.0], [6.0, 60.0], [7.0, 67.0], [8.0, 75.0], [9.0, 83.0], [10.0, 91.0], [11.0, 95.0], [12.0, 97.0], [13.0, 99.0]]
const PACE_CURVE = [[0.0, 20.0], [4.0, 45.0], [6.0, 60.0], [7.0, 67.0], [8.5, 77.0], [10.0, 87.0], [11.0, 92.0], [12.0, 95.0], [15.0, 99.0]]
const SHOOT_CURVE = [[0.0, 20.0], [3.5, 40.0], [6.0, 62.0], [7.0, 69.0], [8.0, 78.0], [9.0, 88.0], [9.5, 94.0], [10.0, 99.0]]
# Overall for everyone else, weighted by where they play.
const ROLE_WEIGHTS = {"GK": {"agility": 0.5, "smart": 0.5},
	"DEF": {"smart": 0.35, "aggression": 0.25, "speed": 0.2, "agility": 0.2},
	"MID": {"smart": 0.3, "curl": 0.25, "agility": 0.2, "speed": 0.15, "shoot": 0.1},
	"FWD": {"shoot": 0.35, "speed": 0.25, "agility": 0.2, "smart": 0.2}}

# Every second or third match is a big game against a giant, where playing well multiplies how
# much you improve.
const BIG_RATING = 89           # clubs rated this high count as giants
const BIG_DRAW_MULT = 1.5
const BIG_WIN_MULT = 2.0
const BIG_GOAL_MULT = 0.5       # added for every goal you score
const BIG_ASSIST_MULT = 0.25    # and for every assist
const BIG_MAX_MULT = 4.0
const SIM_BOOST = 4.0           # how much having you in the side helps a simulated result
const SIM_GROWTH = 0.8          # simulated matches teach you a bit less than playing them

const FIRST_OFFER_AFTER = 3     # matches before anyone comes calling
const MAX_OFFERS = 3

# Read by Game.gd / Hud.gd like the other tournaments.
var cup = 2
var leg = 0
var aggscore = Vector2.ZERO
var knockoutStage = false

var data = {}
var matchGoals = 0
var matchAssists = 0
var pending = false      # a career match is being played and hasn't been counted yet

# --- A new career ----------------------------------------------------------------------------

func create(playerName, club):
	randomize()
	data = {"name": playerName, "club": club, "stats": START_STATS.duplicate(), "matches": 0, "wins": 0,
		"draws": 0, "losses": 0, "goals": 0, "assists": 0, "history": [], "offers": [], "turnedDown": [],
		"clubs": [club], "opponent": "", "gains": {}, "newOffers": 0, "news": "You've signed for " + club + ". Time to make a name for yourself.",
		"bigIn": _bigGap(), "big": false}
	_pickOpponent()
	saveState()

func clubRating(club):
	return UCL.RATINGS[club]

func overall():
	return _overallOf(data["stats"])

func _overallOf(stats):
	var now = 0.0
	var start = 0.0
	for k in WEIGHTS:
		now += stats[k] * WEIGHTS[k]
		start += START_STATS[k] * WEIGHTS[k]
	return int(clamp(round(START_OVERALL + (now - start) * OVERALL_PER_POINT), 40, 99))

func isWorldClass():
	return overall() >= WORLD_CLASS

static func rateExact(stat, v):
	var curve = PACE_CURVE if stat == "speed" else (SHOOT_CURVE if stat == "shoot" else CURVE)
	for i in range(1, curve.size()):
		if v <= curve[i][0]:
			return range_lerp(v, curve[i - 1][0], curve[i][0], curve[i - 1][1], curve[i][1])
	return 99.0

# A stat as a familiar 0-99 number for the screen.
static func rate(stat, v):
	return int(clamp(round(rateExact(stat, float(v))), 1, 99))

func shown(stat):
	return rate(stat, data["stats"][stat])

# Position of squad entry i, from where it lines up when attacking (subs: from their shooting).
func roleOf(td, i, pp):
	if i == 0:
		return "GK"
	if i <= 7:
		var depth = td.att[i - 1].y
		return "DEF" if depth > 0.4 else ("MID" if depth > 0.22 else "FWD")
	var s = float(pp.get("shoot", 5.0))
	if s < 6.0:
		return "DEF"
	return "FWD" if s >= 8.0 and s >= float(pp.get("curl", 5.0)) else "MID"

func ratingOf(pp, role):
	var total = 0.0
	for k in ROLE_WEIGHTS[role]:
		total += rateExact(k, float(pp.get(k, 5.0))) * ROLE_WEIGHTS[role][k]
	return int(clamp(round(total), 1, 99))

# --- The next match ----------------------------------------------------------------------------

func _bigGap():
	return 2 + randi() % 2

# Opponents are clubs about as good as yours, so the matches get harder as you move up. Big
# games are against one of the giants.
func _pickOpponent():
	data["big"] = data.get("bigIn", 2) <= 1
	if data["big"]:
		var giants = []
		for c in UCL.RATINGS:
			if c != data["club"] and c != data["opponent"] and c != data.get("lastGiant", "") and UCL.RATINGS[c] >= BIG_RATING:
				giants.append(c)
		data["opponent"] = giants[randi() % giants.size()]
		return
	var mine = clubRating(data["club"])
	var pool = []
	var reach = 5
	while pool.size() < 4:
		pool = []
		for c in UCL.RATINGS:
			if c != data["club"] and abs(UCL.RATINGS[c] - mine) <= reach:
				pool.append(c)
		reach += 2
	var last = data["opponent"]
	if pool.has(last):
		pool.erase(last)
	data["opponent"] = pool[randi() % pool.size()]

func clubPath(club):
	return TEAM_DIR + club + ".tres"

# The squad slot that plays furthest forward (nearest the middle if two are level).
func strikerSlot(td):
	var best = 1
	var bestScore = 1000.0
	for i in range(1, 8):
		var v = td.att[i - 1]
		var score = v.y + abs(v.x - 0.5) * 0.3
		if score < bestScore:
			bestScore = score
			best = i
	return best

func playerDict():
	var d = {"name": data["name"], "facehair": 1, "hair": Color(0.08, 0.05, 0.04, 1), "hairtype": 4,
		"skin": Color(0.62, 0.43, 0.31, 1), "hitbox": 1.2, "height": 1.14}
	for k in data["stats"]:
		d[k] = data["stats"][k]
	return d

# Your club for this match, with you in place of its striker. Only a copy: the club file is
# never changed.
func buildTeam():
	var td = load(clubPath(data["club"])).duplicate()
	for i in range(12):
		var pp = td.get("player" + str(i))
		if typeof(pp) == TYPE_DICTIONARY:
			var sharp = pp.duplicate()
			sharp["smart"] = max(float(sharp.get("smart", 5.0)), MATE_SMART)
			td.set("player" + str(i), sharp)
	td.set("player" + str(strikerSlot(td)), playerDict())
	# Locked to your striker, the side plays kick and run around him: break fast like Madrid.
	if PLAYER_LOCK:
		td.counter = max(td.counter, 2.0)
	return td

func startMatch():
	matchGoals = 0
	matchAssists = 0
	pending = true

# Called by Game.gd for every goal, with the name of whoever assisted it ("" for none).
func _goalBy(p, team1Scored, assistName = ""):
	if not pending or not team1Scored or p == null or p.myTeam.teamID != 1:
		return
	if p.myTeam._nameOf(p.myID) == data["name"]:
		matchGoals += 1
	elif assistName == data["name"]:
		matchAssists += 1

# How much a big game multiplies your improvement.
func bigMultiplier(mine, theirs, goals, assists = 0):
	var m = BIG_WIN_MULT if mine > theirs else (BIG_DRAW_MULT if mine == theirs else 1.0)
	return min(m + goals * BIG_GOAL_MULT + assists * BIG_ASSIST_MULT, BIG_MAX_MULT)

# Skip playing: the result comes from the two clubs' strength (yours helped by how good you
# are), and you get a share of your side's goals.
func simulate():
	var club = clubRating(data["club"])
	var edge = overall() - club
	var gap = club + edge * 0.3 + SIM_BOOST - clubRating(data["opponent"])
	var mine = _poisson(clamp(UCL.BASE_GOALS * exp(UCL.GAP_FACTOR * gap), 0.25, 4.5))
	var theirs = _poisson(clamp(UCL.BASE_GOALS * exp(- UCL.GAP_FACTOR * gap), 0.25, 4.5))
	var share = clamp(0.5 + edge * 0.012, 0.35, 0.7)
	startMatch()
	for _i in range(mine):
		if randf() < share:
			matchGoals += 1
		elif randf() < 0.3:
			matchAssists += 1
	_gamePlayed(Vector2(mine, theirs), true)

func _poisson(lam):
	var l = exp(- lam)
	var k = 0
	var p = randf()
	while p > l and k < 9:
		k += 1
		p *= randf()
	return k

# Full time. score.x is your side.
func _gamePlayed(score, simulated = false):
	if not pending:
		return
	pending = false
	var mine = int(score.x)
	var theirs = int(score.y)
	var won = mine > theirs
	data["matches"] += 1
	data["goals"] += matchGoals
	data["assists"] = data.get("assists", 0) + matchAssists
	if won:
		data["wins"] += 1
	elif mine == theirs:
		data["draws"] += 1
	else:
		data["losses"] += 1
	var before = overall()
	var big = data.get("big", false)
	var mult = bigMultiplier(mine, theirs, matchGoals, matchAssists) if big else 1.0
	_grow(matchGoals + matchAssists * ASSIST_SHARE, won, mult * (SIM_GROWTH if simulated else 1.0))
	var after = overall()
	data["history"].push_front({"club": data["club"], "vs": data["opponent"], "us": mine, "them": theirs, "goals": matchGoals, "assists": matchAssists, "big": big, "sim": simulated})
	if data["history"].size() > 40:
		data["history"].pop_back()
	var news = "%d-%d against %s. Goals: %d, assists: %d." % [mine, theirs, data["opponent"], matchGoals, matchAssists]
	if after > before:
		news += " Overall up to %d!" % after
	if before < WORLD_CLASS and after >= WORLD_CLASS:
		news = "You're officially a WORLD CLASS striker!"
	if big and mult > 1.0:
		news = "BIG GAME bonus x%.1f! " % mult + news
	var fresh = _makeOffers(won, matchGoals + matchAssists)
	if fresh > 0:
		news += " You have a new offer."
	data["news"] = news
	if big:
		data["lastGiant"] = data["opponent"]
	data["bigIn"] = _bigGap() if big else data.get("bigIn", 2) - 1
	_pickOpponent()
	saveState()

func _grow(goals, won, mult):
	var g = min(goals, GOALS_COUNTED)
	var gains = {}
	for k in GROWTH:
		var up = (GROWTH[k][0] * g + (GROWTH[k][1] if won else 0.0) + GROWTH[k][2]) * GROWTH_RATE * mult
		var old = data["stats"][k]
		data["stats"][k] = min(old + up, STAT_CAPS[k])
		gains[k] = data["stats"][k] - old
	data["gains"] = gains

# --- Transfers ---------------------------------------------------------------------------------

# The strongest club that would want a player of this rating: the better you get, the bigger
# the step they're willing to take.
func interestLevel():
	var o = overall()
	return o + 4 + (o - START_OVERALL) * 0.2

func _suitors():
	var mine = clubRating(data["club"])
	var limit = interestLevel()
	var out = []
	for c in UCL.RATINGS:
		var r = UCL.RATINGS[c]
		if r > mine and r <= limit and not data["offers"].has(c) and not data["turnedDown"].has(c):
			out.append(c)
	out.sort_custom(self, "_byRating")
	return out

func _byRating(a, b):
	return UCL.RATINGS[a] > UCL.RATINGS[b]

# After a good enough match one of the biggest interested clubs makes an offer.
func _makeOffers(won, goals):
	if data["matches"] < FIRST_OFFER_AFTER or not (won or goals > 0):
		return 0
	var pool = _suitors()
	if pool.empty():
		return 0
	var pick = pool[randi() % int(min(pool.size(), 3))]
	data["offers"].push_front(pick)
	while data["offers"].size() > MAX_OFFERS:
		data["offers"].pop_back()
	data["newOffers"] = int(min(data["newOffers"] + 1, data["offers"].size()))
	# Clubs you turned down come back around after a while.
	if data["matches"] % 5 == 0:
		data["turnedDown"] = []
	return 1

func accept(club):
	if not data["offers"].has(club):
		return
	data["club"] = club
	data["clubs"].append(club)
	data["offers"] = []
	data["turnedDown"] = []
	data["newOffers"] = 0
	data["news"] = "Done deal! You're now %s's striker." % club
	_pickOpponent()
	saveState()

func reject(club):
	data["offers"].erase(club)
	data["turnedDown"].append(club)
	data["newOffers"] = 0
	saveState()

func seenOffers():
	if data["newOffers"] != 0:
		data["newOffers"] = 0
		saveState()

# --- Saving ------------------------------------------------------------------------------------

func saveState():
	var f = File.new()
	if f.open(SAVE_FILE, File.WRITE) == OK:
		f.store_var(data)
		f.close()

static func hasSave():
	return File.new().file_exists(SAVE_FILE)

func loadState():
	var f = File.new()
	if f.open(SAVE_FILE, File.READ) != OK:
		return false
	var d = f.get_var()
	f.close()
	if typeof(d) != TYPE_DICTIONARY or not d.has("stats") or not UCL.RATINGS.has(d.get("club", "")):
		return false
	data = d
	return true
