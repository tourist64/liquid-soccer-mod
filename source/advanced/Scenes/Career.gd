extends Node

# Manager career (tType 7), "Climb to the Top": you take over a small club and manage the whole
# side with the normal controls. Results move your manager rating (Elo style), a better rating
# brings offers from bigger clubs, and now and then a surprise job turns up out of nowhere.
# Matches are played 8v8 with the Champions League squads in Teams/6.

const UCL = preload("res://Scenes/UCL.gd")
const TEAM_DIR = "res://Teams/6/"
const SAVE_FILE = "user://career.save"
const START_CLUBS = ["Slovan Bratislava", "Sabah", "Viking", "LASK"]
# Your players read the game at least this well, however small the club.
const SQUAD_SMART = 10.0

# --- The rating ------------------------------------------------------------------------------
# Like Elo: what a result is worth depends on how likely it was. On top of that, big games pay
# out far more for winning and barely cost anything to lose, while losing an ordinary match hurts.
const START_ELO = 1000
const MIN_ELO = 500
const ELO_K = 40.0
const ELO_SPREAD = 12.0         # club rating gap at which the stronger side is a 10-1 favourite
const MARGIN_BONUS = 0.15       # extra for each goal you win by, beyond the first
const BIG_WIN_MULT = 3.0
const BIG_DRAW_MULT = 1.5
const BIG_LOSS_MULT = 0.25
const BIG_LOSS_LEAST = 3        # a lost big game costs between these two
const BIG_LOSS_MOST = 10
const SMALL_LOSS_MULT = 1.5
const SMALL_LOSS_LEAST = 15     # losing an ordinary match always costs at least this
const WIN_LEAST = 8
const BIG_GOAL_ELO = 8          # extra for every goal against a big team, win or lose
const BIG_GOALS_COUNTED = 5

# [rating needed, title]
const TITLES = [[0, "Rookie"], [1100, "Rising Star"], [1250, "Established"], [1400, "Elite"], [1500, "WORLD CLASS"]]

# --- Matches ---------------------------------------------------------------------------------
# Every second or third match is a big game against a giant.
const BIG_RATING = 89           # clubs rated this high count as giants
const ANY_OPPONENT = 0.6        # share of other matches against any club, whatever its size
const UNDERDOG_GAP = 12         # facing a club this much better than yours is a big game too
const SIM_BOOST = 4.0           # how much your management helps a simulated result
# Simulations also go by the team's form: its last few matches since you took over.
const SIM_WIN = 2.4             # what each of those results adds
const SIM_DRAW = 0.6
const SIM_LOSS = -1.2
const SIM_PER_GOAL = 0.3        # and each goal the side scored in them
const BIG_GOAL_WORTH = 3        # a goal against a big team counts as this many
const SIM_FORM_LOW = -6.0       # form can't swing the odds further than this
const SIM_FORM_HIGH = 12.0

# --- The sack ----------------------------------------------------------------------------------
# The board looks at what your last few matches did to your rating. Losing to giants costs
# little, so it takes a real run of bad results.
const FORM_MATCHES = 5
const SACK_AFTER = 4            # matches at a club before they'll judge you
const WARN_AT = -35
const SACK_AT = -60

# --- Jobs ------------------------------------------------------------------------------------
const FIRST_OFFER_AFTER = 3     # matches before anyone comes calling
const MAX_OFFERS = 3
const FIRST_SURPRISE_AFTER = 2
const SURPRISE_CHANCE = 0.15    # per match
const RESCUE_SHARE = 0.3        # how many surprises are a rescue job rather than a giant gambling on you
const RESCUE_BONUS = 60

