extends Control

var learning = false
var udlr = "WSAD"
var butts = "MJLI"
var shoulder = "QOEU"

var ckey = 0


func _ready():
	_buildExtraPanel()
	_fcLayout()
	$ColorRect / GameButton.grab_focus()
	
	Global.joypads = Input.get_connected_joypads()
	if Global.joypads.size() > 0:
		$ColorRect / Controller1 / Label.text = Input.get_joy_name(Global.joypads[0])
	if Global.joypads.size() > 1:
		$ColorRect / Controller2 / Label.text = Input.get_joy_name(Global.joypads[1])
		
	
	$ColorRect / GfxButton.text = Global.ll.setmenus[0]
	$ColorRect / GameButton.text = Global.ll.setmenus[2]
	$ColorRect / AudioButton.text = Global.ll.setmenus[1]
	$ColorRect / KeysButton.text = Global.ll.setmenus[3]
	_fcTab($ColorRect / GameButton)
	
	
	var tim = Global.config.get_value("match", "time")
	if ( not tim):
		tim = 3
	match tim:
		1:
			$ColorRect / Game / GameLength / Button4.pressed = true
		2:
			$ColorRect / Game / GameLength / Button1.pressed = true
		3:
			$ColorRect / Game / GameLength / Button2.pressed = true
	$Transition._wipeOn()
	
			
			
	$ColorRect / Graphics / ButtonVsync.pressed = Global.config.get_value("gfx", "vsync", true)
	if $ColorRect / Graphics / ButtonVsync.pressed:
		$ColorRect / Graphics / ButtonVsync.text = "ON"
	else:
		$ColorRect / Graphics / ButtonVsync.text = "OFF"
	$ColorRect / Graphics / ParticlesButton.pressed = Global.config.get_value("gfx", "particles", true)
	
	if $ColorRect / Graphics / ParticlesButton.pressed:
		$ColorRect / Graphics / ParticlesButton.text = "ON"
	else:
		$ColorRect / Graphics / ParticlesButton.text = "OFF"
		
	$ColorRect / Graphics / TrailsButton.pressed = Global.config.get_value("gfx", "trails", true)
	if $ColorRect / Graphics / TrailsButton.pressed:
		$ColorRect / Graphics / TrailsButton.text = "ON"
	else:
		$ColorRect / Graphics / TrailsButton.text = "OFF"
	
	
		
	$ColorRect / Game / MoveAssist.add_item("Off")
	$ColorRect / Game / MoveAssist.add_item("Half")
	$ColorRect / Game / MoveAssist.add_item("Full")
	$ColorRect / Game / MoveAssist.select(Global.config.get_value("player", "assist"))
	_showAssist(Global.config.get_value("player", "assist"))
	
	$ColorRect / Game / CameraButton.add_item("Default")
	$ColorRect / Game / CameraButton.add_item("Top down U/D")
	$ColorRect / Game / CameraButton.add_item("Top down L/R")
	$ColorRect / Game / CameraButton.select(Global.config.get_value("gfx", "camtype"))
	
	$ColorRect / Game / PlayerSwitchButton.add_item("English")
	$ColorRect / Game / PlayerSwitchButton.add_item("Espanol")
	$ColorRect / Game / PlayerSwitchButton.add_item("Deutsch")
	$ColorRect / Game / PlayerSwitchButton.add_item("Italiano")
	$ColorRect / Game / PlayerSwitchButton.add_item("Scottish")
	$ColorRect / Game / PlayerSwitchButton.add_item("Francais")
	$ColorRect / Game / PlayerSwitchButton.add_item("Português")
	
	
	var sel = 0
	var lang = Global.config.get_value("misc", "language")
	match lang:
		"es":
			sel = 1
		"de":
			sel = 2
		"it":
			sel = 3
		"sco":
			sel = 4
		"fr":
			sel = 5
		"pt":
			sel = 6
	$ColorRect / Game / PlayerSwitchButton.select(sel)
	
	$ColorRect / Graphics / ShaderOption.add_item("None")
	$ColorRect / Graphics / ShaderOption.add_item("Toon")
	$ColorRect / Graphics / ShaderOption.add_item("16-bit")
	$ColorRect / Graphics / ShaderOption.add_item("8-bit")
	$ColorRect / Graphics / ShaderOption.select(Global.config.get_value("gfx", "shadtype"))
	if Global.config.get_value("gfx", "doshadows"):
		$ColorRect / Graphics / ShadowsButton.text = "ON"
		$ColorRect / Graphics / ShadowsButton.pressed = true
	else:
		$ColorRect / Graphics / ShadowsButton.text = "OFF"
		$ColorRect / Graphics / ShadowsButton.pressed = false
	if Global.config.get_value("gfx", "docrowd"):
		$ColorRect / Graphics / CrowdButton.text = "ON"
		$ColorRect / Graphics / CrowdButton.pressed = true
	else:
		$ColorRect / Graphics / CrowdButton.text = "OFF"
		$ColorRect / Graphics / CrowdButton.pressed = false
	
		
	$ColorRect / Game / DifficultySlider.value = int(Global.config.get_value("game", "skillLevel") * 10)
	
	
	$ColorRect / Audio / MasterVolSlider.value = int(Global.config.get_value("audio", "volume"))
	$ColorRect / Audio / MusicVolSlider.value = int(Global.config.get_value("audio", "musicvolume"))
	$ColorRect / Audio / FXVolSlider.value = int(Global.config.get_value("audio", "fxvolume"))
	$ColorRect / Audio / CrowdVolSlider.value = int(Global.config.get_value("audio", "crowdvolume"))
	Input.get_connected_joypads()
