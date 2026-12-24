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
		trans.color = Color(0.039, 0.043, 0.059, 1.0)
		
	else:
	
		trans.color = Color(0.039, 0.043, 0.059, 1.0)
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
	# The old Penalties button now opens Touchline, the separate 11v11 game.
	$TextureRect / P1P2Button.text = "TOUCHLINE"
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


# Touchline is its own game in the web page (game3/touchline). This one sleeps until it closes.
var touchlineDone = null
var touchlineMuted = false

func _openTouchline() -> bool:
	if not OS.has_feature("JavaScript") or not JavaScript.eval("typeof window.openTouchline === 'function'"):
		return false
	touchlineDone = JavaScript.create_callback(self, "_on_touchline_closed")
	AudioServer.set_bus_mute(0, true)
	get_tree().paused = true
	JavaScript.get_interface("window").openTouchline(touchlineDone)
	VisualServer.render_loop_enabled = false
	return true

func _on_touchline_closed(_args):
	VisualServer.render_loop_enabled = true
	get_tree().paused = false
	AudioServer.set_bus_mute(0, touchlineMuted)


func _on_P1P2Button_pressed():
	touchlineMuted = AudioServer.is_bus_mute(0)
	if _openTouchline():
		return
	trans._wipeOff()
	yield(trans.tween, "tween_completed")
	# Outside the browser the button still opens 9v9: the same flow as 8v8 with one more player a side and the squads in Teams/7.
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
# Home screen: slim title bar, one big Kick Off tile with the trophy, and a grid of mode tiles.
const FCUI = preload("res://Scenes/FCUI.gd")
const FC_ACC = FCUI.ACC
const FC_TXT = FCUI.TXT
const FC_DARK = FCUI.DARK

# Kept for the HUD and the other screens that already style through this script.
static func fcFont(size, heavy = true):
	return FCUI.font(size, heavy)

static func fcBox(bg, accent_bottom = 0, acc = FC_ACC, radius = 4):
	var sb = FCUI.box(bg, 0, acc, radius)
	sb.border_width_bottom = accent_bottom
	return sb

static func fcFocus():
	return FCUI.ring()

# A mode tile: kicker, name, one line of detail and a big faint mark in the corner.
func _fcTile(b, x, y, w, h, kicker, title, detail, mark):
	FCUI.place(b, x, y, w, h)
	FCUI.clear_focus(b)
	b.text = ""
	b.rect_clip_content = true
	b.self_modulate = Color(1, 1, 1, 1)
	b.add_stylebox_override("normal", FCUI.box(FCUI.PANEL, 1, Color(1, 1, 1, 0.06)))
	b.add_stylebox_override("hover", FCUI.box(FCUI.RAISED, 1, Color(1, 1, 1, 0.22)))
	b.add_stylebox_override("pressed", FCUI.box(FCUI.RAISED, 2, FC_ACC))
	var on = FCUI.box(Color(0, 0, 0, 0), 3, FC_ACC)
	on.draw_center = false
	b.add_stylebox_override("focus", on)
	FCUI.label(b, mark, w - 168, h - 118, 160, 130, 118, Color(1, 1, 1, 0.045), Label.ALIGN_RIGHT)
	FCUI.label(b, kicker, 16, 10, w - 32, 18, 13, FC_ACC, Label.ALIGN_LEFT, false)
	FCUI.label(b, title.to_upper(), 16, h - 60, w - 28, 32, 26, FC_TXT)
	FCUI.label(b, detail, 16, h - 32, w - 28, 20, 15, FCUI.DIM, Label.ALIGN_LEFT, false)

