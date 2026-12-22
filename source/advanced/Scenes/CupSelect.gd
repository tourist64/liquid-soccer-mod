extends Control

const FCUI = preload("res://Scenes/FCUI.gd")

var teams
var teamfiles
var cup = 0
var playerTeam = 0
var isLeague = false
var cups = ["beginner", "semi-pro", "professional", "international", "chumpions league"]
var selteams = []

func _ready():
	Global.teams = []
	Global.teamfiles = []
	teams = Global.teams
	teamfiles = Global.teamfiles
	
	
	teams.clear()
	teamfiles.clear()
	readLevel(1)
	readLevel(2)
	Global.tType = 4
	
	Global.tournament = load("res://Scenes/ChumpsLg.tscn").instance()
	Global.tournament._setCup(4)
	
	fillList()
	$ColorRect / SelectBtn.grab_focus()
	_fcLayout()
	_on_CupTeams_item_selected(0)
	$ColorRect / Transition._wipeOn()
	
func readLevel( var lev):
	var dir = Directory.new()
	var l = String(lev)
	
	teams = Global.teams
	
	
	if dir.open("res://Teams/" + l + "/") == OK:
		dir.list_dir_begin(true, true)
		var filen = dir.get_next()
		while (filen != ""):
			var fn = "res://Teams/" + l + "/" + filen
			var t = load(fn)
			teams.append(t)
			teamfiles.append(fn)
			
			filen = dir.get_next()
		dir.list_dir_end()
		
	
	
	$ColorRect / ContinueButton.disabled = not (checkSaveCup())
	
func checkSaveCup():
	var fname = "user://chumps.save"
	var save_game = File.new()
	return save_game.file_exists(fname)
func checkSaveLeague():
	var fname = "user://league" + str(cup) + ".save"
	var save_game = File.new()
	return save_game.file_exists(fname)


























		

func fillList():
	
	selteams = []
	$ColorRect / CupTeams.clear()
	for i in range(teams.size()):
		if Global.tournament._qualified(teams[i].teamname):
			$ColorRect / CupTeams.add_item(teams[i].teamname)
			selteams.append(i)
	$ColorRect / CupTeams.select(0)


func _on_CupTeams_item_selected(index):
	
	playerTeam = selteams[index]
	_showClub(teams[playerTeam])
	
	

func _on_backBtn_pressed():
	
	$ColorRect / Transition._wipeOff()
	yield($ColorRect / Transition / Tween, "tween_completed")
	
	var _foo = get_tree().change_scene("res://Scenes/Menu.tscn")


func _on_SelectBtn_pressed():
	
	print("creating tournament")
	var _i = $ColorRect / CupTeams.get_selected_items()
	
	
		
		
	Global.tTeam = playerTeam
	Global.tournament._initCup()
	
	var _foo = get_tree().change_scene("res://Scenes/WCViewer.tscn")
	
	
	
		
		
	
	

func _on_CupTeams_item_activated(_index):
	
	$ColorRect / SelectBtn.grab_focus()


func _on_ContinueButton_pressed():
	Global._musicOff()
	
	Global.tournament = load("res://Scenes/ChumpsLg.tscn").instance()
	Global.tournament._setCup(0)
	Global.tournament._initCup()
	
	var res = Global.tournament._continueCup(cup)
	if (res):
		if Global.tournament.cr < 6:
			var _foo = get_tree().change_scene("res://Scenes/WCViewer.tscn")
		else:
			var _foo = get_tree().change_scene("res://Scenes/CupViewer.tscn")
	else:
		print("no save file!")
	
		
	
	
	
	
	

func checkLocked():
	var locked = false
	if cup == 1 and Global.stats.stats_dict.amcups < 1:
		locked = true
	elif cup == 2 and Global.stats.stats_dict.procups < 1:
		locked = true
	elif cup == 3 and Global.stats.stats_dict.chumpcups < 1:
		locked = true
		
	if locked:
		$ColorRect / SelectBtn.text = "Locked"
		$ColorRect / SelectBtn.disabled = true
	else:
		$ColorRect / SelectBtn.text = "play"
		$ColorRect / SelectBtn.disabled = false
	
