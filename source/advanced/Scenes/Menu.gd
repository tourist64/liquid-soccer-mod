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
		trans.color = Color(0.09, 0.22, 0.32, 1.0)
		
	else:
	
		trans.color = Color(0.09, 0.22, 0.32, 1.0)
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
	$TextureRect / Stats.text = "Your Stats: "
	$TextureRect / Stats.text += " Played: " + str(Global.stats.stats_dict.games_played)
	$TextureRect / Stats.text += " Won: " + str(Global.stats.stats_dict.wins)
	$TextureRect / Stats.text += " Goals for: " + str(Global.stats.stats_dict.goals_for)
	$TextureRect / Stats.text += " Goals against: " + str(Global.stats.stats_dict.goals_against)
	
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