# EA FC style ratings for the Squads screen. The game runs on stats of about 0-10 (a few stars
# go higher): [stat, rating] points, straight lines between. Gameplay is unchanged.
const CURVE = [[0.0, 20.0], [4.0, 45.0], [6.0, 60.0], [7.0, 67.0], [8.0, 75.0], [9.0, 83.0], [10.0, 91.0], [11.0, 95.0], [12.0, 97.0], [13.0, 99.0]]
const PACE_CURVE = [[0.0, 20.0], [4.0, 45.0], [6.0, 60.0], [7.0, 67.0], [8.5, 77.0], [10.0, 87.0], [11.0, 92.0], [12.0, 95.0], [15.0, 99.0]]
const SHOOT_CURVE = [[0.0, 20.0], [3.5, 40.0], [6.0, 62.0], [7.0, 69.0], [8.0, 78.0], [9.0, 88.0], [9.5, 94.0], [10.0, 99.0]]
# Overall rating, weighted by where a player plays.
const ROLE_WEIGHTS = {"GK": {"agility": 0.5, "smart": 0.5},
	"DEF": {"smart": 0.35, "aggression": 0.25, "speed": 0.2, "agility": 0.2},
	"MID": {"smart": 0.3, "curl": 0.25, "agility": 0.2, "speed": 0.15, "shoot": 0.1},
	"FWD": {"shoot": 0.35, "speed": 0.25, "agility": 0.2, "smart": 0.2}}

# Read by Game.gd / Hud.gd like the other tournaments.
var cup = 2
var leg = 0
var aggscore = Vector2.ZERO
var knockoutStage = false

var data = {}
var pending = false      # a career match is being played and hasn't been counted yet

# --- A new career ----------------------------------------------------------------------------

func create(managerName, club):
	randomize()
	data = {"name": managerName, "club": club, "elo": START_ELO, "best": START_ELO, "matches": 0, "wins": 0,
		"draws": 0, "losses": 0, "stint": 0, "sacked": false, "goalsFor": 0, "goalsAgainst": 0, "history": [], "offers": [], "turnedDown": [], "surprise": {},
		"clubs": [club], "opponent": "", "newOffers": 0, "bigIn": _bigGap(), "big": false,
		"news": "You're the new manager of " + club + ". Time to make a name for yourself."}
	_pickOpponent()
	saveState()

func clubRating(club):
	return UCL.RATINGS[club]

func clubPath(club):
	return TEAM_DIR + club + ".tres"

func title():
	var t = TITLES[0][1]
	for step in TITLES:
		if data["elo"] >= step[0]:
			t = step[1]
	return t

# The next title up as [rating, title], or [] at the top.
func nextTitle():
	for step in TITLES:
		if data["elo"] < step[0]:
			return step
	return []

# --- The rating --------------------------------------------------------------------------------

# What this scoreline against the next opponent does to your rating.
func eloChange(mine, theirs):
	var gap = clubRating(data["opponent"]) - clubRating(data["club"])
	var expected = 1.0 / (1.0 + pow(10.0, gap / ELO_SPREAD))
	var result = 1.0 if mine > theirs else (0.5 if mine == theirs else 0.0)
	var change = ELO_K * (result - expected)
	var big = data.get("big", false)
	if mine > theirs:
		change *= 1.0 + min(mine - theirs - 1, 3) * MARGIN_BONUS
		if big:
			change *= BIG_WIN_MULT
		change = max(change, WIN_LEAST)
	elif mine == theirs:
		if big and change > 0.0:
			change *= BIG_DRAW_MULT
	elif big:
		change = clamp(change * BIG_LOSS_MULT, - BIG_LOSS_MOST, - BIG_LOSS_LEAST)
	else:
		change = min(change * SMALL_LOSS_MULT, - SMALL_LOSS_LEAST)
	if big:
		change += min(mine, BIG_GOALS_COUNTED) * BIG_GOAL_ELO
	return int(round(change))

# --- The next match ----------------------------------------------------------------------------

func _bigGap():
	return 2 + randi() % 2

