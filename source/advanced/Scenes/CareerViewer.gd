extends Control

const FCUI = preload("res://Scenes/FCUI.gd")

# Manager career screen: set up, then My Career / Offers / Matches / Squads / Champions League tabs.
# Everything is built in code on top of the shared UI theme, like the New UCL screen.

const Career = preload("res://Scenes/Career.gd")

# The one green button on each page.
const PRIMARY = ["play match", "continue saved career", "sign", "see offers"]

const BG = FCUI.BG
const PANEL = FCUI.PANEL
const BAR_BACK = Color(1, 1, 1, 0.10)
const BAR = FCUI.ACC
const RED = Color(0.95, 0.45, 0.40)
const GOLD = FCUI.ACC
const WHITE = FCUI.TXT
const DIM = FCUI.DIM

var career = null
var page = null
var tab = 0
var busy = false
var nameBox = null
var typedName = "The Boss"
var confirmNew = false
var squadClub = ""
var fTitle
var fHuge
var fBig
var fMed
var fSmall
var trans

func _ready():
	Global.tType = 7
	Global.isPenalties = false
	fTitle = _font("res://Res/FCHeavy.ttf", 34)
	fHuge = _font("res://Res/FCBold.ttf", 64)
	fBig = _font("res://Res/FCBold.ttf", 24)
	fMed = _font("res://Res/FCBold.ttf", 18)
	fSmall = _font("res://Res/FCBold.ttf", 13)
	_rect(self, Vector2.ZERO, Vector2(1031, 580), BG)
	if Global.tournament != null and Global.tournament.has_method("buildTeam"):
		career = Global.tournament
	_show()
	trans = load("res://Scenes/Transition.tscn").instance()
	add_child(trans)
	trans._wipeOn()

func _show():
	if page:
		page.queue_free()
	page = Control.new()
	page.rect_size = Vector2(1031, 580)
	add_child(page)
	if trans:
		move_child(trans, get_child_count() - 1)
	if career == null:
		_create()
		return
	_title("CLIMB TO THE TOP")
	if tab == 1:
		career.seenOffers()
	var offers = career.data["offers"].size() + (0 if career.data.get("surprise", {}).empty() else 1)
	var fresh = career.data["newOffers"]
	var labels = ["my career", "offers" + (" (%d)" % offers if offers > 0 else "") + (" NEW" if fresh > 0 else ""), "matches", "squads", "champions league"]
	for i in range(5):
		var b = _button(page, labels[i], Vector2(22 + i * 200, 60), Vector2(190, 40), "_setTab", [i], fMed if i < 4 else fSmall)
		FCUI.button(b, "tab", 17, i == tab)
	if tab == 0:
		_careerTab()
	elif tab == 1:
		_offersTab()
	elif tab == 2:
		_matchesTab()
	elif tab == 3:
		_squadTab()
	else:
		_uclTab()
	_button(page, "menu", Vector2(22, 510), Vector2(150, 50), "_menu", [], fBig)

# --- New career --------------------------------------------------------------------------------

func _create():
	_title("MANAGER CAREER")
	_label(page, "Take over a small club and manage the whole team. Win to raise your rating:", Vector2(0, 70), Vector2(1031, 26), fMed, WHITE, Label.ALIGN_CENTER)
	_label(page, "beating giants is worth a fortune. Earn the big jobs and become world class.", Vector2(0, 96), Vector2(1031, 26), fMed, WHITE, Label.ALIGN_CENTER)
	_label(page, "Your name", Vector2(0, 146), Vector2(1031, 24), fMed, DIM, Label.ALIGN_CENTER)
	nameBox = LineEdit.new()
	nameBox.rect_position = Vector2(365, 172)
	nameBox.rect_size = Vector2(300, 40)
	nameBox.max_length = 16
	nameBox.text = typedName
	nameBox.align = LineEdit.ALIGN_CENTER
	nameBox.add_font_override("font", fBig)
	page.add_child(nameBox)
	_label(page, "Pick your first club to start", Vector2(0, 240), Vector2(1031, 30), fBig, GOLD, Label.ALIGN_CENTER)
	for i in range(Career.START_CLUBS.size()):
		var b = _button(page, Career.START_CLUBS[i], Vector2(58 + i * 232, 286), Vector2(220, 70), "_start", [Career.START_CLUBS[i]], fMed)
		if i == 0:
			b.grab_focus()
	if Career.hasSave():
		_label(page, "Starting again replaces your saved career.", Vector2(0, 372), Vector2(1031, 22), fSmall, DIM, Label.ALIGN_CENTER)
		_button(page, "continue saved career", Vector2(355, 408), Vector2(320, 56), "_continue", [], fBig)
	_button(page, "back", Vector2(22, 510), Vector2(150, 50), "_menu", [], fBig)

