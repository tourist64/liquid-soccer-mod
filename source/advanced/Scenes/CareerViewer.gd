extends Control

# Career screen: create your striker, then My Player / Offers / Matches / Squads tabs.
# Everything is built in code on top of the shared UI theme, like the New UCL screen.

const Career = preload("res://Scenes/Career.gd")

const BG = Color(0.03, 0.09, 0.10)
const PANEL = Color(0.06, 0.18, 0.19, 0.95)
const BAR_BACK = Color(1, 1, 1, 0.10)
const BAR = Color(0.20, 0.80, 0.55)
const GOLD = Color(0.96, 0.80, 0.44)
const WHITE = Color(0.95, 0.97, 0.97)
const DIM = Color(0.62, 0.76, 0.76)

var career = null
var page = null
var tab = 0
var busy = false
var nameBox = null
var typedName = "A Striker"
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
	fTitle = _font("res://Res/Republiko-Outline3.otf", 34)
	fHuge = _font("res://Res/OLDBLEND.ttf", 64)
	fBig = _font("res://Res/OLDBLEND.ttf", 24)
	fMed = _font("res://Res/OLDBLEND.ttf", 18)
	fSmall = _font("res://Res/OLDBLEND.ttf", 13)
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
	var offers = career.data["offers"].size()
	var fresh = career.data["newOffers"]
	var labels = ["my player", "offers" + (" (%d)" % offers if offers > 0 else "") + (" NEW" if fresh > 0 else ""), "matches", "squads"]
	for i in range(4):
		var b = _button(page, labels[i], Vector2(22 + i * 200, 60), Vector2(190, 40), "_setTab", [i], fMed)
		if i == tab:
			b.modulate = GOLD
	if tab == 0:
		_playerTab()
	elif tab == 1:
		_offersTab()
	elif tab == 2:
		_matchesTab()
	else:
		_squadTab()
	_button(page, "menu", Vector2(22, 510), Vector2(150, 50), "_menu", [], fBig)

# --- New career --------------------------------------------------------------------------------

func _create():
	_title("CAREER: CLIMB TO THE TOP")
	_label(page, "A tall, athletic, physical striker starts at a small club. Score, win, get noticed,", Vector2(0, 70), Vector2(1031, 26), fMed, WHITE, Label.ALIGN_CENTER)
	_label(page, "earn a move to a giant and become a world class striker.", Vector2(0, 96), Vector2(1031, 26), fMed, WHITE, Label.ALIGN_CENTER)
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
	typedName = n if n != "" else "A Striker"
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

# --- My player ---------------------------------------------------------------------------------