# Every second or third match is against a giant. The rest can be anyone below that, big or
# small, whatever size your club is: sometimes a side at your level, more often any of them.
func _pickOpponent():
	var mine = clubRating(data["club"])
	var last = data["opponent"]
	var scheduled = data.get("bigIn", 2) <= 1
	var pool = []
	if scheduled:
		for c in UCL.RATINGS:
			if c != data["club"] and c != last and c != data.get("lastGiant", "") and UCL.RATINGS[c] >= BIG_RATING:
				pool.append(c)
	else:
		for c in UCL.RATINGS:
			if c != data["club"] and c != last and UCL.RATINGS[c] < BIG_RATING:
				pool.append(c)
		if randf() >= ANY_OPPONENT:
			var level = []
			var reach = 5
			while level.size() < 4:
				level = []
				for c in pool:
					if abs(UCL.RATINGS[c] - mine) <= reach:
						level.append(c)
				reach += 2
			pool = level
	data["opponent"] = pool[randi() % pool.size()]
	data["big"] = scheduled or clubRating(data["opponent"]) - mine >= UNDERDOG_GAP

# Your club for this match: only a copy, the club file is never changed.
func buildTeam():
	var td = load(clubPath(data["club"])).toGameScale()
	if td == load(clubPath(data["club"])):
		td = td.duplicate()
	for i in range(12):
		var pp = td.get("player" + str(i))
		if typeof(pp) == TYPE_DICTIONARY:
			var sharp = pp.duplicate()
			sharp["smart"] = max(float(sharp.get("smart", 5.0)), SQUAD_SMART)
			td.set("player" + str(i), sharp)
	return td

func startMatch():
	pending = not data.get("sacked", false)

# A side that's been winning and scoring does better when you simulate. Only this team's recent
# matches count: not your rating, and not what you did at other clubs.
func teamForm():
	var form = 0.0
	for i in range(int(min(min(data.get("stint", 0), FORM_MATCHES), data["history"].size()))):
		var m = data["history"][i]
		form += SIM_WIN if m["us"] > m["them"] else (SIM_DRAW if m["us"] == m["them"] else SIM_LOSS)
		form += m["us"] * (BIG_GOAL_WORTH if m.get("big", false) else 1) * SIM_PER_GOAL
	return clamp(form, SIM_FORM_LOW, SIM_FORM_HIGH)

func simBoost():
	return SIM_BOOST + teamForm()

# Skip playing: the result comes from the two clubs' strength, with a boost for your management.
func simulate():
	if data.get("sacked", false):
		return
	var gap = clubRating(data["club"]) + simBoost() - clubRating(data["opponent"])
	var mine = _poisson(clamp(UCL.BASE_GOALS * exp(UCL.GAP_FACTOR * gap), 0.25, 4.5))
	var theirs = _poisson(clamp(UCL.BASE_GOALS * exp(- UCL.GAP_FACTOR * gap), 0.25, 4.5))
	startMatch()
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
	var big = data.get("big", false)
	var change = eloChange(mine, theirs)
	var before = title()
	data["elo"] = int(max(data["elo"] + change, MIN_ELO))
	data["best"] = int(max(data.get("best", START_ELO), data["elo"]))
	data["matches"] += 1
	data["stint"] = data.get("stint", 0) + 1
	data["goalsFor"] += mine
	data["goalsAgainst"] += theirs
	if mine > theirs:
		data["wins"] += 1
	elif mine == theirs:
		data["draws"] += 1
	else:
		data["losses"] += 1
	data["history"].push_front({"club": data["club"], "vs": data["opponent"], "us": mine, "them": theirs, "big": big, "sim": simulated, "change": change})
	if data["history"].size() > 40:
		data["history"].pop_back()
	var news = "%d-%d against %s. Rating %s%d." % [mine, theirs, data["opponent"], "+" if change >= 0 else "", change]
	if big and mine > theirs:
		news = "HUGE WIN! " + news
	if title() != before and change > 0:
		news += " You're now %s!" % title()
	# A surprise job is only on the table until your next match.
	data["surprise"] = {}
	if data["stint"] >= SACK_AFTER and change < 0 and recentForm() <= SACK_AT:
		_sack()
		news += " %s have SACKED you. Other clubs have been in touch." % data["club"]
	else:
		if data["stint"] >= SACK_AFTER - 1 and recentForm() <= WARN_AT:
			news += " WARNING: the board is losing patience."
		if _makeOffers(change):
			news += " You have a new offer."
		if _makeSurprise():
			news += " A SURPRISE job has come in!"
	data["news"] = news
	if big:
		data["lastGiant"] = data["opponent"]
	data["bigIn"] = _bigGap() if big else data.get("bigIn", 2) - 1
	_pickOpponent()
	saveState()