func _on_Button_pressed():
	if not learning:
		
		Global._applyConfig()

		$Transition._wipeOff()
		yield($Transition / Tween, "tween_completed")
		var _foo = get_tree().change_scene("res://Scenes/Menu.tscn")



func _on_ButtonLow_pressed():
	Global.config.set_value("gfx", "quality", 0)
	
func _on_ButtonMid_pressed():
	Global.config.set_value("gfx", "quality", 1)
	
func _on_ButtonHigh_pressed():
	Global.config.set_value("gfx", "quality", 2)
	_setResConfig()



func _on_Button1_pressed():
	Global._setTime(2)
	_setResConfig()


func _on_Button2_pressed():
	Global._setTime(3)
	_setResConfig()


func _on_Button3_pressed():
	Global._setTime(5)
	_setResConfig()


func _on_ButtonDouble_pressed():
	Global.vpRes[0] = 1920 * 2
	Global.vpRes[1] = 1080 * 2
	_setResConfig()


func _setResConfig():
	Global.config.set_value("gfx", "res", Global.vpRes)
	
func _on_ButtonNative_pressed():
	
	var res = OS.get_screen_size()
	
	Global.vpRes[0] = min(1920, res.x)
	Global.vpRes[1] = min(1080, res.y)
	
func _on_Button75_pressed():
	Global.vpRes[0] = 1440
	Global.vpRes[1] = 810
	_setResConfig()

func _on_Button50_pressed():
	Global.vpRes[0] = 1280
	Global.vpRes[1] = 720
	_setResConfig()

func _on_Button16Bit_pressed():
	Global.vpRes[0] = 480
	Global.vpRes[1] = 270
	_setResConfig()

func _on_Button8Bit_pressed():
	Global.vpRes[0] = 240
	Global.vpRes[1] = 135
	_setResConfig()


func _on_ButtonVsync_pressed():
	if $ColorRect / Graphics / ButtonVsync.pressed:
		$ColorRect / Graphics / ButtonVsync.text = "ON"
		Global.config.set_value("gfx", "vsync", true)
	else:
		$ColorRect / Graphics / ButtonVsync.text = "OFF"
		Global.config.set_value("gfx", "vsync", false)
		
	


func _on_OptionButton_item_selected(index):
	Global.config.set_value("player", "assist", index)
	_showAssist(index)

func _showAssist(index):
	if index == 0:
		$ColorRect / Game / MoveLabel.text = "Player moves freely"
	elif index == 1:
		$ColorRect / Game / MoveLabel.text = "Player moves towards ball when pressing pass key"
	elif index == 2:
		$ColorRect / Game / MoveLabel.text = "Player always moves towards ball"
		


func _on_GameButton_pressed():
	if not learning:
		_fcTab($ColorRect / GameButton)
		$ColorRect / Game.visible = true
		$ColorRect / Graphics.visible = false
		$ColorRect / Audio.visible = false
		$ColorRect / Keyboard.visible = false
	
	
func _on_GfxButton_pressed():
	if not learning:
		_fcTab($ColorRect / GfxButton)
		$ColorRect / Game.visible = false
		$ColorRect / Graphics.visible = true
		$ColorRect / Audio.visible = false
		$ColorRect / Keyboard.visible = false
	
	
