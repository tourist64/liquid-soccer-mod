extends Control


var trans = null

var done = false


func _ready():
	
	Global.setElevenMode(false)
	Global.isPenalties = false
	trans = $TextureRect / Transition
	
	
	$TextureRect / TextureButton.grab_focus()
	
	Global._loadConfig()
	setButtons()
	
	if not (Global.firsttime):
		trans.color = Color(0.035, 0.05, 0.11, 1.0)
		
	else:
	
		trans.color = Color(0.035, 0.05, 0.11, 1.0)
		Global.firsttime = false
		Global._setupPoki()
	
	if Global.firstrun:
		Global.firstrun = 0
		Global.config.set_value("game", "firstrun", 0)
		Global._saveConfig()
	
	yield(get_tree().create_timer(0.5), "timeout")
	trans._wipeOn()
	yield(trans.tween, "tween_completed")
	
	trans._hideLoading()
	
	Global.joypads = Input.get_connected_joypads()
	
	if Global.tournament:
		Global.tournament.queue_free()
		Global.tournament = null
	Global.doShootout = false
	
	
	setStats()
	
	
	
	Global._musicOn()
	Engine.set_time_scale(1.0)


func setButtons():
	
	$TextureRect / TextureButton.text = Global.ll.menus[0]
	# The old Penalties button now opens 9v9.
	$TextureRect / P1P2Button.text = "9v9"
	$TextureRect / CupButton.text = Global.ll.menus[2]
	# The old Womens World Cup button opens the new Champions League.
	$TextureRect / WCButton.text = "New UCL"
	$TextureRect / MultiplayerButton.text = "8v8"
	
	$TextureRect / HelpButton.text = "?"
	$TextureRect / PracticeButton.text = Global.ll.menus[6]
	_addCareerButton()
	_addOnlineButton()
	_fcLayout()
	Global.multiplayer_mode = false
	
	
# The career button sits bottom left, built here so the menu scene is unchanged.
func _addCareerButton():
	if $TextureRect.has_node("CareerButton"):
		return
	var like = $TextureRect / MultiplayerButton
	var b = like.duplicate(0)
	b.name = "CareerButton"
	b.text = "Career"
	b.anchor_left = 0.04
	b.anchor_right = 0.27
	b.anchor_top = 0.855
	b.anchor_bottom = 0.975
	for m in ["margin_left", "margin_right", "margin_top", "margin_bottom"]:
		b.set(m, 0.0)
	b.focus_neighbour_right = NodePath("../TextureButton")
	$TextureRect.add_child(b)
	$TextureRect.move_child(b, $TextureRect / Transition.get_index())
	var _c = b.connect("pressed", self, "_on_CareerButton_pressed")

# Online 8v8 (the original room based multiplayer), bottom right.
func _addOnlineButton():
	if $TextureRect.has_node("OnlineButton"):
		return
	var like = $TextureRect / MultiplayerButton
	var b = like.duplicate(0)
	b.name = "OnlineButton"
	b.text = "Online 8v8"
	b.anchor_left = 0.76
	b.anchor_right = 0.96
	b.anchor_top = 0.895
	b.anchor_bottom = 0.985
	for m in ["margin_left", "margin_right", "margin_top", "margin_bottom"]:
		b.set(m, 0.0)
	$TextureRect.add_child(b)
	$TextureRect.move_child(b, $TextureRect / Transition.get_index())
	var _c = b.connect("pressed", self, "_on_OnlineButton_pressed")

func _on_OnlineButton_pressed():
	Global.setEightMode(true)
	Global.isPenalties = false
	Global.tournament = null
	Global.doShootout = false
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/Multiplayer.tscn")

func _on_CareerButton_pressed():
	Global.isPenalties = false
	Global.tournament = null
	Global.doShootout = false
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/CareerViewer.tscn")

func setStats():
	$TextureRect / Stats.text = "YOUR RECORD    "
	$TextureRect / Stats.text += " PLAYED " + str(Global.stats.stats_dict.games_played)
	$TextureRect / Stats.text += "    WON " + str(Global.stats.stats_dict.wins)
	$TextureRect / Stats.text += "    GOALS FOR " + str(Global.stats.stats_dict.goals_for)
	$TextureRect / Stats.text += "    GOALS AGAINST " + str(Global.stats.stats_dict.goals_against)
	