func _playerTab():
	var d = career.data
	_rect(page, Vector2(22, 112), Vector2(480, 386), PANEL)
	_label(page, str(career.overall()), Vector2(40, 118), Vector2(120, 70), fHuge, GOLD)
	_label(page, d["name"], Vector2(170, 126), Vector2(320, 30), fBig, WHITE)
	_label(page, "Striker  -  " + d["club"], Vector2(170, 158), Vector2(320, 24), fMed, DIM)
	if career.isWorldClass():
		_label(page, "WORLD CLASS", Vector2(40, 190), Vector2(300, 22), fMed, GOLD)
	else:
		_label(page, "World class at %d" % Career.WORLD_CLASS, Vector2(40, 190), Vector2(300, 22), fSmall, DIM)
	var y = 220
	for k in Career.STAT_ORDER:
		var v = career.shown(k)
		_label(page, Career.STAT_NAMES[k], Vector2(40, y), Vector2(130, 24), fMed, WHITE)
		_rect(page, Vector2(176, y + 6), Vector2(220, 12), BAR_BACK)
		_rect(page, Vector2(176, y + 6), Vector2(220 * v / 99.0, 12), BAR)
		_label(page, str(v), Vector2(406, y), Vector2(36, 24), fMed, WHITE)
		var gain = d["gains"].get(k, 0.0)
		var up = Career.rateExact(k, d["stats"][k]) - Career.rateExact(k, d["stats"][k] - gain)
		if up >= 0.05:
			_label(page, "+%.1f" % up, Vector2(446, y), Vector2(50, 24), fSmall, BAR)
		y += 33

	_rect(page, Vector2(522, 112), Vector2(487, 190), PANEL)
	var big = d.get("big", false)
	_label(page, "BIG GAME" if big else "NEXT MATCH", Vector2(522, 122), Vector2(487, 28), fBig if big else fMed, GOLD if big else DIM, Label.ALIGN_CENTER)
	_label(page, d["club"] + "  v  " + d["opponent"], Vector2(532, 156), Vector2(467, 32), fBig, WHITE, Label.ALIGN_CENTER)
	if big:
		_label(page, "Draw x1.5, win x2, +x0.5 a goal, +x0.25 an assist (max x4)", Vector2(532, 190), Vector2(467, 20), fSmall, GOLD, Label.ALIGN_CENTER)
	var b = _button(page, "play match", Vector2(550, 212), Vector2(240, 62), "_play", [], fBig)
	b.grab_focus()
	_button(page, "simulate", Vector2(810, 212), Vector2(170, 62), "_simulate", [], fMed)
	_label(page, "Simulating gives 80% of the improvement.", Vector2(532, 287), Vector2(467, 15), fSmall, DIM, Label.ALIGN_CENTER)

	_rect(page, Vector2(522, 316), Vector2(487, 182), PANEL)
	var news = _label(page, d["news"], Vector2(540, 324), Vector2(450, 68), fMed, GOLD)
	news.autowrap = true
	_label(page, "Played %d    Won %d    Drew %d    Lost %d" % [d["matches"], d["wins"], d["draws"], d["losses"]], Vector2(540, 396), Vector2(450, 24), fMed, WHITE)
	_label(page, "Career goals: %d    Assists: %d" % [d["goals"], d.get("assists", 0)], Vector2(540, 426), Vector2(450, 24), fMed, WHITE)
	_label(page, "Clubs: " + PoolStringArray(d["clubs"]).join(" > "), Vector2(540, 456), Vector2(450, 24), fSmall, DIM)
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
	if offers.empty():
		_label(page, "No offers yet.", Vector2(0, 200), Vector2(1031, 34), fBig, WHITE, Label.ALIGN_CENTER)
		_label(page, "Win matches, score and assist: the higher your rating, the bigger the clubs that call.", Vector2(0, 244), Vector2(1031, 26), fMed, DIM, Label.ALIGN_CENTER)
		return
	var y = 120
	for club in offers:
		_rect(page, Vector2(22, y), Vector2(987, 100), PANEL)
		_label(page, club, Vector2(44, y + 16), Vector2(450, 32), fBig, WHITE)
		_label(page, "want you as their striker   -   club rating %d (yours: %d)" % [career.clubRating(club), career.clubRating(career.data["club"])], Vector2(44, y + 56), Vector2(560, 26), fMed, DIM)
		_button(page, "sign", Vector2(650, y + 22), Vector2(160, 56), "_accept", [club], fBig)
		_button(page, "turn down", Vector2(826, y + 22), Vector2(160, 56), "_reject", [club], fMed)
		y += 114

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
		_label(page, "goals %d   assists %d" % [m["goals"], m.get("assists", 0)], Vector2(790, y + 2), Vector2(200, 24), fMed, DIM)

# --- Squads ------------------------------------------------------------------------------------

const COLUMNS = [["OVR", ""], ["PAC", "speed"], ["FIN", "shoot"], ["AGI", "agility"], ["TEC", "curl"], ["IQ", "smart"], ["WRK", "aggression"]]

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
	var td = career.buildTeam() if club == mine else load(career.clubPath(club))
	var me = career.strikerSlot(td) if club == mine else -1
	var y = 180
	for i in range(12):
		var pp = td.get("player" + str(i))
		if typeof(pp) != TYPE_DICTIONARY:
			continue
		var role = career.roleOf(td, i, pp)
		var col = GOLD if i == me else WHITE
		_rect(page, Vector2(22, y), Vector2(987, 24), PANEL)
		_label(page, pp["name"] + ("  (you)" if i == me else ""), Vector2(36, y + 1), Vector2(250, 24), fMed, col)
		_label(page, role + (" sub" if i > 7 else ""), Vector2(300, y + 1), Vector2(90, 24), fMed, DIM)
		for c in range(COLUMNS.size()):
			var key = COLUMNS[c][1]
			var v = 0
			if key == "":
				v = career.overall() if i == me else career.ratingOf(pp, role)
			else:
				v = Career.rate(key, pp.get(key, 5.0))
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
	if busy:
		return
	busy = true
	Global.tType = 7
	Global.isPenalties = false
	Global.isT1Womens = false
	Global.isT2Womens = false
	Global.final = false
	Global.doShootout = false
	# Normally you run the whole side. Locked to your striker, it's AI-run and Game hands you him.
	Global.p1human = not Career.PLAYER_LOCK
	Global.p2human = false
	Global.setEightMode(true)
	Global.team1 = career.clubPath(career.data["club"])
	Global.team2 = career.clubPath(career.data["opponent"])
	Global._loadTeams(false, false)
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
	_label(page, t, Vector2(18, 6), Vector2(990, 46), fTitle, GOLD)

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
	b.add_font_override("font", font)
	var _c = b.connect("pressed", self, method, args)
	parent.add_child(b)
	return b