func _on_AudioButton_pressed():
	if not learning:
		_fcTab($ColorRect / AudioButton)
		$ColorRect / Game.visible = false
		$ColorRect / Graphics.visible = false
		$ColorRect / Audio.visible = true
		$ColorRect / Keyboard.visible = false
	
	


func _on_CameraButton_item_selected(index):
	Global.config.set_value("gfx", "camtype", index)
	

func _on_ShaderOption_item_selected(index):
	Global.config.set_value("gfx", "shadtype", index)
	

func _on_TrailsButton_toggled(button_pressed):
	Global.config.set_value("gfx", "trails", button_pressed)
	
	if $ColorRect / Graphics / TrailsButton.pressed:
		$ColorRect / Graphics / TrailsButton.text = "ON"
	else:
		$ColorRect / Graphics / TrailsButton.text = "OFF"
		

func _on_ParticlesButton_toggled(button_pressed):
	Global.config.set_value("gfx", "particles", button_pressed)
	
	if $ColorRect / Graphics / ParticlesButton.pressed:
		$ColorRect / Graphics / ParticlesButton.text = "ON"
	else:
		$ColorRect / Graphics / ParticlesButton.text = "OFF"


func _on_SpeechButton_toggled(button_pressed):
	Global.config.set_value("game", "doSayings", button_pressed)
	
	if $ColorRect / Game / SpeechButton.pressed:
		$ColorRect / Game / SpeechButton.text = "ON"
	else:
		$ColorRect / Game / SpeechButton.text = "OFF"
		


func _on_DifficultySlider_value_changed(value):
	Global.config.set_value("game", "skillLevel", value * 0.1)


func _on_MasterVolSlider_drag_ended(value_changed):
	if (value_changed):
		var val = $ColorRect / Audio / MasterVolSlider.value
		Global.config.set_value("audio", "volume", val)
	
		var b = AudioServer.get_bus_index("Master")
		AudioServer.set_bus_volume_db(b, range_lerp(val, 0, 100, - 24, 0))
		
func _on_MusicVolSlider_drag_ended(value_changed):
	if (value_changed):
		var val = $ColorRect / Audio / MusicVolSlider.value
		Global.config.set_value("audio", "musicvolume", val)
		var b = AudioServer.get_bus_index("Music")
		AudioServer.set_bus_volume_db(b, range_lerp(val, 0, 100, - 24, 0))
		

func _on_FXVolSlider_drag_ended(value_changed):
	if (value_changed):
		var val = $ColorRect / Audio / FXVolSlider.value
		Global.config.set_value("audio", "fxvolume", val)
		var b = AudioServer.get_bus_index("SFX")
		AudioServer.set_bus_volume_db(b, range_lerp(val, 0, 100, - 24, 0))
		$ColorRect / FXSound.playing = true

func _on_CrowdVolSlider_drag_ended(value_changed):
	if (value_changed):
		var val = $ColorRect / Audio / CrowdVolSlider.value
		Global.config.set_value("audio", "crowdvolume", val)
		var b = AudioServer.get_bus_index("Crowd")
		AudioServer.set_bus_volume_db(b, range_lerp(val, 0, 100, - 24, 0))
		$ColorRect / CrowdSound.playing = true

func _on_PossIndButton_toggled(button_pressed):
	Global.doPosInd = button_pressed
	Global.config.set_value("game", "doPosInd", button_pressed)
	if button_pressed:
		$ColorRect / Game / PossIndButton.text = "ON"
	else:
		$ColorRect / Game / PossIndButton.text = "OFF"

func _on_PlayerSwitchButton_item_selected(index):
	var lan = "en"
	match (index):
		1:
			lan = "es"
		2:
			lan = "de"
		3:
			lan = "it"
		4:
			lan = "sco"
		5:
			lan = "fr"
		6:
			lan = "pt"
			
	Global.config.set_value("misc", "language", lan)
	

func _on_MasterVolSlider_value_changed(value):
	_on_MasterVolSlider_drag_ended(true)


func _on_MusicVolSlider_value_changed(value):
	_on_MusicVolSlider_drag_ended(true)


func _on_FXVolSlider_value_changed(value):
	_on_FXVolSlider_drag_ended(true)