# --- The sack ----------------------------------------------------------------------------------

# Rating won or lost over your last few matches in this job.
func recentForm():
	var total = 0
	for i in range(int(min(min(data.get("stint", 0), FORM_MATCHES), data["history"].size()))):
		total += data["history"][i].get("change", 0)
	return total

# Out of work: three clubs no bigger than the one that let you go want you. At the very bottom
# it's the three smallest others.
func _sack():
	data["sacked"] = true
	var mine = clubRating(data["club"])
	var others = UCL.RATINGS.keys()
	others.erase(data["club"])
	others.sort_custom(self, "_byRating")
	var pool = []
	for c in others:
		if UCL.RATINGS[c] <= mine:
			pool.append(c)
	if pool.size() < 3:
		pool = others.slice(others.size() - 3, others.size() - 1)
	# Pick from the best of what's left, so it isn't always a drop to the bottom.
	pool = pool.slice(0, int(min(pool.size(), 6)) - 1)
	pool.shuffle()
	data["offers"] = pool.slice(0, MAX_OFFERS - 1)
	data["newOffers"] = data["offers"].size()
	data["turnedDown"] = []

# --- Jobs --------------------------------------------------------------------------------------

# The strongest club that would hire a manager with your rating.
func interestLevel():
	return 71.0 + (data["elo"] - START_ELO) / 20.0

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

# After a result that lifted your rating, one of the biggest interested clubs makes an offer.
func _makeOffers(change):
	# Clubs you turned down come back around after a while.
	if data["matches"] % 5 == 0:
		data["turnedDown"] = []
	if data["matches"] < FIRST_OFFER_AFTER or change <= 0:
		return false
	var pool = _suitors()
	if pool.empty():
		return false
	var pick = pool[randi() % int(min(pool.size(), 3))]
	data["offers"].push_front(pick)
	while data["offers"].size() > MAX_OFFERS:
		data["offers"].pop_back()
	data["newOffers"] = int(min(data["newOffers"] + 1, data["offers"].size()))
	return true

# Out of the blue, whatever your rating: either a much bigger club gambling on you, or a
# struggling one paying a rating bonus to come and rescue them.
func _makeSurprise():
	if data["matches"] < FIRST_SURPRISE_AFTER or randf() >= SURPRISE_CHANCE:
		return false
	var mine = clubRating(data["club"])
	var bigger = []
	var smaller = []
	for c in UCL.RATINGS:
		if c == data["club"] or data["offers"].has(c):
			continue
		if UCL.RATINGS[c] > max(interestLevel() + 3, mine):
			bigger.append(c)
		elif UCL.RATINGS[c] < mine:
			smaller.append(c)
	var rescue = not smaller.empty() and (bigger.empty() or randf() < RESCUE_SHARE)
	var pool = smaller if rescue else bigger
	if pool.empty():
		return false
	var club = pool[randi() % pool.size()]
	var why = "They're in crisis. Rescue them for +%d rating." % RESCUE_BONUS
	if not rescue:
		var reasons = ["They sacked their manager and want to gamble on you.",
			"Their new owner saw your last match and wants you.",
			"Their manager walked out overnight."]
		why = reasons[randi() % reasons.size()]
	data["surprise"] = {"club": club, "why": why, "bonus": RESCUE_BONUS if rescue else 0}
	data["newOffers"] += 1
	return true