func _start(club):
	var n = nameBox.text.strip_edges()
	typedName = n if n != "" else "The Boss"
	career = Career.new()
	career.create(typedName, club)
	Global.tournament = career
	tab = 0
	_show()

func _continue():
	var c = Career.new()
	if c.loadState():
		career = c
		Global.tournament = career
		tab = 0
		_show()
	else:
		c.free()

# --- My career ---------------------------------------------------------------------------------

func _signed(v):
	return ("+" if v >= 0 else "") + str(v)

func _careerTab():
	var d = career.data
	_rect(page, Vector2(22, 112), Vector2(480, 386), PANEL)
	_label(page, str(d["elo"]), Vector2(40, 124), Vector2(200, 70), fHuge, GOLD)
	_label(page, d["name"], Vector2(240, 132), Vector2(250, 30), fBig, WHITE)
	_label(page, "Out of work" if d.get("sacked", false) else "Manager  -  " + d["club"], Vector2(240, 164), Vector2(250, 24), fMed, DIM)
	_label(page, "MANAGER RATING", Vector2(40, 192), Vector2(200, 20), fSmall, DIM)
	_label(page, career.title(), Vector2(40, 228), Vector2(440, 30), fBig, GOLD)
	var up = career.nextTitle()
	if up.empty():
		_label(page, "You've reached the very top.", Vector2(40, 264), Vector2(440, 22), fMed, WHITE)
	else:
		var from = 0
		for step in Career.TITLES:
			if step[0] < up[0]:
				from = step[0]
		from = int(max(from, Career.START_ELO - 100))
		var done = clamp(float(d["elo"] - from) / (up[0] - from), 0.0, 1.0)
		_rect(page, Vector2(40, 268), Vector2(420, 14), BAR_BACK)
		_rect(page, Vector2(40, 268), Vector2(420 * done, 14), BAR)
		_label(page, "%d more for %s" % [up[0] - d["elo"], up[1]], Vector2(40, 288), Vector2(440, 22), fMed, DIM)
	_label(page, "Played %d    Won %d    Drew %d    Lost %d" % [d["matches"], d["wins"], d["draws"], d["losses"]], Vector2(40, 346), Vector2(440, 24), fMed, WHITE)
	var diff = d["goalsFor"] - d["goalsAgainst"]
	_label(page, "Goals scored %d    Conceded %d    Difference %s" % [d["goalsFor"], d["goalsAgainst"], _signed(diff)], Vector2(40, 380), Vector2(450, 24), fMed, WHITE)
	_label(page, "Best rating: %d" % d.get("best", d["elo"]), Vector2(40, 414), Vector2(440, 24), fMed, WHITE)
	_label(page, "Clubs: " + PoolStringArray(d["clubs"]).join(" > "), Vector2(40, 448), Vector2(450, 24), fSmall, DIM)

	_rect(page, Vector2(522, 112), Vector2(487, 220), PANEL)
	if d.get("sacked", false):
		_label(page, "YOU'VE BEEN SACKED", Vector2(522, 136), Vector2(487, 30), fBig, RED, Label.ALIGN_CENTER)
		_label(page, "Take a new job to carry on.", Vector2(532, 182), Vector2(467, 24), fMed, WHITE, Label.ALIGN_CENTER)
		_button(page, "see offers", Vector2(645, 240), Vector2(240, 62), "_setTab", [1], fBig).grab_focus()
		_newsPanel()
		return
	var big = d.get("big", false)
	_label(page, d["stage"] + "  -  " + ("home" if d["home"] else "away"), Vector2(522, 118), Vector2(487, 18), fSmall, DIM, Label.ALIGN_CENTER)
	_label(page, "BIG GAME" if big else "NEXT MATCH", Vector2(522, 134), Vector2(487, 28), fBig if big else fMed, GOLD if big else DIM, Label.ALIGN_CENTER)
	_label(page, d["club"] + "  v  " + d["opponent"], Vector2(532, 164), Vector2(467, 32), fBig, WHITE, Label.ALIGN_CENTER)
	_label(page, "Win %s      Draw %s      Lose %s" % [_signed(career.eloChange(1, 0)), _signed(career.eloChange(0, 0)), _signed(career.eloChange(0, 1))], Vector2(532, 198), Vector2(467, 24), fMed, GOLD if big else WHITE, Label.ALIGN_CENTER)
	if big:
		_label(page, "Every goal you score is worth +%d, even if you lose" % Career.BIG_GOAL_ELO, Vector2(532, 222), Vector2(467, 16), fSmall, DIM, Label.ALIGN_CENTER)
	var b = _button(page, "play match", Vector2(550, 240), Vector2(240, 62), "_play", [], fBig)
	b.grab_focus()
	_button(page, "simulate", Vector2(810, 240), Vector2(170, 62), "_simulate", [], fMed)
	_newsPanel()