func _on_TextureButton_pressed():
	Global.toLoad = 2
	Global.p1human = true
	Global.p2human = false
	Global.isPenalties = false
	
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/Loading.tscn")
	trans.visible = false

func _on_SettingsButton_pressed():
	
	Global.toLoad = 1
	
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/Settings.tscn")
	

func _on_ExitButton_pressed():
	
	
	
	
	Global.stats._saveStats()
	trans._wipeOff()
	_on_ButtonExit_pressed()
	
	
	


func _on_ButtonWish_pressed():
	var _succss = OS.shell_open("https://store.steampowered.com/app/1705130/Super_Liquid_Soccer/")



func _on_ButtonWish2_pressed():
	var _succss = OS.shell_open("https://discord.gg/yKHyTeyfG7")


func _on_ButtonExit_pressed():
	get_tree().notification(MainLoop.NOTIFICATION_WM_QUIT_REQUEST)



func _on_ButtonDiscord_pressed():
	var _succss = OS.shell_open("https://discord.gg/yKHyTeyfG7")



func _on_ButtonSteam_pressed():
	var _succss = OS.shell_open("https://store.steampowered.com/app/1705130/Super_Liquid_Soccer/")



func _on_ButtonItch_pressed():
	var _succss = OS.shell_open("https://punyrobot.itch.io/superliquidsoccer")


func _on_P1P2Button_pressed():
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	# 9v9: the same flow as 8v8 with one more player a side and the squads in Teams/7.
	Global.setNineMode(true)
	Global.p1human = true
	Global.p2human = false
	Global.isPenalties = false
	Global.tournament = null
	Global.doShootout = false
	var _foo = get_tree().change_scene("res://Scenes/TeamSelect.tscn")



func _on_CupButton_pressed():
	Global.tType = 0
	Global.isPenalties = false
	
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/CupSelect.tscn")


func _on_LeagueButton_pressed():
	Global.tType = 5
	Global.isPenalties = false
	
	trans._wipeOff()
	Global.isPenalties = false
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/GlobalCupSelect.tscn")
	

func _on_Button_pressed():
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/HelpPage.tscn")



func _on_EditButton_pressed():
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/TeamEditor.tscn")



func _on_WCButton_pressed():
	Global.tType = 6
	Global.isPenalties = false
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/UCLViewer.tscn")


func _on_MultiplayerButton_pressed():
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	# The Multiplayer button now opens the 8v8 mode.
	Global.setEightMode(true)
	# You are always the left-hand team here; a New UCL away game leaves you on the right.
	Global.p1human = true
	Global.p2human = false
	Global.isPenalties = false
	Global.tournament = null
	Global.doShootout = false
	var _foo = get_tree().change_scene("res://Scenes/TeamSelect.tscn")


func _on_PracticeButton_pressed():
	trans._wipeOff()
	Global.isPenalties = false
	Global._musicOff()
	yield(trans.tween, "tween_completed")
	
	var _foo = get_tree().change_scene("res://Scenes/training.tscn")


# ---------------------------------------------------------------------------
# FC-style home screen: dark gradient, slim title bar, a big Kick Off tile with the trophy
# behind it and a two-column grid of mode tiles.
const FC_ACC = Color(0.31, 0.96, 0.66, 1)
const FC_TXT = Color(0.96, 0.97, 1, 1)
const FC_DARK = Color(0.04, 0.06, 0.13, 1)

static func fcFont(size, heavy = true):
	var f = DynamicFont.new()
	f.font_data = load("res://Res/FCHeavy.ttf" if heavy else "res://Res/FCBold.ttf")
	f.size = size
	f.use_filter = true
	return f

static func fcBox(bg, accent_bottom = 0, acc = FC_ACC, radius = 3):
	var sb = StyleBoxFlat.new()
	sb.bg_color = bg
	sb.border_width_bottom = accent_bottom
	sb.border_color = acc
	sb.corner_radius_top_left = radius
	sb.corner_radius_top_right = radius
	sb.corner_radius_bottom_left = radius
	sb.corner_radius_bottom_right = radius
	sb.content_margin_left = 18
	sb.content_margin_right = 18
	return sb

func _fcLabel(parent, text, pos, size, font, col, align = Label.ALIGN_LEFT):
	var l = Label.new()
	l.text = text
	l.rect_position = pos
	l.rect_size = size
	l.add_font_override("font", font)
	l.add_color_override("font_color", col)
	l.align = align
	l.valign = Label.VALIGN_CENTER
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l