func accept(club):
	var surprise = data.get("surprise", {})
	var bonus = 0
	if surprise.get("club", "") == club:
		bonus = surprise["bonus"]
	elif not data["offers"].has(club):
		return
	data["club"] = club
	data["clubs"].append(club)
	data["stint"] = 0
	data["sacked"] = false
	data["elo"] += bonus
	data["best"] = int(max(data.get("best", START_ELO), data["elo"]))
	data["offers"] = []
	data["turnedDown"] = []
	data["surprise"] = {}
	data["newOffers"] = 0
	data["news"] = "Done deal! You're the new manager of %s." % club
	if bonus > 0:
		data["news"] += " Rating +%d." % bonus
	_pickOpponent()
	saveState()

func reject(club):
	# Out of work you have to take one of them.
	if data.get("sacked", false):
		return
	if data.get("surprise", {}).get("club", "") == club:
		data["surprise"] = {}
	else:
		data["offers"].erase(club)
		data["turnedDown"].append(club)
	data["newOffers"] = 0
	saveState()

func seenOffers():
	if data["newOffers"] != 0:
		data["newOffers"] = 0
		saveState()

# --- Squad ratings -----------------------------------------------------------------------------

static func rateExact(stat, v, raw = false):
	# FC 27 rated squads already hold 0-99 ratings.
	if raw:
		return v
	var curve = PACE_CURVE if stat == "speed" else (SHOOT_CURVE if stat == "shoot" else CURVE)
	for i in range(1, curve.size()):
		if v <= curve[i][0]:
			return range_lerp(v, curve[i - 1][0], curve[i][0], curve[i - 1][1], curve[i][1])
	return 99.0

# A stat as a familiar 0-99 number for the screen.
static func rate(stat, v, raw = false):
	return int(clamp(round(rateExact(stat, float(v), raw)), 1, 99))

static func isRaw(td):
	return td.get("statScale") != null and td.statScale > 10.0

# Position of squad entry i, from where it lines up when attacking (subs: from their shooting).
func roleOf(td, i, pp):
	if i == 0:
		return "GK"
	if i <= 7:
		var depth = td.att[i - 1].y
		return "DEF" if depth > 0.4 else ("MID" if depth > 0.22 else "FWD")
	var s = float(pp.get("shoot", 5.0))
	var raw = isRaw(td)
	if s < (61.0 if raw else 6.0):
		return "DEF"
	return "FWD" if s >= (75.0 if raw else 8.0) and s >= float(pp.get("curl", 5.0)) else "MID"

func ratingOf(pp, role, raw = false):
	var total = 0.0
	for k in ROLE_WEIGHTS[role]:
		total += rateExact(k, float(pp.get(k, 50.0 if raw else 5.0)), raw) * ROLE_WEIGHTS[role][k]
	return int(clamp(round(total), 1, 99))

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
	if typeof(d) != TYPE_DICTIONARY or not d.has("club") or not UCL.RATINGS.has(d.get("club", "")):
		return false
	data = d
	# Saves from before goals were counted: add them up from the match list.
	if not data.has("goalsFor"):
		data["goalsFor"] = 0
		data["goalsAgainst"] = 0
		for m in data.get("history", []):
			data["goalsFor"] += int(m["us"])
			data["goalsAgainst"] += int(m["them"])
	# A save from the old player career carries on as a manager at the same club.
	if not data.has("elo"):
		data["elo"] = START_ELO
		data["best"] = START_ELO
		data["surprise"] = {}
		data["offers"] = []
		data["newOffers"] = 0
		data["news"] = "You're now the manager of %s." % data["club"]
	return true