func _newsPanel():
	_rect(page, Vector2(522, 346), Vector2(487, 152), PANEL)
	var news = _label(page, career.data["news"], Vector2(540, 360), Vector2(450, 124), fMed, GOLD)
	news.autowrap = true
	news.rect_size = Vector2(450, 124)
	_button(page, "sure? erase" if confirmNew else "new career", Vector2(809, 510), Vector2(200, 50), "_newCareer", [], fMed)

func _newCareer():
	if not confirmNew:
		confirmNew = true
		_show()
		return
	confirmNew = false
	career = null
	Global.tournament = null
	_show()

# --- Offers ------------------------------------------------------------------------------------

func _offersTab():
	var offers = career.data["offers"]
	var surprise = career.data.get("surprise", {})
	if offers.empty() and surprise.empty():
		_label(page, "No offers yet.", Vector2(0, 200), Vector2(1031, 34), fBig, WHITE, Label.ALIGN_CENTER)
		_label(page, "Raise your rating and bigger clubs will want you. Surprise jobs can turn up any time.", Vector2(0, 244), Vector2(1031, 26), fMed, DIM, Label.ALIGN_CENTER)
		return
	var y = 116
	if not surprise.empty():
		_offerRow(y, surprise["club"], "SURPRISE JOB:  " + surprise["club"], surprise["why"] + " Gone after your next match.", GOLD)
		y += 96
	for club in offers:
		var line = "want you as their manager   -   club rating %d (yours: %d)" % [career.clubRating(club), career.clubRating(career.data["club"])]
		if career.data.get("sacked", false):
			line = "will give you another chance   -   club rating %d" % career.clubRating(club)
		_offerRow(y, club, club, line, WHITE)
		y += 96

func _offerRow(y, club, heading, line, col):
	_rect(page, Vector2(22, y), Vector2(987, 88), PANEL)
	_label(page, heading, Vector2(44, y + 12), Vector2(580, 32), fBig, col)
	_label(page, line, Vector2(44, y + 52), Vector2(590, 26), fSmall, DIM)
	_button(page, "sign", Vector2(650, y + 16), Vector2(160, 56), "_accept", [club], fBig)
	if not career.data.get("sacked", false):
		_button(page, "turn down", Vector2(826, y + 16), Vector2(160, 56), "_reject", [club], fMed)

func _accept(club):
	career.accept(club)
	tab = 0
	_show()

func _reject(club):
	career.reject(club)
	_show()

# --- Matches -----------------------------------------------------------------------------------

func _matchesTab():
	var h = career.data["history"]
	if h.empty():
		_label(page, "No matches played yet.", Vector2(0, 220), Vector2(1031, 34), fBig, WHITE, Label.ALIGN_CENTER)
		return
	for i in range(int(min(h.size(), 12))):
		var m = h[i]
		var y = 116 + i * 31
		_rect(page, Vector2(22, y), Vector2(987, 27), PANEL)
		var res = "W" if m["us"] > m["them"] else ("D" if m["us"] == m["them"] else "L")
		_label(page, res, Vector2(36, y + 2), Vector2(30, 24), fMed, GOLD)
		_label(page, "%s  %d - %d  %s" % [m["club"], m["us"], m["them"], m["vs"]], Vector2(80, y + 2), Vector2(470, 24), fMed, WHITE)
		var tags = ("BIG GAME  " if m.get("big", false) else "") + ("simulated" if m.get("sim", false) else "")
		_label(page, tags, Vector2(560, y + 2), Vector2(220, 24), fMed, GOLD if m.get("big", false) else DIM)
		if m.has("change"):
			_label(page, "rating " + _signed(m["change"]), Vector2(790, y + 2), Vector2(200, 24), fMed, BAR if m["change"] >= 0 else RED)

