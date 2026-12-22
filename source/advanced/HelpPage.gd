extends Control

const FCUI = preload("res://Scenes/FCUI.gd")








func _ready():
	
	$BackButton.grab_focus()
	
	var udlr = Global.ll.controls[0] + " :\n" + Global.ll.controls[1] + " :\n"
	udlr += Global.ll.controls[2] + " :\n" + Global.ll.controls[3] + " :"
	$TextureRect / Label.text = udlr
	var l2 = Global.ll.controls[4] + " :\n" + Global.ll.controls[5] + " :\n"
	l2 += Global.ll.controls[6] + " :\n" + Global.ll.controls[7] + " :\n"
	$TextureRect / Label2.text = l2
	var l3 = Global.ll.controls[8] + " :\n"
	$TextureRect / Label3.text = l3
	
	$Keys / Pass.text = "<" + OS.get_scancode_string(Global.config.get_value("game", "passk")) + ">"
	$Keys / Shoot.text = "<" + OS.get_scancode_string(Global.config.get_value("game", "shootk")) + ">"
	$Keys / Chip.text = "<" + OS.get_scancode_string(Global.config.get_value("game", "chipk")) + ">"
	$Keys / Thru.text = "<" + OS.get_scancode_string(Global.config.get_value("game", "thruk")) + ">"
	$Keys / Burst.text = "<" + OS.get_scancode_string(Global.config.get_value("game", "R1")) + ">"
	
	$Keys / Low.text = "<" + OS.get_scancode_string(Global.config.get_value("game", "L2")) + ">"
	if OS.has_touchscreen_ui_hint():
		$Keys / Pass.text = "(pass)"
		$Keys / Shoot.text = "(shoot)"
		$Keys / Chip.text = "(chip)"
		$Keys / Thru.text = "(thru)"
		$Keys / Switch.text = ""
		$Keys / Burst.text = "(sprint)"
		
		
		
		
	_fcLayout()
	$Transition._wipeOn()
	yield($Transition / Tween, "tween_completed")





func _on_BackButton_pressed():
	$Transition._wipeOff()
	yield($Transition / Tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/Menu.tscn")

# Two columns of rows: what it does on the left, the key on the right.
func _fcLayout():
	for n in ["ColorRect", "ColorRect2", "Label5", "Keys"]:
		get_node(n).visible = false
	for n in ["Label", "Label2", "Label3"]:
		$TextureRect.get_node(n).visible = false
	FCUI.chrome($TextureRect, "Controls", "Change keys in settings")
	var c = Global.ll.controls
	var rows = [[c[0], $Keys / Up.text], [c[1], $Keys / Down.text], [c[2], $Keys / Left.text], [c[3], $Keys / Right.text],
		[c[4], $Keys / Pass.text], [c[5], $Keys / Shoot.text], [c[6], $Keys / Chip.text], [c[7], $Keys / Thru.text], [c[8], $Keys / Burst.text]]
	if OS.has_touchscreen_ui_hint():
		rows = rows.slice(4, 8)
	else:
		for i in range(4):
			rows[i][1] = OS.get_scancode_string(Global.udlrk[i])
		for n in Global.EXTRA_ORDER:
			rows.append([Global.EXTRA_NAMES[n], OS.get_scancode_string(Global.extrak[n])])
	for i in range(rows.size()):
		var x = 28 + (i / 8) * 493
		var y = 84 + (i % 8) * 54
		var p = FCUI.panel($TextureRect, x, y, 482, 46)
		var t = str(rows[i][0]).strip_edges()
		FCUI.label(p, t.substr(0, 1).to_upper() + t.substr(1), 18, 0, 330, 46, 20, FCUI.TXT, Label.ALIGN_LEFT, false)
		var key = str(rows[i][1]).strip_edges().trim_prefix("<").trim_suffix(">").trim_prefix("(").trim_suffix(")").to_upper()
		var w = max(38, FCUI.font(18).get_string_size(key).x + 24)
		var cap = FCUI.panel(p, 468 - w, 7, w, 32, FCUI.TXT)
		FCUI.label(cap, key, 0, 0, w, 32, 18, FCUI.DARK, Label.ALIGN_CENTER)
	FCUI.footer($BackButton)