func _fcPlace(b, x, y, w, h):
	b.anchor_left = 0; b.anchor_right = 0; b.anchor_top = 0; b.anchor_bottom = 0
	b.rect_position = Vector2(x, y)
	b.rect_size = Vector2(w, h)
	for n in ["focus_neighbour_left", "focus_neighbour_right", "focus_neighbour_top", "focus_neighbour_bottom"]:
		b.set(n, NodePath(""))

func _fcTile(b, x, y, w, h, kicker):
	_fcPlace(b, x, y, w, h)
	b.text = b.text.to_upper()
	b.align = Button.ALIGN_LEFT
	b.add_font_override("font", fcFont(26))
	b.add_color_override("font_color", FC_TXT)
	b.add_stylebox_override("normal", fcBox(Color(0.09, 0.13, 0.26, 0.94), 3, Color(1, 1, 1, 0.10)))
	b.add_stylebox_override("pressed", fcBox(FC_ACC))
	b.add_stylebox_override("hover", fcBox(Color(0.97, 0.98, 1, 1), 3, FC_ACC))
	b.add_stylebox_override("focus", fcFocus())
	b.self_modulate = Color(1, 1, 1, 1)
	if kicker != "":
		_fcLabel(b, kicker, Vector2(18, 4), Vector2(w - 30, 18), fcFont(13, false), Color(FC_ACC.r, FC_ACC.g, FC_ACC.b, 0.9))

static func fcFocus():
	var sb = StyleBoxFlat.new()
	sb.draw_center = false
	sb.border_width_left = 3
	sb.border_width_right = 3
	sb.border_width_top = 3
	sb.border_width_bottom = 3
	sb.border_color = FC_ACC
	sb.corner_radius_top_left = 3
	sb.corner_radius_top_right = 3
	sb.corner_radius_bottom_left = 3
	sb.corner_radius_bottom_right = 3
	sb.expand_margin_left = 2
	sb.expand_margin_right = 2
	sb.expand_margin_top = 2
	sb.expand_margin_bottom = 2
	return sb