func _fcLayout():
	var root = $TextureRect
	if root.has_node("FCChrome"):
		return
	for n in ["Label5", "Label2", "Label3", "Label4", "Label", "ColorRect", "ColorRect2", "ColorRect3"]:
		root.get_node(n).visible = false
	var c = FCUI.chrome(root, "SUPER MOD SOCCER", "", 64, false)
	var t = c.get_node("Title")
	var tw = t.get_font("font").get_string_size(t.text).x
	FCUI.label(c, "26", FCUI.LEFT + 24 + tw, 0, 60, 64, 32, FC_ACC)
	# hero kick-off tile, with the trophy behind its text
	var k = root.get_node("TextureButton")
	var title = k.text
	FCUI.place(k, 28, 84, 470, 300)
	FCUI.clear_focus(k)
	k.text = ""
	FCUI.panel(c, 28, 84, 470, 300)
	var gl = Control.new()
	gl.rect_clip_content = true
	gl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.add_child(gl)
	FCUI.place(gl, 29, 85, 468, 298)
	FCUI.glow(gl, 140, -60, 440, 420, Color(FC_ACC.r, FC_ACC.g, FC_ACC.b, 0.30))
	var vc = root.get_node("ViewportContainer")
	vc.rect_scale = Vector2(0.55, 0.55)
	vc.rect_position = Vector2(234, 94)
	vc.get_node("Viewport/Camera").fov = 54
	k.add_stylebox_override("normal", FCUI.box(Color(0, 0, 0, 0)))
	k.add_stylebox_override("hover", FCUI.box(Color(1, 1, 1, 0.05)))
	k.add_stylebox_override("pressed", FCUI.box(Color(1, 1, 1, 0.10)))
	var on = FCUI.box(Color(0, 0, 0, 0), 3, FC_ACC)
	on.draw_center = false
	k.add_stylebox_override("focus", on)
	FCUI.label(k, "QUICK MATCH", 24, 18, 200, 20, 15, FC_ACC, Label.ALIGN_LEFT, false)
	FCUI.label(k, "KICK OFF", 24, 158, 300, 62, 56, FC_TXT)
	FCUI.label(k, "Clubs and national teams", 24, 214, 300, 22, 17, FCUI.DIM, Label.ALIGN_LEFT, false)
	var play = FCUI.panel(k, 24, 246, 150, 36, FC_ACC)
	FCUI.label(play, title.strip_edges().trim_suffix("!").to_upper(), 6, 0, 138, 36, 19, FC_DARK, Label.ALIGN_CENTER)
	# mode tiles
	_fcTile(root.get_node("MultiplayerButton"), 510, 84, 241, 144, "SMALL-SIDED", "8v8", "Real clubs, rated squads", "8")
	_fcTile(root.get_node("P1P2Button"), 762, 84, 241, 144, "NEW GAME", "TOUCHLINE", "Real 11 v 11 football", "11")
	_fcTile(root.get_node("CareerButton"), 510, 240, 241, 144, "CAREER", "Manager Career", "Start small, earn the big jobs", "C")
	_fcTile(root.get_node("WCButton"), 762, 240, 241, 144, "TOURNAMENT", "Champions League", "36 clubs, 2026/27", "36")
	_fcTile(root.get_node("LeagueButton"), 28, 396, 317, 124, "TOURNAMENT", root.get_node("LeagueButton").text, "Groups to the final", "48")
	_fcTile(root.get_node("CupButton"), 357, 396, 317, 124, "TOURNAMENT", root.get_node("CupButton").text.trim_suffix("!"), "The classic club cup", "32")
	_fcTile(root.get_node("OnlineButton"), 686, 396, 317, 124, "ONLINE", "Online 8v8", "Make a room, play a friend", "1v1")
	# top bar buttons
	var h = root.get_node("HelpButton")
	FCUI.place(h, 751, 14, 120, 36)
	FCUI.clear_focus(h)
	h.text = "CONTROLS"
	FCUI.button(h, "ghost", 18)
	var st = root.get_node("SettingsButton")
	st.icon = null
	st.text = "SETTINGS"
	FCUI.clear_focus(st)
	FCUI.button(st, "ghost", 18)
	FCUI.place(st, 883, 14, 120, 36)
	# record footer
	var stl = root.get_node("Stats")
	FCUI.place(stl, 28, 532, 975, 30)
	FCUI.text(stl, 16, FCUI.DIM, Label.ALIGN_LEFT, false)
	k.grab_focus()