func _on_CrowdVolSlider_value_changed(value):
	_on_CrowdVolSlider_drag_ended(true)


func _on_KeysButton_pressed():
	if not learning:
		_fcTab($ColorRect / KeysButton)
		grabKeys()
		$ColorRect / Game.visible = false
		$ColorRect / Graphics.visible = false
		$ColorRect / Audio.visible = false
		$ColorRect / Keyboard.visible = true
	
	
func buildString( var s):
	var retstring = ""
	var cs = s.rsplit(",", true, 0)
	for i in range(cs.size()):
		retstring += cs[i]
		retstring += "\n"
	
	return retstring
# --- Extra keys (switch, low, contain, stand tackle, drag back, finesse) -------------------------
var extraPanel = null
var extraLearning = false
var extraIdx = 0
var extraNames = []
var extraKeyLabels = []
var extraPrompt = null

func _extraLabel(like, text, x, y, w, h, isName):
	var l = like.duplicate(0)
	l.text = text
	extraPanel.add_child(l)
	_fcKeys(l, x, y, w, h, isName)
	return l

func _buildExtraPanel():
	var kb = $ColorRect / Keyboard
	extraPanel = Control.new()
	extraPanel.visible = false
	$ColorRect.add_child(extraPanel)
	FCUI.place(extraPanel, PX, 304, PW, 204)
	FCUI.panel(extraPanel, 0, 0, PW, 204)
	FCUI.label(extraPanel, "EXTRA MOVES", 20, 10, 300, 24, 16, FCUI.ACC, Label.ALIGN_LEFT, false)
	var like = kb.get_node("UDLRLabel")
	for c in range(2):
		var names = ""
		for i in range(c * 3, c * 3 + 3):
			names += Global.EXTRA_NAMES[Global.EXTRA_ORDER[i]].capitalize() + "\n"
		_extraLabel(like, names.strip_edges(), 16 + c * 330, 42, 160, 90, true)
		extraKeyLabels.append(_extraLabel(like, "", 188 + c * 330, 42, 140, 90, false))
	var b = Button.new()
	b.text = "Set extra keys"
	extraPanel.add_child(b)
	FCUI.place(b, 20, 152, 170, 36)
	FCUI.button(b, "ghost", 18)
	b.connect("pressed", self, "_on_extraSet_pressed")
	extraPrompt = FCUI.label(extraPanel, "", 206, 152, 500, 36, 18, FCUI.ACC, Label.ALIGN_LEFT, false)
	_refreshExtra()

func _refreshExtra():
	for col in range(2):
		var t = ""
		for i in range(col * 3, col * 3 + 3):
			t += OS.get_scancode_string(Global.extrak[Global.EXTRA_ORDER[i]]) + "\n"
		extraKeyLabels[col].text = t.strip_edges()

func _process(_delta):
	if extraPanel != null:
		extraPanel.visible = $ColorRect / Keyboard.visible

func _on_extraSet_pressed():
	if learning:
		return
	extraLearning = true
	extraIdx = 0
	extraPrompt.text = "press key for: " + Global.EXTRA_NAMES[Global.EXTRA_ORDER[0]]

func _input(event):
	if extraLearning:
		if event is InputEventKey and event.is_pressed():
			get_tree().set_input_as_handled()
			Global.extrak[Global.EXTRA_ORDER[extraIdx]] = event.physical_scancode
			extraIdx += 1
			_refreshExtra()
			if extraIdx >= Global.EXTRA_ORDER.size():
				extraLearning = false
				extraPrompt.text = "keys updated!"
				Global._setKeyConfig()
				Global.updateKeyBinding()
				Global._saveConfig()
			else:
				extraPrompt.text = "press key for: " + Global.EXTRA_NAMES[Global.EXTRA_ORDER[extraIdx]]
		return
	_input_main(event)

func _input_main(event):
	if learning:
		if event is InputEventKey and event.is_pressed():
			var key = (OS.get_scancode_string(event.physical_scancode))
			if ckey < 4:
				Global.udlrk[ckey] = (event.physical_scancode)
				udlr += key + ","
				ckey += 1
				$ColorRect / Keyboard / UDLRKeys.text = buildString(udlr)
			elif ckey < 8:
				Global.buttsk[ckey - 4] = (event.physical_scancode)
				butts += key + ","
				ckey += 1
				$ColorRect / Keyboard / buttonsKeys.text = buildString(butts)
			else:
				Global.shoulderk[2] = (event.physical_scancode)
				shoulder += key
				ckey += 1
				$ColorRect / Keyboard / shoulderKeys.text = buildString(shoulder)
		if ckey > 8:
			learning = false
			Global._setKeyConfig()
			Global.updateKeyBinding()
			$ColorRect / Keyboard / pressLabel.text = "keys updated!"
			
			Global._saveConfig()

