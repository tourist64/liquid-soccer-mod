extends Node

# Player career (tType 7), "Climb to the Top": you are a tall, athletic, physical striker who
# takes the striker's place at a small club. Goals and wins improve your ratings, bigger clubs
# send offers once you're good enough, and the aim is to become a world class striker.
# Matches are played 8v8 with the Champions League squads in Teams/6.

const UCL = preload("res://Scenes/UCL.gd")
const TEAM_DIR = "res://Teams/6/"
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
# More than this many goals in one match doesn't add any more.
const GOALS_COUNTED = 4

# Overall rating: a weighted average of the stats, spread so you start on 64.
const WEIGHTS = {"shoot": 0.3, "speed": 0.2, "agility": 0.15, "smart": 0.15, "aerial": 0.1, "strength": 0.1}
const START_OVERALL = 64
const OVERALL_PER_POINT = 9.0
const WORLD_CLASS = 90

const FIRST_OFFER_AFTER = 3     # matches before anyone comes calling
const MAX_OFFERS = 3

# Read by Game.gd / Hud.gd like the other tournaments.
var cup = 2
var leg = 0
var aggscore = Vector2.ZERO
var knockoutStage = false

var data = {}
var matchGoals = 0
var pending = false      # a career match is being played and hasn't been counted yet

# --- A new career ----------------------------------------------------------------------------

func create(playerName, club):
	randomize()
	data = {"name": playerName, "club": club, "stats": START_STATS.duplicate(), "matches": 0, "wins": 0,
		"draws": 0, "losses": 0, "goals": 0, "history": [], "offers": [], "turnedDown": [],
		"clubs": [club], "opponent": "", "gains": {}, "newOffers": 0, "news": "You've signed for " + club + ". Time to make a name for yourself."}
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

# A stat as a familiar 0-99 number for the screen.
func shown(stat):
	return int(clamp(round(data["stats"][stat] * 9.0), 1, 99))

# --- The next match ----------------------------------------------------------------------------

# Opponents are clubs about as good as yours, so the matches get harder as you move up.
func _pickOpponent():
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
	td.set("player" + str(strikerSlot(td)), playerDict())
	return td

func startMatch():
	matchGoals = 0
	pending = true

# Called by Game.gd for every goal.
func _goalBy(p, team1Scored):
	if not pending or not team1Scored or p == null or p.myTeam.teamID != 1:
		return
	if p.myTeam._nameOf(p.myID) == data["name"]:
		matchGoals += 1

# Full time. score.x is your side.
func _gamePlayed(score):
	if not pending:
		return
	pending = false
	var mine = int(score.x)
	var theirs = int(score.y)
	var won = mine > theirs
	data["matches"] += 1
	data["goals"] += matchGoals
	if won:
		data["wins"] += 1
	elif mine == theirs:
		data["draws"] += 1
	else:
		data["losses"] += 1
	var before = overall()
	_grow(matchGoals, won)
	var after = overall()
	data["history"].push_front({"club": data["club"], "vs": data["opponent"], "us": mine, "them": theirs, "goals": matchGoals})
	if data["history"].size() > 40:
		data["history"].pop_back()
	var news = "%d-%d against %s. You scored %d." % [mine, theirs, data["opponent"], matchGoals]
	if after > before:
		news += " Overall up to %d!" % after
	if before < WORLD_CLASS and after >= WORLD_CLASS:
		news = "You're officially a WORLD CLASS striker!"
	var fresh = _makeOffers(won, matchGoals)
	if fresh > 0:
		news += " You have a new offer."
	data["news"] = news
	_pickOpponent()
	saveState()

func _grow(goals, won):
	var g = min(goals, GOALS_COUNTED)
	var gains = {}
	for k in GROWTH:
		var up = (GROWTH[k][0] * g + (GROWTH[k][1] if won else 0.0) + GROWTH[k][2]) * GROWTH_RATE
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