func _fcLayout():
	var root = $TextureRect
	if root.has_node("FCTop"):
		return
	root.color = Color(0.035, 0.05, 0.11, 1)
	# soft diagonal light bands
	var bands = [[root.get_node("ColorRect"), Vector2(620, -160), 150, Color(0.31, 0.96, 0.66, 0.06)],
		[root.get_node("ColorRect2"), Vector2(760, -160), 46, Color(0.31, 0.96, 0.66, 0.10)],
		[root.get_node("ColorRect3"), Vector2(-120, 120), 260, Color(0.25, 0.45, 1.0, 0.07)]]
	for bd in bands:
		var r = bd[0]
		r.self_modulate = Color(1, 1, 1, 1)
		r.color = bd[3]
		r.rect_position = bd[1]
		r.rect_size = Vector2(bd[2], 1100)
		r.rect_rotation = 28
		r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	# top bar
	var top = ColorRect.new()
	top.name = "FCTop"
	top.color = Color(0.02, 0.03, 0.07, 0.85)
	top.rect_position = Vector2(0, 0)
	top.rect_size = Vector2(1031, 64)
	top.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(top)
	root.move_child(top, root.get_node("ViewportContainer").get_index() + 1)
	var acc = ColorRect.new()
	acc.color = FC_ACC
	acc.rect_position = Vector2(0, 63)
	acc.rect_size = Vector2(1031, 2)
	acc.mouse_filter = Control.MOUSE_FILTER_IGNORE
	top.add_child(acc)
	var t = _fcLabel(top, "SUPER MOD SOCCER", Vector2(28, 6), Vector2(330, 52), fcFont(40), FC_TXT)
	var t2 = _fcLabel(top, "26", Vector2(296, 6), Vector2(80, 52), fcFont(40), FC_ACC)
	t2.rect_position.x = 28 + t.get_font("font").get_string_size(t.text).x + 10
	_fcLabel(top, "GLOBAL CUP EDITION", Vector2(t2.rect_position.x + 58, 12), Vector2(220, 44), fcFont(16, false), Color(0.7, 0.75, 0.86, 1))
	for n in ["Label5", "Label2", "Label3", "Label4", "Label"]:
		root.get_node(n).visible = false
	# trophy art sits in the hero tile
	var vc = root.get_node("ViewportContainer")
	vc.rect_scale = Vector2(0.6, 0.6)
	vc.rect_position = Vector2(76, 108)
	_fcLabel(root, "PLAY", Vector2(30, 76), Vector2(200, 30), fcFont(20), Color(0.7, 0.75, 0.86, 1))
	# hero kick-off tile
	var k = root.get_node("TextureButton")
	_fcPlace(k, 30, 108, 400, 400)
	k.text = ""
	k.add_stylebox_override("normal", fcBox(Color(0.10, 0.16, 0.32, 0.38)))
	k.add_stylebox_override("hover", fcBox(Color(0.14, 0.22, 0.42, 0.30)))
	k.add_stylebox_override("pressed", fcBox(Color(0.31, 0.96, 0.66, 0.25)))
	k.add_stylebox_override("focus", fcFocus())
	var strip = ColorRect.new()
	strip.color = FC_ACC
	strip.rect_position = Vector2(0, 400 - 74)
	strip.rect_size = Vector2(400, 74)
	strip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	k.add_child(strip)
	_fcLabel(strip, "QUICK MATCH", Vector2(20, 4), Vector2(300, 20), fcFont(14, false), Color(0.04, 0.06, 0.13, 0.75))
	_fcLabel(strip, "KICK OFF", Vector2(20, 18), Vector2(300, 50), fcFont(40), FC_DARK)
	_fcLabel(strip, ">", Vector2(330, 10), Vector2(50, 50), fcFont(40), FC_DARK, Label.ALIGN_RIGHT)
	# mode tiles
	var cx = [452, 734]
	var cw = 266
	var rows = [108, 211, 314, 417]
	var rh = 91
	_fcLabel(root, "MODES", Vector2(452, 76), Vector2(200, 30), fcFont(20), Color(0.7, 0.75, 0.86, 1))
	_fcTile(root.get_node("LeagueButton"), cx[0], rows[0], cw, rh, "TOURNAMENT")
	_fcTile(root.get_node("CupButton"), cx[1], rows[0], cw, rh, "TOURNAMENT")
	_fcTile(root.get_node("WCButton"), cx[0], rows[1], cw, rh, "TOURNAMENT")
	_fcTile(root.get_node("CareerButton"), cx[1], rows[1], cw, rh, "CAREER MODE")
	_fcTile(root.get_node("MultiplayerButton"), cx[0], rows[2], cw, rh, "SMALL-SIDED")
	_fcTile(root.get_node("P1P2Button"), cx[1], rows[2], cw, rh, "SMALL-SIDED")
	_fcTile(root.get_node("OnlineButton"), cx[0], rows[3], cw * 2 + 16, rh, "ONLINE  /  PLAY WITH FRIENDS")
	# top bar buttons
	var h = root.get_node("HelpButton")
	_fcPlace(h, 806, 14, 120, 36)
	h.text = "CONTROLS"
	h.self_modulate = Color(1, 1, 1, 1)
	h.add_font_override("font", fcFont(20))
	h.add_stylebox_override("normal", fcBox(Color(1, 1, 1, 0.08)))
	h.add_stylebox_override("focus", fcFocus())
	var st = root.get_node("SettingsButton")
	_fcPlace(st, 938, 14, 64, 36)
	st.self_modulate = Color(1, 1, 1, 1)
	st.add_stylebox_override("normal", fcBox(Color(1, 1, 1, 0.08)))
	st.add_stylebox_override("focus", fcFocus())
	# stats footer
	var stl = root.get_node("Stats")
	stl.anchor_left = 0; stl.anchor_right = 0; stl.anchor_top = 0; stl.anchor_bottom = 0
	stl.rect_scale = Vector2(1, 1)
	stl.rect_position = Vector2(30, 528)
	stl.rect_size = Vector2(970, 30)
	stl.align = Label.ALIGN_LEFT
	stl.modulate = Color(1, 1, 1, 1)
	stl.self_modulate = Color(0.7, 0.75, 0.86, 1)
	stl.add_font_override("font", fcFont(18, false))
	var foot = ColorRect.new()
	foot.color = Color(1, 1, 1, 0.08)
	foot.rect_position = Vector2(30, 522)
	foot.rect_size = Vector2(970, 1)
	foot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(foot)
	root.move_child(foot, root.get_node("Transition").get_index())
	k.grab_focus()