func _on_setKeysButton_pressed():
	
	$ColorRect / Keyboard / UDLRKeys.text = " <"
	$ColorRect / Keyboard / buttonsKeys.text = ""
	$ColorRect / Keyboard / shoulderKeys.text = ""
	$ColorRect / Keyboard / pressLabel.visible = true
	
	$ColorRect / Keyboard / pressLabel.text = "press key for..."
	ckey = 0
	udlr = ""
	butts = ""
	shoulder = ""
	learning = true
	
	
	
	
	

func grabKeys():
	udlr = ""
	butts = ""
	shoulder = ""
	for i in range(0, 4):
		udlr += OS.get_scancode_string(Global.udlrk[i]) + ","
		butts += OS.get_scancode_string(Global.buttsk[i]) + ","
	shoulder += OS.get_scancode_string(Global.shoulderk[2])
	
	$ColorRect / Keyboard / UDLRKeys.text = buildString(udlr)
	$ColorRect / Keyboard / buttonsKeys.text = buildString(butts)
	$ColorRect / Keyboard / shoulderKeys.text = buildString(shoulder)
	
	


func _on_CrowdButton_toggled(button_pressed):
	if button_pressed:
		$ColorRect / Graphics / CrowdButton.text = "ON"
	else:
		$ColorRect / Graphics / CrowdButton.text = "OFF"
	Global.config.set_value("gfx", "docrowd", button_pressed)


func _on_ShadowsButton_toggled(button_pressed):
	if button_pressed:
		$ColorRect / Graphics / ShadowsButton.text = "ON"
	else:
		$ColorRect / Graphics / ShadowsButton.text = "OFF"
	Global.config.set_value("gfx", "doshadows", button_pressed)


func _on_Button4_pressed():
	Global._setTime(1)
	_setResConfig()


func _on_KeyDefaultButton_pressed():
	learning = false
	Global.setupKeys()
	grabKeys()
	_refreshExtra()
	Global._setKeyConfig()
	Global.updateKeyBinding()
	$ColorRect / Keyboard / pressLabel.text = "keys updated!"

# --- Layout: tabs down the left, one row per setting on the right -------------------------------
const FCUI = preload("res://Scenes/FCUI.gd")
const PX = 274
const PW = 729

func _fcTab(on):
	for b in [$ColorRect / GameButton, $ColorRect / GfxButton, $ColorRect / AudioButton, $ColorRect / KeysButton]:
		FCUI.button(b, "tab", 20, b == on)
		b.align = Button.ALIGN_LEFT
		for s in ["normal", "hover", "pressed"]:
			var sb = b.get_stylebox(s)
			sb.border_width_bottom = 0
			sb.content_margin_left = 16
			sb.border_width_left = 4 if b == on and s == "normal" else 0

func _fcRow(panel, i, l, text, controls, gap = 8):
	var y = i * 62
	var bg = FCUI.panel(panel, 0, y, PW, 54)
	panel.move_child(bg, 0)
	l.text = text
	FCUI.text(l, 20, FCUI.TXT, Label.ALIGN_LEFT, false)
	FCUI.place(l, 20, y, 220, 54)
	var x = PW - 16
	for k in range(controls.size() - 1, -1, -1):
		var n = controls[k][0]
		var w = controls[k][1]
		x -= w
		if n is Label:
			FCUI.text(n, 16, FCUI.DIM, controls[k][2], false)
			FCUI.place(n, x, y, w, 54)
		elif n is Slider:
			FCUI.place(n, x, y + 17, w, 20)
			n.ticks_on_borders = false
			n.tick_count = 0
		else:
			FCUI.place(n, x, y + 9, w, 36)
			FCUI.button(n, "ghost", 18)
		x -= gap