# --- Champions League ----------------------------------------------------------------------------

func _uclTab():
	var u = career.ucl
	var d = career.data
	_label(page, "Season %d  -  %s" % [d["season"], d["stage"]], Vector2(22, 112), Vector2(700, 26), fBig, GOLD)
	var y = 150
	if not u.knockoutStage:
		var order = u.standings()
		var pos = order.find(u.tTeam)
		var first = int(clamp(pos - 5, 0, order.size() - 11))
		_label(page, "#", Vector2(30, y), Vector2(40, 18), fSmall, DIM)
		for k in range(8):
			var heads = ["", "", "P", "W", "D", "L", "GD", "PTS"]
			if heads[k] != "":
				_label(page, heads[k], Vector2(520 + (k - 2) * 62, y), Vector2(56, 18), fSmall, DIM, Label.ALIGN_CENTER)
		y += 22
		for i in range(first, first + 11):
			var c = order[i]
			var row = u.table[c]
			var mine = c == u.tTeam
			_rect(page, Vector2(22, y), Vector2(987, 26), PANEL)
			var col = GOLD if mine else WHITE
			_label(page, str(i + 1), Vector2(30, y + 2), Vector2(40, 22), fMed, col)
			_label(page, u.names[c], Vector2(80, y + 2), Vector2(400, 22), fMed, col)
			var vals = [row["p"], row["w"], row["d"], row["l"], row["gf"] - row["ga"], row["pts"]]
			for k in range(6):
				_label(page, str(vals[k]), Vector2(520 + k * 62, y + 2), Vector2(56, 22), fMed, col, Label.ALIGN_CENTER)
			y += 28
		_label(page, "Top 8: straight to the last 16.   9th - 24th: knockout play-off.   25th and below: out.", Vector2(22, y + 6), Vector2(987, 20), fSmall, DIM)
	else:
		if u.koResults.empty():
			_label(page, "You finished %s in the league phase. This round:" % career._ordinal(u.position(u.tTeam)), Vector2(22, y), Vector2(900, 26), fMed, WHITE)
			y += 28
			for t in u.ties:
				var mine = t[0] == u.tTeam or t[1] == u.tTeam
				_rect(page, Vector2(22, y), Vector2(987, 26), PANEL)
				_label(page, u.names[t[0]] + "  v  " + u.names[t[1]], Vector2(40, y + 2), Vector2(900, 22), fMed, GOLD if mine else WHITE)
				y += 28
		else:
			var last = u.koResults[u.koResults.size() - 1]
			_label(page, "Last round", Vector2(22, y), Vector2(400, 22), fMed, DIM)
			y += 28
			for t in last:
				var mine = t["a"] == u.tTeam or t["b"] == u.tTeam
				_rect(page, Vector2(22, y), Vector2(987, 26), PANEL)
				var line = "%s  %d - %d  %s%s" % [u.names[t["a"]], t["s"][0], t["s"][1], u.names[t["b"]], "  (pens)" if t["pens"] else ""]
				_label(page, line, Vector2(40, y + 2), Vector2(900, 22), fMed, GOLD if mine else WHITE)
				y += 28
	if not d["seasons"].empty():
		var s = d["seasons"][0]
		_label(page, "Last season (%s): %s" % [s["club"], s["text"]], Vector2(190, 524), Vector2(820, 22), fSmall, DIM)

# --- Squads ------------------------------------------------------------------------------------

const COLUMNS = [["OVR", ""], ["PAC", "speed"], ["SHO", "shoot"], ["PAS", "curl"], ["DRI", "agility"], ["REA", "smart"], ["AGG", "aggression"]]