func _on_ButtonLeft_pressed():
	cup = (cup - 1)
	if cup < 0:
		cup = 3
	$ColorRect / CupName.text = cups[cup]
	
	readLevel(3 - cup)
	fillList()
	


func _on_ButtonRight_pressed():
	cup = (cup + 1) % 4
	$ColorRect / CupName.text = cups[cup]
	
	readLevel(3 - cup)
	fillList()

func _fcLayout():
	var root = $ColorRect
	root.color = FCUI.BG
	$ColorRect / Node2D.visible = false
	$ColorRect / Label.visible = false
	var c = FCUI.chrome(root, "Chumpions League", "Select your club")
	FCUI.panel(c, 28, 84, 300, 424)
	FCUI.panel(c, 340, 84, 663, 424)
	FCUI.glow(c, 400, 90, 540, 380, Color(0.25, 0.42, 0.9, 0.28))
	FCUI.place($ColorRect / Label2, 44, 90, 260, 32)
	$ColorRect / Label2.text = "CLUBS"
	FCUI.text($ColorRect / Label2, 20, FCUI.TXT)
	FCUI.list($ColorRect / CupTeams, 29, 128, 298, 372)
	# The chosen club's kit, next to its ratings.
	var vc = ViewportContainer.new()
	vc.mouse_filter = Control.MOUSE_FILTER_IGNORE
	vc.stretch = true
	c.add_child(vc)
	FCUI.place(vc, 372, 100, 300, 340)
	var vp = Viewport.new()
	vp.transparent_bg = true
	vp.render_target_update_mode = Viewport.UPDATE_ALWAYS
	vp.size = Vector2(300, 340)
	vc.add_child(vp)
	var cam = Camera.new()
	cam.translation = Vector3(0, 4, 2.754)
	vp.add_child(cam)
	var sun = DirectionalLight.new()
	sun.transform.basis = Basis(Vector3(0.533, 0.182, -0.826), Vector3(-0.322, 0.947, 0), Vector3(0.782, 0.266, 0.564))
	vp.add_child(sun)
	var pl = load("res://Scenes/newPlay.tscn").instance()
	pl.translation.z = -3.5
	vp.add_child(pl)
	kitMat = pl.get_node("QuickRigCharacter_Reference/PlayerM").get_surface_material(0)
	FCUI.place($ColorRect / CupName, 340, 446, 663, 40)
	FCUI.text($ColorRect / CupName, 22, FCUI.DIM, Label.ALIGN_CENTER, false)
	$ColorRect / ContinueButton.text = "Load"
	FCUI.footer($ColorRect / backBtn, $ColorRect / SelectBtn, [$ColorRect / ContinueButton])

var kitMat = null
var clubCard = null

func _showClub(t):
	if kitMat == null:
		return
	var shirt = "res://Images/player" + str(max(1, t.shirtType)) + ".png"
	kitMat.set_shader_param("texture_albedo", load(shirt))
	kitMat.set_shader_param("Shirt", t.Shirt1Color)
	kitMat.set_shader_param("Shorts", t.ShortColor)
	kitMat.set_shader_param("Shirt2", t.Shirt2Color)
	if clubCard != null:
		clubCard.queue_free()
	clubCard = Control.new()
	clubCard.mouse_filter = Control.MOUSE_FILTER_IGNORE
	$ColorRect / FCChrome.add_child(clubCard)
	FCUI.place(clubCard, 690, 170, 290, 220)
	var r = FCUI.ratings(t)
	FCUI.label(clubCard, "YOUR CLUB", 0, 0, 290, 20, 15, FCUI.ACC, Label.ALIGN_LEFT, false)
	FCUI.label(clubCard, str(t.teamname).to_upper(), 0, 22, 290, 46, 36, FCUI.TXT)
	FCUI.stars(clubCard, 0, 76, FCUI.star_rating(r[0]), 9.0)
	FCUI.rect(clubCard, 0, 112, 270, 1, FCUI.LINE)
	for i in range(4):
		FCUI.label(clubCard, str(int(r[i])), i * 70, 120, 60, 38, 32, FCUI.ACC if i == 0 else FCUI.TXT)
		FCUI.label(clubCard, ["OVR", "ATT", "MID", "DEF"][i], i * 70, 156, 60, 18, 14, FCUI.DIM, Label.ALIGN_LEFT, false)