func _fcLayout():
	var root = $ColorRect
	FCUI.chrome(root, "Settings")
	for n in ["Title", "Controller1", "Controller2"]:
		root.get_node(n).visible = false
	var y = 84
	for b in [root.get_node("GameButton"), root.get_node("GfxButton"), root.get_node("AudioButton"), root.get_node("KeysButton")]:
		FCUI.place(b, 28, y, 226, 46)
		FCUI.clear_focus(b)
		y += 52
	for n in ["Game", "Graphics", "Audio", "Keyboard"]:
		FCUI.place(root.get_node(n), PX, 84, PW, 424)
		root.get_node(n).color = Color(0, 0, 0, 0)
	var g = root.get_node("Game")
	# The three length buttons live in their own container; line it up with the panel.
	var gl = g.get_node("GameLength")
	FCUI.place(gl, 0, 0, PW, 54)
	_fcRow(gl, 0, gl.get_node("halfLab"), "Half length", [[gl.get_node("Button4"), 90], [gl.get_node("Button1"), 90], [gl.get_node("Button2"), 90]])
	g.get_node("MoveLabel").autowrap = false
	_fcRow(g, 1, g.get_node("CameraLabel"), "Camera", [[g.get_node("CameraButton"), 286]])
	_fcRow(g, 2, g.get_node("DifficultyLabel"), "Difficulty", [[g.get_node("EasyLabel"), 50, Label.ALIGN_RIGHT], [g.get_node("DifficultySlider"), 286], [g.get_node("HardLabel"), 50, Label.ALIGN_LEFT]], 12)
	_fcRow(g, 3, g.get_node("MoveAssistLabel"), "Move assist", [[g.get_node("MoveLabel"), 330, Label.ALIGN_RIGHT], [g.get_node("MoveAssist"), 130]], 14)
	_fcRow(g, 4, g.get_node("PlayerSwitchLabel"), "Language", [[g.get_node("PlayerSwitchButton"), 286]])
	var x = root.get_node("Graphics")
	_fcRow(x, 0, x.get_node("ShadowsLabel"), "Shadows", [[x.get_node("ShadowsButton"), 130]])
	_fcRow(x, 1, x.get_node("CrowdLabel"), "Crowd", [[x.get_node("CrowdButton"), 130]])
	_fcRow(x, 2, x.get_node("FXLabel"), "Ball trails", [[x.get_node("TrailsButton"), 130]])
	_fcRow(x, 3, x.get_node("ShaderLabel"), "Screen effect", [[x.get_node("ShaderOption"), 286]])
	var a = root.get_node("Audio")
	var i = 0
	for r in [["Master", "Master volume"], ["Music", "Music"], ["FX", "Match sounds"], ["Crowd", "Crowd"]]:
		_fcRow(a, i, a.get_node(r[0] + "Volume"), r[1], [[a.get_node(r[0] + "VolSlider"), 340]])
		i += 1
	# Keys: the main set on top, the extra moves below.
	var k = root.get_node("Keyboard")
	k.move_child(FCUI.panel(k, 0, 0, PW, 208), 0)
	_fcKeys(k.get_node("UDLRLabel"), 16, 14, 90, 120, true)
	_fcKeys(k.get_node("UDLRKeys"), 118, 14, 90, 120, false)
	_fcKeys(k.get_node("buttonsLabel"), 220, 14, 160, 120, true)
	_fcKeys(k.get_node("buttonsKeys"), 392, 14, 90, 120, false)
	_fcKeys(k.get_node("shoulderLabel"), 494, 14, 90, 30, true)
	_fcKeys(k.get_node("shoulderKeys"), 596, 14, 110, 30, false)
	var sk = k.get_node("setKeysButton")
	sk.text = "Set keys"
	FCUI.place(sk, 20, 156, 150, 36)
	FCUI.button(sk, "ghost", 18)
	var kd = k.get_node("KeyDefaultButton")
	kd.text = "Reset to default"
	FCUI.place(kd, 182, 156, 180, 36)
	FCUI.button(kd, "ghost", 18)
	FCUI.place(k.get_node("pressLabel"), 382, 156, 330, 36)
	FCUI.text(k.get_node("pressLabel"), 18, FCUI.ACC, Label.ALIGN_LEFT, false)
	FCUI.footer(root.get_node("ButtonBack"))

func _fcKeys(l, x, y, w, h, isName):
	FCUI.text(l, 19, FCUI.DIM if isName else FCUI.TXT, Label.ALIGN_RIGHT if isName else Label.ALIGN_LEFT, not isName)
	l.valign = Label.VALIGN_TOP
	l.add_constant_override("line_spacing", 6)
	FCUI.place(l, x, y, w, h)