# Every player of one club, rated out of 99.
func _squadTab():
	var mine = career.data["club"]
	var club = squadClub if squadClub != "" else mine
	_button(page, "<", Vector2(22, 112), Vector2(60, 36), "_stepSquad", [-1], fBig)
	_label(page, club, Vector2(90, 120), Vector2(300, 30), fBig, GOLD, Label.ALIGN_CENTER)
	_button(page, ">", Vector2(398, 112), Vector2(60, 36), "_stepSquad", [1], fBig)
	_button(page, "my club", Vector2(640, 112), Vector2(160, 36), "_pickSquad", [mine], fMed)
	_button(page, "next opponent", Vector2(816, 112), Vector2(193, 36), "_pickSquad", [career.data["opponent"]], fMed)
	for c in range(COLUMNS.size()):
		_label(page, COLUMNS[c][0], Vector2(400 + c * 84, 161), Vector2(60, 17), fSmall, DIM, Label.ALIGN_CENTER)
	var td = load(career.clubPath(club))
	var raw = Career.isRaw(td)
	if club == mine and not raw:
		td = career.buildTeam()
	var y = 180
	for i in range(12):
		var pp = td.get("player" + str(i))
		if typeof(pp) != TYPE_DICTIONARY:
			continue
		var role = career.roleOf(td, i, pp)
		var col = WHITE
		_rect(page, Vector2(22, y), Vector2(987, 24), PANEL)
		_label(page, pp["name"], Vector2(36, y + 1), Vector2(250, 24), fMed, col)
		_label(page, role + (" sub" if i > 7 else ""), Vector2(300, y + 1), Vector2(90, 24), fMed, DIM)
		for c in range(COLUMNS.size()):
			var key = COLUMNS[c][1]
			var v = 0
			if key == "":
				v = career.ratingOf(pp, role, raw)
			else:
				v = Career.rate(key, pp.get(key, 50.0 if raw else 5.0), raw)
			_label(page, str(v), Vector2(400 + c * 84, y + 1), Vector2(60, 24), fMed, GOLD if key == "" else col, Label.ALIGN_CENTER)
		y += 26

func _stepSquad(by):
	var clubs = Career.UCL.RATINGS.keys()
	clubs.sort_custom(career, "_byRating")
	var now = squadClub if squadClub != "" else career.data["club"]
	squadClub = clubs[posmod(clubs.find(now) + by, clubs.size())]
	_show()

func _pickSquad(club):
	squadClub = club
	_show()

# --- Buttons ---------------------------------------------------------------------------------

func _simulate():
	if busy:
		return
	career.simulate()
	_show()

func _setTab(i):
	tab = i
	confirmNew = false
	squadClub = ""
	_show()

func _play():
	if busy or career.data.get("sacked", false):
		return
	busy = true
	Global.tType = 7
	Global.isPenalties = false
	Global.isT1Womens = false
	Global.isT2Womens = false
	Global.final = career.isFinal()
	Global.doShootout = career.inKnockouts()
	Global.p1human = true
	Global.p2human = false
	Global.setEightMode(true)
	Global.team1 = career.clubPath(career.data["club"])
	Global.team2 = career.clubPath(career.data["opponent"])
	Global._loadTeams(false, false)
	# Knockouts: strong clubs (and anyone in the final) get the sharpest AI, on this match's copy only.
	if career.inKnockouts() and (career.clubRating(career.data["opponent"]) >= Career.UCL.SHARP_AI_RATING or career.isFinal()):
		Global.t2 = Global.t2.duplicate()
		Global.t2.level = 0.0
	Global.t1 = career.buildTeam()
	career.startMatch()
	Global.toLoad = 1
	Global.stadium = 3 - int(Global.t1.level)
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/Game.tscn")

func _menu():
	if busy:
		return
	busy = true
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/Menu.tscn")

# --- Helpers -----------------------------------------------------------------------------------

func _title(t):
	var _c = FCUI.chrome(page, t, "", 50, false)

func _font(p, size):
	var f = DynamicFont.new()
	f.font_data = load(p)
	f.size = size
	f.use_filter = true
	return f

func _rect(parent, at, size, col):
	var r = ColorRect.new()
	r.rect_position = at
	r.rect_size = size
	r.color = col
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(r)
	return r

func _label(parent, t, at, size, font, col, align = Label.ALIGN_LEFT):
	var l = Label.new()
	l.text = t
	l.rect_position = at
	l.rect_size = size
	l.clip_text = true
	l.align = align
	l.add_font_override("font", font)
	l.add_color_override("font_color", col)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l

func _button(parent, t, at, size, method, args, font):
	var b = Button.new()
	b.text = t
	b.rect_position = at
	b.rect_min_size = size
	b.rect_size = size
	b.clip_text = true
	FCUI.button(b, "primary" if t in PRIMARY else "ghost", font.size)
	var _c = b.connect("pressed", self, method, args)
	parent.add_child(b)
	return b
