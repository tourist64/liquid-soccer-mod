extends Control





var team1 = []
var team2 = []
var team1_col
var team2_col
var map = []
var mapball
var pnames = []
var ballspeed
var game = null
var cplayer = 1
var splayer = 7     # reset to the first bench slot (Global.squad) when picking a replacement
var cplayerS = ""
var doSubs = false
var pickReplacement = false
var last = 0
var canChange = 0
var pstate = ["idle", "pcontrol", "playing", "defend", "support", "press", "posession", "celebrate", "replay", "conceded", "slide", "foul", "Tackled", "Penalty", "penagainst", "kicktaker", "head", "shoot", "pcollect", "pickup", "holding", "throw", "divingh", "mark", "intercept", "bike", "action", "subbed", "off", "lap"]
var kstate = ["IDLE", "PCONTROL", "DEFEND", "SUPPORT", "PRESS", "POSESSION", "CELEBRATE", "REPLAY", "INCOMING", "DIVE", "CONCEDE", "PENALTY", "ACTIVEDEF", "CAUGHT", "CLEARING", "INCCROSS", "KICKER", "SHOOTACTIVE", "SHOOTOUT", "LAP"]

var teamState = ["DEFENDING", "MOMENTUM", "DEFEND", "ATTACK", "GOAL", "CONCEDED", "REPLAY", "HALFTIME", "ENDGAME", "FREEKICK", "PENALTY", "PENAGAINST", "PENANANA", "SHOOTOUT", "SHOOTOUT", "WINNER"]
var bpass = "(pass)"
var bshoot = "(shoot)"
var bchip = "(chip)"
var canPressButton = true

var tween = null

var tryRewarded = false

func _ready():
	
	canPressButton = true
	var lab = $Debug / Label
	for i in range(0, 12):

		team1.append(lab.duplicate())
		$Debug.add_child(team1[i])
		team1[i].margin_top += 40 * i
		team1[i].text = "idle"
		team2.append(lab.duplicate())
		$Debug.add_child(team2[i])
		team2[i].margin_left = lab.margin_left + 1500
		team2[i].margin_top += 40 * i
		team2[i].text = "idle"
	mapball = $Map / P0
	ballspeed = $Debug / BallVel
	$Transition._wipeOnTex()
	Global.debugLine = $Debug / DebugLabel
	game = get_parent()
	tween = $UITween
	Global.touchPad = $ViewportContainer / GamePad / leftPad / JoyStickLeft
	$DialogSettings / CamButton.add_item("default")
	$DialogSettings / CamButton.add_item("topdown - Up/Down")
	$DialogSettings / CamButton.add_item("topdown - Left/Right")
	if not OS.has_touchscreen_ui_hint():
		$Control.visible = false
		Global.isTouch = false
		bpass = "<" + OS.get_scancode_string(Global.config.get_value("game", "passk")) + ">"
		bshoot = "<" + OS.get_scancode_string(Global.config.get_value("game", "shootk")) + ">"
		bchip = "<" + OS.get_scancode_string(Global.config.get_value("game", "chipk")) + ">"
		
	else:
		Global.isTouch = true
	setupPauseControls()
	_addTacticsButtons()
	
	if Global.tournament and Global.tournament.leg == 2:
		$Aggregate.visible = true
		
	Global.connect("adDone", self, "_adDone")
	_fcScoreboard()
	_fcPause()
	if Global.elevenMode and Global.ELEVEN_CUSTOM_CAMERAS:
		$DialogSettings / CamButton.clear()
		$DialogSettings / CamButton.add_item("tele broadcast")
		$DialogSettings / CamButton.add_item("co-op")
		$DialogSettings / CamButton.add_item("classic")
		$DialogSettings / CamButton.select(Global.config.get_value("gfx", "elevenview", 0))
	
const TACT_NAMES = ["Defensive", "Balanced", "Attacking"]
const LINE_NAMES = ["Low", "Balanced", "High"]
const PRESS_NAMES = ["Low block", "Balanced", "High press"]
var tactBtns = []
func _addTacticsButtons():
	if not has_node("DialogPause/SettingsButton"):
		return
	var like = $DialogPause / SettingsButton
	for i in range(2):
		var b = like.duplicate(0)
		b.name = "TactButton" + str(i)
		b.anchor_top = 0.262 + 0.16 * (i + 1)
		b.anchor_bottom = b.anchor_top + 0.032
		$DialogPause.add_child(b)
		b.connect("pressed", self, "_on_tactics_pressed", [i])
		tactBtns.append(b)
	_refreshTactics()

func _humanTeam():
	return game.team1 if game != null else null

func _on_tactics_pressed(which):
	var t = _humanTeam()
	if t == null:
		return
	if which == 0:
		t.tactMentality = (t.tactMentality + 2) % 3 - 1
	elif which == 1:
		t.tactLine = (t.tactLine + 2) % 3 - 1
	else:
		t.tactPress = (t.tactPress + 2) % 3 - 1
	_refreshTactics()

func _refreshTactics():
	var t = _humanTeam()
	if t == null or tactBtns.size() < 2:
		return
	tactBtns[0].text = "MENTALITY:  " + TACT_NAMES[t.tactMentality + 1].to_upper()
	tactBtns[1].text = "DEF LINE:  " + LINE_NAMES[t.tactLine + 1].to_upper()
	if tactBtns.size() > 2:
		tactBtns[2].text = "PRESSING:  " + PRESS_NAMES[t.tactPress + 1].to_upper()

# Short on-screen flash when one of the new moves fires (FINESSE, DRAG BACK, ...).
var flashLabel = null
var flashUntil = 0
func _flash(text):
	if flashLabel == null:
		flashLabel = $goalscorer.duplicate(0)
		flashLabel.add_stylebox_override("normal", StyleBoxEmpty.new())
		flashLabel.anchor_left = 0.0
		flashLabel.anchor_right = 1.0
		flashLabel.anchor_top = 0.0
		flashLabel.anchor_bottom = 0.0
		flashLabel.margin_left = 0.0
		flashLabel.margin_right = 0.0
		flashLabel.margin_top = 500.0
		flashLabel.margin_bottom = 550.0
		flashLabel.align = 1
		flashLabel.modulate = Color(0.12, 0.96, 0.51, 1.0)
		add_child(flashLabel)
	flashLabel.text = text
	flashLabel.visible = true
	flashUntil = OS.get_ticks_msec() + 900

# Stamina bar for the player you control (bottom left, under the scoreboard).
var stamBack = null
var stamFill = null
func _updateStaminaBar():
	if stamBack == null:
		stamBack = ColorRect.new()
		stamBack.color = Color(0, 0, 0, 0.55)
		stamBack.rect_position = Vector2(92, 56)
		stamBack.rect_size = Vector2(196, 6)
		add_child(stamBack)
		stamFill = ColorRect.new()
		stamFill.rect_position = Vector2(1, 1)
		stamFill.rect_size = Vector2(194, 4)
		stamBack.add_child(stamFill)
	var t = _humanTeam()
	var p = t.cplayer if t != null else null
	if p == null or not is_instance_valid(p) or p.get("stamina") == null or not Global.gameOn or get_tree().paused:
		stamBack.visible = false
		return
	stamBack.visible = true
	var st = clamp(p.stamina, 0.0, 1.0)
	stamFill.rect_size.x = 194.0 * st
	stamFill.color = Color(0.12, 0.96, 0.51).linear_interpolate(Color(1.0, 0.75, 0.2), clamp((0.6 - st) * 2.5, 0, 1)).linear_interpolate(Color(0.95, 0.3, 0.25), clamp((0.3 - st) * 3.3, 0, 1))

var cornerBox = null
func _cornerHint(text, hint):
	if cornerBox == null:
		cornerBox = ColorRect.new()
		cornerBox.color = Color(0.055, 0.06, 0.078, 0.9)
		cornerBox.mouse_filter = Control.MOUSE_FILTER_IGNORE
		add_child(cornerBox)
		_fcPlace(cornerBox, 22, 62, 300, 50)
		_fcRect(cornerBox, 0, 0, 3, 50, FC_ACC)
		var a = _fcLabel(cornerBox, "", 14, 3, 280, 26, 20, FC_TXT)
		a.name = "A"
		var b = _fcLabel(cornerBox, "", 14, 26, 280, 20, 14, FC_ACC, Label.ALIGN_LEFT, false)
		b.name = "B"
	cornerBox.get_node("A").text = text
	cornerBox.get_node("B").text = hint
	cornerBox.visible = true

# "CONTAIN" badge, bottom left, shown for as long as you hold contain.
var containBox = null
var containUntil = 0
func _containOn():
	if containBox == null:
		containBox = ColorRect.new()
		containBox.color = Color(0.055, 0.06, 0.078, 0.9)
		containBox.mouse_filter = Control.MOUSE_FILTER_IGNORE
		add_child(containBox)
		_fcRect(containBox, 0, 0, 3, 34, FC_ACC)
		_fcLabel(containBox, "CONTAIN", 14, 2, 100, 30, 18, FC_TXT)
		_fcLabel(containBox, "jockeying the carrier", 112, 4, 170, 28, 13, FC_ACC, Label.ALIGN_LEFT, false)
	var vs = get_viewport_rect().size
	_fcPlace(containBox, 22, vs.y - 62, 290, 34)
	containBox.visible = true
	containUntil = OS.get_ticks_msec() + 150

func _process(_delta):
	if containBox != null and containBox.visible and OS.get_ticks_msec() > containUntil:
		containBox.visible = false
	if game != null:
		_updateStaminaBar()
		if cornerBox != null and cornerBox.visible and not (game.cornerOn and (game.state == game.gameState.CORNER or game.state == game.gameState.RESTARTFK)):
			cornerBox.visible = false
	if flashLabel != null and flashLabel.visible and OS.get_ticks_msec() > flashUntil:
		flashLabel.visible = false
	if Input.is_action_just_pressed("ui_cancel"):
			
			if game.state != game.gameState.WINNER and game.state != game.gameState.LAP:
				
				if not $DialogPause.visible:
					showDialog($DialogPause)
					_refreshTactics()
					_fcRefreshPause()
					PokiSDK.gameplayStop()
				
					if Global.isTutorial:
						$DialogPause / ButtonSubs.visible = false
						$DialogPause / SettingsButton.visible = false
					
					$DialogPause / ButtonResume.grab_focus()
					get_tree().paused = true
				else:
					_on_ButtonResume_pressed()
			else:
				
				_showFullTime(game.score, false, true)
	if doSubs:
		if Input.is_action_just_pressed("ui_cancel"):
			doSubs = false
			pickReplacement = false
			$goalscorer.visible = false
			game._cancelSub()
			return
		if canChange <= 0:
			if not pickReplacement:
				# Everyone on the pitch (but the keeper) can come off; everyone on the bench can go on.
				cplayer = pickPlayer(1, Global.squad - 1, cplayer)
			else:
				splayer = pickPlayer(Global.squad, 11, splayer)
			
		canChange -= 1
		if Input.is_action_just_pressed("ui_accept") or Input.is_action_just_pressed("p1_pass"):
			
			if not pickReplacement:
				pickReplacement = true
				canChange = 30
				cplayerS = pnames[cplayer] + " <<<< "
				# Start on the first bench player: slot 7 is a starter in 8v8 and 9v9.
				splayer = Global.squad
				last = splayer
				game._pickSub(splayer)
				$goalscorer.text = cplayerS + pnames[splayer]
				$goalscorer.visible = true
	
			elif canChange < 0:
				game._setSub(cplayer, splayer, 1)
				canChange = 30
				
				
				get_tree().paused = false
				$goalscorer.visible = false
				doSubs = false
				pickReplacement = false
	

func _swapPNames():
	var tmp = pnames[cplayer]
	pnames[cplayer] = pnames[splayer]
	pnames[splayer] = tmp



func pickPlayer( var mi, var ma, var cur):
	
	var curr = cur
	var dx = Input.get_joy_axis(0, 0)
	if Global.touchPad.isActive():
		dx += Global.touchPad.get_force().x
	if Input.is_action_just_pressed("p1_right") or Input.is_action_just_pressed("ui_right"):
		dx += 1
	elif Input.is_action_just_pressed("p1_left") or Input.is_action_just_pressed("ui_left"):
		dx -= 1
	
	if dx > 0.2:
		curr += 1
		if curr > ma:
			curr = mi
	elif dx < - 0.2:
		curr = curr - 1
		if curr < mi:
			curr = ma
	if curr != last:
		var canSub = game._pickSub(curr)
		if canSub:
			$goalscorer.text = cplayerS + pnames[curr]
			$goalscorer.visible = true
		canChange = 30
		last = curr
	return curr
	
	
func showDialog( var d):
	tween.interpolate_property(d, "rect_scale", Vector2(0.9, 0.9), Vector2(1, 1), 0.66, Tween.TRANS_ELASTIC, Tween.EASE_OUT)
	tween.start()
	d.visible = true
	$Control.visible = false
	$ViewportContainer.visible = false
func hideDialog( var d):
	tween.interpolate_property(d, "rect_scale", Vector2(1.0, 1.0), Vector2(0.6, 0.6), 0.66, Tween.TRANS_BACK, Tween.EASE_OUT_IN)
	tween.start()
	yield(tween, "tween_completed")
	d.visible = false
	if OS.has_touchscreen_ui_hint():
		$Control.visible = true
	$ViewportContainer.visible = true
	
func _initializeHud():
		
	pnames.clear()
	var col = team1_col
	$Team1.text = Global.t1.shortname
	$Team2.text = Global.t2.shortname
	pnames.append(Global.t1.player0.name)
	pnames.append(Global.t1.player1.name)
	pnames.append(Global.t1.player2.name)
	pnames.append(Global.t1.player3.name)
	pnames.append(Global.t1.player4.name)
	pnames.append(Global.t1.player5.name)
	pnames.append(Global.t1.player6.name)
	pnames.append(Global.t1.player7.name)
	pnames.append(Global.t1.player8.name)
	pnames.append(Global.t1.player9.name)
	pnames.append(Global.t1.player10.name)
	pnames.append(Global.t1.player11.name)
	
	pnames.append(Global.t2.player0.name)
	pnames.append(Global.t2.player1.name)
	pnames.append(Global.t2.player2.name)
	pnames.append(Global.t2.player3.name)
	pnames.append(Global.t2.player4.name)
	pnames.append(Global.t2.player5.name)
	pnames.append(Global.t2.player6.name)
	pnames.append(Global.t2.player7.name)
	pnames.append(Global.t2.player8.name)
	pnames.append(Global.t2.player9.name)
	pnames.append(Global.t2.player10.name)
	pnames.append(Global.t2.player11.name)
	
	for i in range(0, 2 * Global.squad):
		
		map.append($Map / P0.duplicate())
		$Map.add_child(map[i])
		map[i].modulate = col
		if (i > Global.squad - 2):
			col = team2_col
	if Global.tournament and Global.tournament.leg == 2:
		setAggregateScore()
func _clearTrans():
	$Transition.visible = false
func _goTrans():
	
	$Transition.visible = true
	$Transition._wipeOff()
	yield($Transition.tween, "tween_completed")
	_clearTrans()
	
func _setState( var id, var team, var state, var teamstate):
	
	if team == 1:
		if id == 0:
			team1[id].text = (str(id) + ":" + kstate[state])
		
		else:
			team1[id].text = (str(id) + ":" + pstate[state])
		$Debug / team1state.text = teamState[teamstate]
	else:
		if id == 0:
			team2[id].text = kstate[state]
		else:
			team2[id].text = pstate[state]
			
		$Debug / team2state.text = teamState[teamstate]
		

func _updateMap(tid, id, pos):
	if id > Global.squad - 1:
		return
	var upid = tid * Global.squad + id
	map[upid].position.x = range_lerp(pos.x, - 145 * Global.ps, 145 * Global.ps, 0, 512)
	map[upid].position.y = range_lerp(pos.z, - 100 * Global.ps, 100 * Global.ps, 0, 363)
	
func _updateMapBall(pos):
	mapball.position.x = range_lerp(pos.x, - 145 * Global.ps, 145 * Global.ps, 0, 512)
	mapball.position.y = range_lerp(pos.z, - 100 * Global.ps, 100 * Global.ps, 0, 363)

func _updateTime(mins, secs):
	$GameTime.text = "%02d:%02d" % [mins, secs]
# Match clock 0-45 / 45-90 (Game._showClock), with the added-time board (+N) beside it.
func _updateClock(mins, secs, added):
	$GameTime.text = "%02d:%02d" % [mins, secs]
	var a = get_node_or_null("FCAdded")
	if a != null:
		a.visible = added > 0
		if added > 0:
			a.get_node("L").text = "+" + str(added)
func _checkGoal( var ball, var scorer):
	var bp = ball.translation
	var sp = scorer.translation
	var gp = scorer.myGoal
	var txt = Global.ll.commentary[0]
	var rt = rand_range(0, 1)
	
	if abs(bp.z) > 6.5 and abs(bp.y) > 12:
		txt = Global.ll.commentary[1]
	elif game.shottype == 1:
		if rt < 0.25:
			txt = Global.ll.commentary[2]
		elif rt < 0.5:
			txt = Global.ll.commentary[3]
		elif rt < 0.75:
			txt = Global.ll.commentary[4]
		else:
			txt = Global.ll.commentary[5]
	elif game.shottype == 2:
		txt = Global.ll.spcommentary[int(rand_range(0, 6))]
	elif game.shottype == 3:
		txt = Global.ll.headcommentary[int(rand_range(0, 4))]
	elif game.shottype == 4:
		txt = Global.ll.headcommentary[5]
	elif game.shottype == 7:
		txt = Global.ll.deflcommentary[int(rand_range(0, 6))]
	elif game.shottype == 6:
		txt = Global.ll.deflcommentary[int(rand_range(0, 6))]
	
	elif ((gp - sp).length() > 100):
		txt = Global.ll.longcommentary[1]
	elif ((gp - sp).length() > 80):
		txt = Global.ll.longcommentary[0]
	elif ((ball.linear_velocity).length() > 110 * Global.SHOT_SPEED):
		if rt < 0.25:
			txt = Global.ll.longcommentary[2]
		elif rt < 0.5:
			txt = Global.ll.longcommentary[3]
		elif rt < 0.75:
			txt = Global.ll.longcommentary[4]
		else:
			txt = Global.ll.longcommentary[5]
	$AnimationPlayer / Exclaim.text = txt
	

	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")
func _tutorial():
	$AnimationPlayer / Exclaim.text = Global.ll.menus[6]
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")
func _substitution():
	$AnimationPlayer / Exclaim.text = "substitution"
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")
	
func _injuryTime():
	
	$AnimationPlayer / Exclaim.text = Global.ll.ingame[11]
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")

func _showTeams():
	$AnimationPlayer / Exclaim.text = (Global.t1.teamname) + " vs " + (Global.t2.teamname)
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")
	
func _penaltyShootout():
	$AnimationPlayer / Exclaim.text = Global.ll.ingame[9]
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")
	$PenaltiesUI._initShootout()
	$PenaltiesUI.visible = true
	
func _updateShootout( var r, var scored):
	
	var t = 0
	var ro = (r) / 2
	if r % 2 == 1:
		t = 1
		ro = r / 2
	
	$PenaltiesUI._setIcon(t, ro, scored)
func _checkScores():
	return $PenaltiesUI._checkScores()
func _getFinalScore():
	return $PenaltiesUI._getFinalScore()

func _suddenDeath():
	$PenaltiesUI._suddenDeath()
	$AnimationPlayer / Exclaim.text = Global.ll.ingame[10]
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer.play("WipeOnOff")

func _yellowCard():
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer / Exclaim.text = Global.ll.ingame[4]
	$AnimationPlayer.play("WipeOnOff")
func _redCard():
	$AnimationPlayer / Exclaim.visible = true
	$AnimationPlayer / Exclaim.text = Global.ll.ingame[5]
	$AnimationPlayer.play("WipeOnOff")

func _hideExclaim():
	$AnimationPlayer / Exclaim.visible = false



func _showHalfTime():
	$Dialog / T1.text = Global.t1.teamname
	$Dialog / T2.text = Global.t2.teamname
	$Dialog / TS1.text = str(game.score[0])
	$Dialog / TS2.text = str(game.score[1])
	PokiSDK.gameplayStop()
	for s in game.t1scorer:
		$Dialog / t1scorer.text += pnames[s] + "  "
		
	for s2 in game.t2scorer:
		$Dialog / t2scorer.text += pnames[12 + s2] + "  "
		
	
	_fcHalfTime()
	showDialog($Dialog)
	$Dialog / TextureButton.grab_focus()

func _showFullTime( var sc, var t1AI, var wonCup):
	$PenaltiesUI.visible = false
	
	$DialogLarge / T1.text = Global.t1.teamname
	$DialogLarge / T2.text = Global.t2.teamname
	$DialogLarge / Score.text = (str(sc.x) + ":" + str(sc.y))
	PokiSDK.gameplayStop()
	_fcFullTime()
	showDialog($DialogLarge)
	$DialogLarge / exit.grab_focus()
	
	
	if ( not t1AI and sc[0] > sc[1]) or (t1AI and sc[1] > sc[0]):
		canPressButton = false
		var ut = Global._unlockTeam(wonCup)
		if ut != "false":
			tryRewarded = true
			
			$UnlockDialog / Label.text = Global.ll.unlockteam
			$UnlockDialog / Label2.text = ut
			$UnlockDialog / Label3.text = Global.ll.unlockask
			$UnlockDialog.visible = true
			$UnlockDialog / ButtonOK.grab_focus()
		else:
			canPressButton = true
		
		
		
func _hideFullTime():
	hideDialog($DialogLarge)
	
func _showScorer( var t1s, var id, var assist = -1):
	var i = id
	if not t1s:
		i += 12
	$goalscorer.text = Global.ll.ingame[6].trim_suffix(":").strip_edges().capitalize() + "  " + str(pnames[i]).to_upper()
	if assist >= 0:
		$goalscorer.text += "\nAssist: " + pnames[assist if t1s else assist + 12]
	$goalscorer.visible = true
func _hideScorer():
	$goalscorer.visible = false
	
func _showFouler( var t1s, var id):
	var i = id
	if not t1s:
		i += 12
	$goalscorer.text = Global.ll.ingame[7] + pnames[i]
	$goalscorer.visible = true
func _penalty():
	$goalscorer.text = Global.ll.ingame[2]
	$goalscorer.visible = true
func _foul():
	$goalscorer.text = Global.ll.ingame[8]
	$goalscorer.visible = true

func _offside():
	$goalscorer.text = "offside"
	$goalscorer.visible = true

func _throwin():
	$goalscorer.text = Global.ll.ingame[3]
	$goalscorer.visible = true
func _goalkick():
	$goalscorer.text = Global.ll.ingame[0]
	$goalscorer.visible = true
func _corner():
	$goalscorer.text = Global.ll.ingame[1]
	$goalscorer.visible = true

	
	
func _on_Button_pressed():
	
	
	var cbreak = false
	if Global.gameLength > 60:
		cbreak = true
		Global.adsource = Global.adfrom.HALFTIME
		cbreak = PokiSDK.commercialBreak()
		
	if not cbreak:
		print("can't do commercial")
		hideDialog($Dialog)
		$Dialog / TextureButton.grab_focus()
		get_parent()._secondHalf()
		PokiSDK.gameplayStart()

func _adDone():
	if Global.adsource == Global.adfrom.HALFTIME:
		hideDialog($Dialog)
		$Dialog / TextureButton.grab_focus()
		get_parent()._secondHalf()
		PokiSDK.gameplayStart()
func _setCPlayer( var t, var id):
	if t == 1:
		$T1Player.text = pnames[id]
	else:
		$T2Player.text = pnames[id + 12]
		

func _on_exit_pressed():
	
	if not canPressButton:
		return
		
	Global.stats._saveStats()
	
	_goTrans()
	yield($Transition / Tween, "tween_completed")
	if Global.tournament == null:
		var _foo = get_tree().change_scene("res://Scenes/Menu.tscn")
	else:
		
		if Global.tType != 7:
			Global.tournament._gamePlayed(game.score)
		if Global.tType == 7:
			var _foo = get_tree().change_scene("res://Scenes/CareerViewer.tscn")
		elif Global.tType == 0:
			var _foo = get_tree().change_scene("res://Scenes/CupViewer.tscn")
		elif Global.tType == 1:
			var _foo = get_tree().change_scene("res://Scenes/LeagueViewer.tscn")
		elif Global.tType == 6:
			var _foo = get_tree().change_scene("res://Scenes/UCLViewer.tscn")
		else:
			if Global.tournament.knockoutStage:
				var _foo = get_tree().change_scene("res://Scenes/CupViewer.tscn")
			else:
				var _foo = get_tree().change_scene("res://Scenes/WCViewer.tscn")
	
func _on_replay_pressed():
	
	if not canPressButton:
		return
	canPressButton = false
	
	_goTrans()
	yield($Transition / Tween, "tween_completed")
	
	game._shushCrowd()
	var cbreak = PokiSDK.rewardedBreak()
	if not cbreak:
		canPressButton = true
		print("can't do commercial")
		
		
func _on_teams_pressed():
	
	_goTrans()
	yield($Transition / Tween, "tween_completed")
	var _foo = get_tree().change_scene("res://Scenes/TeamSelect.tscn")


func _on_ButtonExit_pressed():
	
	if canPressButton:
		hideDialog($DialogPause)
		Engine.set_time_scale(1.0)
	
		get_tree().paused = false
		_goTrans()
		yield($Transition / Tween, "tween_completed")
		var _foo = get_tree().change_scene("res://Scenes/Menu.tscn")


func _on_ButtonResume_pressed():
	
	
	hideDialog($DialogPause)
	PokiSDK.gameplayStart()
	get_tree().paused = false



func _on_ButtonWish_pressed():
	
	var _succss = OS.shell_open("https://store.steampowered.com/app/1705130/Super_Liquid_Soccer/")


func _on_ButtonItch_pressed():
	
	var _succss = OS.shell_open("https://punyrobot.itch.io/superliquidsoccer")



func _on_ButtonSubs_pressed():
	hideDialog($DialogPause)
	game._doSubs()
	cplayerS = ""
	
	
	last = cplayer
	$goalscorer.text = "<left> <right> to choose player"
	$goalscorer.visible = true
	doSubs = true
	
func _setMap( var mtype):
	if mtype == 0:
		$Map.rect_position = Vector2(429, 425)
		$Map.rect_rotation = 0
	else:
		$Map.rect_position = Vector2(220, 410)
		$Map.rect_rotation = 90
		


func _on_SettingsButton_pressed():
	_updateCamUI()
	showDialog($DialogSettings)
	hideDialog($DialogPause)
	$DialogSettings / OkButton.grab_focus()
func _on_OkButton_pressed():
	hideDialog($DialogSettings)
	showDialog($DialogPause)
	Global._saveConfig()

func _on_HSlider_value_changed(value):
	
	game.mainCam.fov = value
	game.mainCam.mfov = value
	$DialogSettings / CamFovValue.text = str(value)
	match Global.camtype:
		0:
			Global.config.set_value("gfx", "camfov", value)
		1:
			Global.config.set_value("gfx", "camUDfov", value)
		2:
			Global.config.set_value("gfx", "camLRfov", value)

func _on_HeightSlider_value_changed(value):
	game.mainCam.translation.y = value
	$DialogSettings / CamHeightValue.text = str(value)
	match Global.camtype:
		0:
			Global.config.set_value("gfx", "camheight", value)
		1:
			Global.config.set_value("gfx", "camUDheight", value)
		2:
			Global.config.set_value("gfx", "camLRheight", value)


func _on_TiltSlider_value_changed(value):
	game.mainCam.rotation_degrees.x = value
	$DialogSettings / CamTiltValue.text = str(value)
	match Global.camtype:
		0:
			Global.config.set_value("gfx", "camtilt", value)
		1:
			Global.config.set_value("gfx", "camUDtilt", value)
		2:
			Global.config.set_value("gfx", "camLRtilt", value)


func _on_CamButton_item_selected(index):
	if Global.elevenMode and Global.ELEVEN_CUSTOM_CAMERAS:
		Global.config.set_value("gfx", "elevenview", index)
		game.mainCam._setupCamera()
		_updateCamUI()
		return
	match index:
		0:
			_setMap(0)
		1:
			_setMap(1)
		2:
			_setMap(0)
	Global.config.set_value("gfx", "camtype", index)
	game._setCam(index)
	
	_updateCamUI()

func _on_OffsetSlider_value_changed(value):
	
	match Global.camtype:
		0:
			game.mainCam.zoffset = value
			Global.config.set_value("gfx", "camoffset", value)
		1:
			game.mainCam.xoffset = value
			Global.config.set_value("gfx", "camUDoffset", value)
		2:
			game.mainCam.zoffset = value
			Global.config.set_value("gfx", "camLRoffset", value)
			
	game.mainCam._updateCam(0.1)
	$DialogSettings / CamOffsetValue.text = str(value)


func _on_DOFSlider_value_changed(value):
	game.worldEnv.dof_blur_far_distance = value
	$DialogSettings / CamDOFValue.text = str(value)
	match Global.camtype:
		0:
			Global.config.set_value("gfx", "camdof", value)
		1:
			Global.config.set_value("gfx", "camUDdof", value)
		2:
			Global.config.set_value("gfx", "camLRdof", value)

func _on_ResetButton_pressed():
	
	match Global.camtype:
		0:
			$DialogSettings / CamDOFValue.text = str(90)
			$DialogSettings / DOFSlider.value = 90
			Global.config.set_value("gfx", "camfov", 45)
			Global.config.set_value("gfx", "camheight", 75)
			Global.config.set_value("gfx", "camtilt", - 48)
			Global.config.set_value("gfx", "camoffset", 70)
			
		1:
			$DialogSettings / CamDOFValue.text = str(90)
			$DialogSettings / DOFSlider.value = 90
			Global.config.set_value("gfx", "camUDfov", 50)
			Global.config.set_value("gfx", "camUDheight", 90)
			Global.config.set_value("gfx", "camUDtilt", - 65)
			Global.config.set_value("gfx", "camUDoffset", 70)
			
		2:
			$DialogSettings / CamDOFValue.text = str(90)
			$DialogSettings / DOFSlider.value = 90
			$DialogSettings / OffsetSlider.value = 70
			Global.config.set_value("gfx", "camLRfov", 60)
			Global.config.set_value("gfx", "camLRheight", 80)
			Global.config.set_value("gfx", "camLRtilt", - 80)
			Global.config.set_value("gfx", "camLRoffset", 70)
	_updateCamUI()

func _updateCamUI():
	match Global.config.get_value("gfx", "camtype"):
		0:
			$DialogSettings / OffsetSlider.value = Global.config.get_value("gfx", "camoffset")
			$DialogSettings / CamOffsetValue.text = str(Global.config.get_value("gfx", "camoffset"))
			$DialogSettings / TiltSlider.value = Global.config.get_value("gfx", "camtilt")
			$DialogSettings / CamTiltValue.text = str(Global.config.get_value("gfx", "camtilt"))
			$DialogSettings / HeightSlider.value = Global.config.get_value("gfx", "camheight")
			$DialogSettings / CamHeightValue.text = str(Global.config.get_value("gfx", "camheight"))
			$DialogSettings / HSlider.value = Global.config.get_value("gfx", "camfov")
			$DialogSettings / CamFovValue.text = str(Global.config.get_value("gfx", "camfov"))
			$DialogSettings / CamDOFValue.text = str(Global.config.get_value("gfx", "camdof"))
			$DialogSettings / DOFSlider.value = Global.config.get_value("gfx", "camdof")
			
		1:
			$DialogSettings / OffsetSlider.value = Global.config.get_value("gfx", "camUDoffset")
			$DialogSettings / CamOffsetValue.text = str(Global.config.get_value("gfx", "camUDoffset"))
			$DialogSettings / TiltSlider.value = Global.config.get_value("gfx", "camUDtilt")
			$DialogSettings / CamTiltValue.text = str(Global.config.get_value("gfx", "camUDtilt"))
			$DialogSettings / HeightSlider.value = Global.config.get_value("gfx", "camUDheight")
			$DialogSettings / CamHeightValue.text = str(Global.config.get_value("gfx", "camUDheight"))
			$DialogSettings / HSlider.value = Global.config.get_value("gfx", "camUDfov")
			$DialogSettings / CamFovValue.text = str(Global.config.get_value("gfx", "camUDfov"))
			$DialogSettings / CamDOFValue.text = str(Global.config.get_value("gfx", "camUDdof"))
			$DialogSettings / DOFSlider.value = Global.config.get_value("gfx", "camUDdof")
			
		2:
			$DialogSettings / OffsetSlider.value = Global.config.get_value("gfx", "camLRoffset")
			$DialogSettings / CamOffsetValue.text = str(Global.config.get_value("gfx", "camLRoffset"))
			$DialogSettings / TiltSlider.value = Global.config.get_value("gfx", "camLRtilt")
			$DialogSettings / CamTiltValue.text = str(Global.config.get_value("gfx", "camLRtilt"))
			$DialogSettings / HeightSlider.value = Global.config.get_value("gfx", "camLRheight")
			$DialogSettings / CamHeightValue.text = str(Global.config.get_value("gfx", "camLRheight"))
			$DialogSettings / HSlider.value = Global.config.get_value("gfx", "camLRfov")
			$DialogSettings / CamFovValue.text = str(Global.config.get_value("gfx", "camLRfov"))
			$DialogSettings / CamDOFValue.text = str(Global.config.get_value("gfx", "camLRdof"))
			$DialogSettings / DOFSlider.value = Global.config.get_value("gfx", "camLRdof")
	$DialogSettings / CamButton.selected = Global.config.get_value("gfx", "elevenview", 0) if (Global.elevenMode and Global.ELEVEN_CUSTOM_CAMERAS) else Global.config.get_value("gfx", "camtype")


func _showReplay():
	$ReplayLabel.visible = true
func _hideReplay():
	$ReplayLabel.visible = false
	$goalscorer.visible = false
	
func _pressToRestart():
	
	$goalscorer.text = bpass + " or " + bchip + Global.ll.toplay
	$goalscorer.visible = true
func _pressToRestartFK():
	$goalscorer.text = bpass + "," + bchip + "," + bshoot + Global.ll.toplay
	$goalscorer.visible = true
func _pressToRestartThrow():
	$goalscorer.text = bpass + Global.ll.toplay
	$goalscorer.visible = true
func _pressToRestartPen():
	$goalscorer.text = bshoot + Global.ll.toplay
	$goalscorer.visible = true
func _pressToRestartPenDefend():
	if Global.isTouch:
		$goalscorer.text = "move (joystick)  to save"
	else:
		$goalscorer.text = "hold <" + Global.udlr + "> to save"
	$goalscorer.visible = true

func _pressToQuit():
	$goalscorer.text = bpass + Global.ll.toexit
	$goalscorer.visible = true
func setupPauseControls():
	$DialogPause / Control / Label.text = ""
	for i in range(0, 9):
		$DialogPause / Control / Label.text += Global.ll.controls[i] + " :\n"
	$DialogPause / Control / Controls.text = "<" + OS.get_scancode_string(Global.udlrk[0]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.udlrk[1]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.udlrk[2]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.udlrk[3]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.buttsk[0]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.buttsk[1]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.buttsk[2]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.buttsk[3]) + ">\n"
	$DialogPause / Control / Controls.text += "<" + OS.get_scancode_string(Global.shoulderk[2]) + ">\n"

func _pressToExit():
	$goalscorer.text = "<esc> (Pause) " + Global.ll.toexit
	$goalscorer.visible = true
	
func _lostFocus():
	$goalscorer.text = Global.ll.lostfocus
	$goalscorer.visible = true
func _gotFocus():
	$goalscorer.visible = false
func _notification(what):
	if what == MainLoop.NOTIFICATION_WM_FOCUS_OUT:
		_lostFocus()
	elif what == MainLoop.NOTIFICATION_WM_FOCUS_IN:
		_gotFocus()
func _showReplayButton():
	$DialogLarge / replay.visible = true

func _unlockRewarded( var doit):
	canPressButton = true
	if doit:
		var t = Global._unlockTeam(true)
		if t != "false":
			$UnlockDialog / Label.text = Global.ll.unlockteam
			$UnlockDialog / Label2.text = t
			$UnlockDialog / Label3.text = ""
			$UnlockDialog.visible = true
			
func _on_UnlockDialog_confirmed():
	
	
	
	$UnlockDialog.visible = false
	if tryRewarded:
		game._shushCrowd()
		canPressButton = false
		Global.isUnlocking = true
		if PokiSDK.isAdBlocked():
			canPressButton = true
		if not PokiSDK.rewardedBreak():
			canPressButton = true
		tryRewarded = false
	else:
		canPressButton = true
	
func _unlockUI():
	canPressButton = true
	
func _on_ButtonOK_pressed():
	_on_UnlockDialog_confirmed()
	$DialogLarge / exit.grab_focus()
	

func _on_ButtonCancel_pressed():
	if canPressButton:
		$UnlockDialog.visible = false
		canPressButton = true
		$DialogLarge / exit.grab_focus()
	
func setAggregateScore():
	$Aggregate.text = "(" + str(game.score[0] + Global.tournament.aggscore.y) + "-" + str(game.score[1] + Global.tournament.aggscore.x) + ")"
func _setScore( var x, var y):
	$Score1.set_text(str(x))
	$Score2.set_text(str(y))
	if Global.tournament and Global.tournament.leg == 2:
		setAggregateScore()

# --- 11v11 broadcast-style scoreboard ------------------------------------------------
# Icon box | white clock box | navy bar: HOME  0 | 0  AWAY | white end cap.
# Only restyles the existing labels; scoring and timer logic are unchanged.
func _sbRect(pos, size, col):
	var r = ColorRect.new()
	r.rect_position = pos
	r.rect_size = size
	r.color = col
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(r)
	move_child(r, 0)
	return r

func _sbPlace(node, pos, size, col, al):
	node.rect_position = pos
	node.rect_size = size
	node.add_color_override("font_color", col)
	node.align = al
	node.valign = Label.VALIGN_CENTER

func _broadcastScoreboard():
	var y = 22.0
	var h = 36.0
	var navy = Color(0.05, 0.09, 0.45)
	var blue = Color(0.08, 0.25, 0.85)
	var white = Color(0.97, 0.97, 0.97)
	_sbRect(Vector2(410, y), Vector2(6, h), white)
	_sbRect(Vector2(152, y), Vector2(258, h), navy)
	_sbRect(Vector2(264, y + 7), Vector2(2, h - 14), Color(1, 1, 1, 0.6))
	_sbRect(Vector2(58, y), Vector2(94, h), white)
	_sbRect(Vector2(20, y), Vector2(38, h), blue)
	var ball = Label.new()
	ball.text = "o"
	_sbPlace(ball, Vector2(20, y), Vector2(38, h), white, Label.ALIGN_CENTER)
	ball.add_font_override("font", $GameTime.get_font("font"))
	add_child(ball)
	_sbPlace($GameTime, Vector2(58, y), Vector2(94, h), navy, Label.ALIGN_CENTER)
	_sbPlace($Team1, Vector2(160, y), Vector2(66, h), white, Label.ALIGN_CENTER)
	_sbPlace($Score1, Vector2(232, y), Vector2(28, h), white, Label.ALIGN_CENTER)
	_sbPlace($Score2, Vector2(270, y), Vector2(28, h), white, Label.ALIGN_CENTER)
	_sbPlace($Team2, Vector2(304, y), Vector2(100, h), white, Label.ALIGN_CENTER)
	# team colour strips at each end of the bar
	$Team1Col.rect_position = Vector2(152, y)
	$Team1Col.rect_size = Vector2(5, h)
	$Team1Col.expand = true
	$Team2Col.rect_position = Vector2(405, y)
	$Team2Col.rect_size = Vector2(5, h)
	$Team2Col.expand = true

# =====================================================================================
# FC-style presentation: scoreboard, pause menu with match facts, half-time and full-time
# summaries with player ratings and man of the match.
const FC_ACC = Color(0.12, 0.96, 0.51, 1)
const FC_TXT = Color(0.96, 0.97, 1, 1)
const FC_DIM = Color(0.62, 0.65, 0.7, 1)
const FC_DARK = Color(0.043, 0.047, 0.063, 1)
const FC_PANEL = Color(0.094, 0.106, 0.133, 0.94)
var FCM = preload("res://Scenes/Menu.gd")
const FCUI = preload("res://Scenes/FCUI.gd")

func _fcPlace(n, x, y, w, h):
	n.anchor_left = 0; n.anchor_right = 0; n.anchor_top = 0; n.anchor_bottom = 0
	n.rect_scale = Vector2(1, 1)
	n.rect_position = Vector2(x, y)
	n.rect_size = Vector2(w, h)

func _fcLabel(parent, text, x, y, w, h, size, col, al = Label.ALIGN_LEFT, heavy = true):
	var l = Label.new()
	l.text = text
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.add_font_override("font", FCM.fcFont(size, heavy))
	l.add_color_override("font_color", col)
	l.align = al
	l.valign = Label.VALIGN_CENTER
	l.clip_text = true
	parent.add_child(l)
	_fcPlace(l, x, y, w, h)
	return l

func _fcRect(parent, x, y, w, h, col):
	var r = ColorRect.new()
	r.color = col
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(r)
	_fcPlace(r, x, y, w, h)
	return r

func _fcCol(i):
	var c = $Team1Col.modulate if i == 0 else $Team2Col.modulate
	c.a = 1.0
	return c

# --- scoreboard --------------------------------------------------------------------
func _fcScoreboard():
	var x = 22.0
	var y = 18.0
	var h = 34.0
	# each _sbRect goes to the back, so create them front to back
	_sbRect(Vector2(x + 167, y + 10), Vector2(2, h - 20), Color(0.043, 0.047, 0.063, 0.35))
	_sbRect(Vector2(x, y), Vector2(70, 2), FC_ACC)
	_sbRect(Vector2(x + 136, y + 3), Vector2(64, h - 6), Color(0.97, 0.98, 1, 1))
	_sbRect(Vector2(x + 70, y), Vector2(196, h), Color(0.094, 0.106, 0.133, 0.92))
	_sbRect(Vector2(x, y), Vector2(70, h), Color(0.02, 0.022, 0.03, 0.92))
	var f = FCM.fcFont(22)
	for n in [$GameTime, $Team1, $Team2, $Score1, $Score2]:
		n.add_font_override("font", f)
	_sbPlace($GameTime, Vector2(x, y + 1), Vector2(70, h), FC_TXT, Label.ALIGN_CENTER)
	_sbPlace($Team1, Vector2(x + 74, y), Vector2(58, h), FC_TXT, Label.ALIGN_CENTER)
	_sbPlace($Score1, Vector2(x + 138, y), Vector2(28, h), FC_DARK, Label.ALIGN_CENTER)
	_sbPlace($Score2, Vector2(x + 170, y), Vector2(28, h), FC_DARK, Label.ALIGN_CENTER)
	_sbPlace($Team2, Vector2(x + 204, y), Vector2(58, h), FC_TXT, Label.ALIGN_CENTER)
	var ad = ColorRect.new()
	ad.name = "FCAdded"
	ad.color = FC_ACC
	ad.rect_position = Vector2(x + 266, y)
	ad.rect_size = Vector2(38, h)
	ad.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ad.visible = false
	var al = Label.new()
	al.name = "L"
	al.add_font_override("font", f)
	al.add_color_override("font_color", FC_DARK)
	al.align = Label.ALIGN_CENTER
	al.valign = Label.VALIGN_CENTER
	al.rect_size = Vector2(38, h)
	ad.add_child(al)
	add_child(ad)
	$Team1Col.rect_position = Vector2(x + 78, y + h - 5)
	$Team1Col.rect_size = Vector2(50, 3)
	$Team1Col.expand = true
	$Team2Col.rect_position = Vector2(x + 208, y + h - 5)
	$Team2Col.rect_size = Vector2(50, 3)
	$Team2Col.expand = true
	$Aggregate.anchor_left = 0; $Aggregate.anchor_right = 0; $Aggregate.anchor_top = 0; $Aggregate.anchor_bottom = 0
	$Aggregate.rect_position = Vector2(x + 70, y + h + 2)
	$Aggregate.rect_size = Vector2(196, 22)
	$Aggregate.add_font_override("font", FCM.fcFont(16, false))
	# Messages sit in a compact banner under the scoreboard line.
	$goalscorer.add_font_override("font", FCM.fcFont(24))
	$goalscorer.add_color_override("font_color", FC_TXT)
	$goalscorer.valign = Label.VALIGN_CENTER
	var ban = FCUI.box(Color(0.02, 0.022, 0.03, 0.82), 0, FC_ACC, 4)
	ban.border_width_left = 4
	$goalscorer.add_stylebox_override("normal", ban)
	_fcPlace($goalscorer, 290, 84, 451, 44)
	$AnimationPlayer / Exclaim.add_font_override("font", FCM.fcFont(44))
	$AnimationPlayer / Exclaim.add_color_override("font_color_shadow", Color(0, 0, 0, 0.5))
	_fcCameraDialog()

# --- camera settings (opened from the pause menu) ------------------------------------
func _fcCameraDialog():
	var d = $DialogSettings
	_fcPlace(d, 181, 70, 669, 430)
	d.rect_pivot_offset = Vector2(334, 215)
	d.self_modulate = Color(1, 1, 1, 1)
	d.color = Color(0.055, 0.06, 0.078, 0.97)
	_fcRect(d, 0, 0, 669, 3, FC_ACC)
	FCUI.text($DialogSettings / Title, 28, FC_TXT)
	_fcPlace($DialogSettings / Title, 32, 14, 400, 44)
	$DialogSettings / Title.text = "CAMERA"
	var rows = [["CamLabel", "View", "CamButton", ""], ["CamFovLabel", "Field of view", "HSlider", "CamFovValue"],
		["CamFovLabel2", "Height", "HeightSlider", "CamHeightValue"], ["CamFovLabel3", "Tilt", "TiltSlider", "CamTiltValue"],
		["CamFovLabel4", "Offset", "OffsetSlider", "CamOffsetValue"], ["CamFovLabel5", "Background blur", "DOFSlider", "CamDOFValue"]]
	for i in range(rows.size()):
		var r = rows[i]
		var y = 72 + i * 48
		var l = d.get_node(r[0])
		l.text = r[1]
		FCUI.text(l, 20, FC_DIM, Label.ALIGN_LEFT, false)
		_fcPlace(l, 32, y, 200, 40)
		var c = d.get_node(r[2])
		if r[3] == "":
			_fcPlace(c, 250, y + 2, 387, 36)
			FCUI.button(c, "ghost", 18)
		else:
			c.tick_count = 0
			_fcPlace(c, 250, y + 10, 310, 20)
			FCUI.text(d.get_node(r[3]), 20, FC_TXT, Label.ALIGN_RIGHT)
			_fcPlace(d.get_node(r[3]), 570, y, 67, 40)
	_fcPlace($DialogSettings / OkButton, 437, 372, 200, 40)
	$DialogSettings / OkButton.text = "Done"
	FCUI.button($DialogSettings / OkButton, "primary", 20)
	_fcPlace($DialogSettings / ResetButton, 32, 372, 200, 40)
	$DialogSettings / ResetButton.text = "Reset to default"
	FCUI.button($DialogSettings / ResetButton, "ghost", 18)

# --- match facts block -------------------------------------------------------------
func _fcFacts(parent, x, y, w, rowH, which = null):
	var old = parent.get_node_or_null("FCFacts")
	if old != null:
		old.free()
	var box = Control.new()
	box.name = "FCFacts"
	box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(box)
	_fcPlace(box, x, y, w, rowH * 13)
	var rows = Global.ms.rows()
	var c1 = _fcCol(0)
	var c2 = _fcCol(1)
	var i = 0
	for r in rows:
		if which != null and not which.has(r[0]):
			continue
		var ry = i * rowH
		_fcLabel(box, r[1], 0, ry, 70, rowH - 8, 20, FC_TXT, Label.ALIGN_LEFT)
		_fcLabel(box, r[0].to_upper(), 70, ry, w - 140, rowH - 8, 15, FC_DIM, Label.ALIGN_CENTER, false)
		_fcLabel(box, r[2], w - 70, ry, 70, rowH - 8, 20, FC_TXT, Label.ALIGN_RIGHT)
		var a = float(r[3])
		var b = float(r[4])
		var tot = a + b
		var share = 0.5 if tot <= 0.0 else a / tot
		var bw = w
		_fcRect(box, 0, ry + rowH - 7, bw, 3, Color(1, 1, 1, 0.08))
		if tot > 0.0:
			_fcRect(box, 0, ry + rowH - 7, bw * share - 2, 3, c1)
			_fcRect(box, bw * share + 2, ry + rowH - 7, bw * (1.0 - share) - 2, 3, c2)
		i += 1
	return box

func _fcRegister():
	if game != null:
		Global.ms.registerTeam(game.team1)
		Global.ms.registerTeam(game.team2)

# --- pause menu ------------------------------------------------------------------
var fcPauseShowsKeys = false
var fcPauseBtns = []
func _fcPause():
	if tactBtns.size() < 2:
		return
	var d = $DialogPause
	_fcPlace(d, 0, 0, 1031, 580)
	d.rect_pivot_offset = Vector2(515, 290)
	d.color = Color(0.02, 0.022, 0.03, 0.88)
	move_child(d, get_child_count() - 1)
	$DialogPause / Label.visible = false
	d.move_child(_fcRect(d, 330, 0, 2, 580, Color(FC_ACC.r, FC_ACC.g, FC_ACC.b, 0.5)), 0)
	d.move_child(_fcRect(d, 0, 0, 330, 580, Color(0.055, 0.06, 0.078, 0.95)), 0)
	_fcLabel(d, "PAUSED", 36, 22, 260, 46, 40, FC_TXT)
	var sl = _fcLabel(d, "", 36, 64, 270, 28, 18, FC_ACC, Label.ALIGN_LEFT, false)
	sl.name = "FCScoreLine"
	# third tactic: pressing
	if tactBtns.size() == 2:
		var b = tactBtns[0].duplicate(0)
		b.name = "TactButton2"
		d.add_child(b)
		b.connect("pressed", self, "_on_tactics_pressed", [2])
		tactBtns.append(b)
	var kb = $DialogPause / ButtonExit.duplicate(0)
	kb.name = "KeysButton"
	d.add_child(kb)
	kb.connect("pressed", self, "_fcToggleKeys")
	fcPauseBtns = [$DialogPause / ButtonResume, tactBtns[0], tactBtns[1], tactBtns[2], $DialogPause / ButtonSubs, $DialogPause / SettingsButton, kb, $DialogPause / ButtonExit]
	var yy = 108
	for b in fcPauseBtns:
		_fcPlace(b, 36, yy, 262, 40)
		b.align = Button.ALIGN_LEFT
		b.add_font_override("font", FCM.fcFont(22))
		b.add_stylebox_override("normal", FCM.fcBox(Color(1, 1, 1, 0.05)))
		b.add_stylebox_override("hover", FCM.fcBox(Color(0.97, 0.98, 1, 1)))
		b.add_stylebox_override("pressed", FCM.fcBox(FC_ACC))
		b.add_stylebox_override("focus", FCM.fcFocus())
		yy += 48
	$DialogPause / ButtonResume.text = "RESUME MATCH"
	$DialogPause / ButtonSubs.text = "SUBSTITUTIONS"
	$DialogPause / SettingsButton.text = "CAMERA"
	$DialogPause / ButtonExit.text = "QUIT MATCH"
	kb.text = "CONTROLS"
	for i in range(fcPauseBtns.size()):
		var b = fcPauseBtns[i]
		b.focus_neighbour_top = b.get_path_to(fcPauseBtns[(i - 1 + fcPauseBtns.size()) % fcPauseBtns.size()])
		b.focus_neighbour_bottom = b.get_path_to(fcPauseBtns[(i + 1) % fcPauseBtns.size()])
		b.focus_neighbour_left = NodePath("")
		b.focus_neighbour_right = NodePath("")
	var hd = _fcLabel(d, "MATCH FACTS", 372, 22, 400, 46, 30, FC_TXT)
	hd.name = "FCRightTitle"
	var t1 = _fcLabel(d, "", 372, 64, 300, 28, 20, FC_TXT, Label.ALIGN_LEFT)
	t1.name = "FCT1"
	var t2 = _fcLabel(d, "", 690, 64, 300, 28, 20, FC_TXT, Label.ALIGN_RIGHT)
	t2.name = "FCT2"
	# key list moves to the right panel, shown by the CONTROLS button
	var kc = $DialogPause / Control
	_fcPlace(kc, 372, 108, 620, 420)
	kc.color = Color(0, 0, 0, 0)
	_fcPlace($DialogPause / Control / Label, 0, 0, 300, 400)
	_fcPlace($DialogPause / Control / Controls, 320, 0, 200, 400)
	for n in [$DialogPause / Control / Label, $DialogPause / Control / Controls]:
		n.add_font_override("font", FCM.fcFont(22, false))
		n.modulate = Color(1, 1, 1, 1)
	$DialogPause / Control / Label.add_color_override("font_color", FC_DIM)
	$DialogPause / Control / Controls.add_color_override("font_color", FC_TXT)
	$DialogPause / Control / Controls.align = Label.ALIGN_LEFT

func _fcToggleKeys():
	fcPauseShowsKeys = not fcPauseShowsKeys
	_fcRefreshPause()

func _fcRefreshPause():
	if not has_node("DialogPause/FCRightTitle"):
		return
	var d = $DialogPause
	# The tutorial has no teams or match facts, just the controls.
	if Global.isTutorial:
		$DialogPause / Control.visible = true
		d.get_node("FCRightTitle").text = "CONTROLS"
		for n in ["FCScoreLine", "FCT1", "FCT2", "KeysButton"] + tactBtns:
			var c = d.get_node_or_null(n) if n is String else n
			if c != null:
				c.visible = false
		return
	_fcRegister()
	var mins = $GameTime.text
	d.get_node("FCScoreLine").text = Global.t1.shortname + "  " + $Score1.text + " - " + $Score2.text + "  " + Global.t2.shortname + "     " + mins
	d.get_node("FCT1").text = str(Global.t1.teamname).to_upper()
	d.get_node("FCT2").text = str(Global.t2.teamname).to_upper()
	d.get_node("FCT1").add_color_override("font_color", _fcCol(0).linear_interpolate(Color(1, 1, 1), 0.35))
	d.get_node("FCT2").add_color_override("font_color", _fcCol(1).linear_interpolate(Color(1, 1, 1), 0.35))
	$DialogPause / Control.visible = fcPauseShowsKeys
	d.get_node("FCRightTitle").text = "CONTROLS" if fcPauseShowsKeys else "MATCH FACTS"
	var facts = d.get_node_or_null("FCFacts")
	if fcPauseShowsKeys:
		if facts != null:
			facts.visible = false
	else:
		_fcFacts(d, 372, 104, 620, 35)
	d.get_node("KeysButton").text = "MATCH FACTS" if fcPauseShowsKeys else "CONTROLS"

# --- half time / full time ------------------------------------------------------
func _fcScoreHeader(d, title, w):
	var hdr = d.get_node_or_null("FCHdr")
	if hdr != null:
		hdr.free()
	hdr = Control.new()
	hdr.name = "FCHdr"
	hdr.mouse_filter = Control.MOUSE_FILTER_IGNORE
	d.add_child(hdr)
	_fcPlace(hdr, 0, 0, w, 120)
	_fcRect(hdr, 0, 0, w, 3, FC_ACC)
	_fcLabel(hdr, title, 0, 10, w, 30, 20, FC_ACC, Label.ALIGN_CENTER)
	_fcLabel(hdr, str(Global.t1.teamname).to_upper(), 20, 44, w / 2 - 90, 50, 30, FC_TXT, Label.ALIGN_RIGHT)
	_fcLabel(hdr, str(Global.t2.teamname).to_upper(), w / 2 + 70, 44, w / 2 - 90, 50, 30, FC_TXT, Label.ALIGN_LEFT)
	_fcRect(hdr, w / 2 - 60, 44, 120, 50, Color(0.97, 0.98, 1, 1))
	_fcLabel(hdr, str(game.score[0]) + " - " + str(game.score[1]), w / 2 - 60, 44, 120, 50, 36, FC_DARK, Label.ALIGN_CENTER)
	_fcRect(hdr, w / 2 - 64, 48, 3, 42, _fcCol(0))
	_fcRect(hdr, w / 2 + 61, 48, 3, 42, _fcCol(1))
	return hdr

func _fcHalfTime():
	$goalscorer.visible = false
	var d = $Dialog
	_fcPlace(d, 166, 30, 700, 520)
	d.rect_pivot_offset = Vector2(350, 260)
	d.color = Color(0.043, 0.047, 0.063, 0.97)
	for n in ["RichTextLabel", "T1", "T2", "TS1", "TS2"]:
		d.get_node(n).visible = false
	_fcScoreHeader(d, "HALF TIME", 700)
	_fcPlace($Dialog / t1scorer, 20, 98, 290, 40)
	_fcPlace($Dialog / t2scorer, 390, 98, 290, 40)
	for n in [$Dialog / t1scorer, $Dialog / t2scorer]:
		n.add_font_override("font", FCM.fcFont(15, false))
		n.modulate = Color(1, 1, 1, 1)
		n.add_color_override("font_color", FC_DIM)
	$Dialog / t1scorer.align = Label.ALIGN_RIGHT
	_fcRegister()
	_fcFacts(d, 60, 146, 580, 34, ["Possession", "Shots", "Shots on target", "Expected goals (xG)", "Passes", "Pass accuracy", "Tackles won", "Fouls", "Corners"])
	var b = $Dialog / TextureButton
	_fcPlace(b, 230, 456, 240, 46)
	b.text = "SECOND HALF  >"
	b.add_font_override("font", FCM.fcFont(24))
	b.add_stylebox_override("normal", FCM.fcBox(FC_ACC))
	b.add_color_override("font_color", FC_DARK)
	b.add_color_override("font_color_focus", FC_DARK)
	b.add_stylebox_override("focus", FCM.fcFocus())

func _fcFullTime():
	$goalscorer.visible = false
	var d = $DialogLarge
	_fcPlace(d, 66, 22, 900, 536)
	d.rect_pivot_offset = Vector2(450, 268)
	d.color = Color(0.043, 0.047, 0.063, 0.97)
	for n in ["FullTime", "T1", "T2", "Score"]:
		d.get_node(n).visible = false
	_fcScoreHeader(d, "FULL TIME", 900)
	_fcRegister()
	_fcFacts(d, 30, 110, 420, 31, ["Possession", "Shots", "Shots on target", "Expected goals (xG)", "Passes", "Pass accuracy", "Tackles won", "Interceptions", "Fouls", "Corners", "Saves"])
	# player ratings
	var pr = d.get_node_or_null("FCRatings")
	if pr != null:
		pr.free()
	pr = Control.new()
	pr.name = "FCRatings"
	pr.mouse_filter = Control.MOUSE_FILTER_IGNORE
	d.add_child(pr)
	_fcPlace(pr, 480, 104, 400, 350)
	var m = Global.ms.motm()
	_fcRect(pr, 0, 0, 400, 76, Color(1, 0.84, 0.3, 0.14))
	_fcRect(pr, 0, 0, 4, 76, Color(1, 0.84, 0.3, 1))
	_fcLabel(pr, "PLAYER OF THE MATCH", 16, 4, 300, 22, 15, Color(1, 0.84, 0.3, 1), Label.ALIGN_LEFT, false)
	if m != null:
		_fcLabel(pr, str(m[1]).to_upper(), 16, 26, 300, 44, 32, FC_TXT)
		_fcLabel(pr, "%.1f" % m[2], 300, 18, 88, 52, 40, Color(1, 0.84, 0.3, 1), Label.ALIGN_RIGHT)
	_fcLabel(pr, "PLAYER RATINGS", 0, 86, 400, 26, 18, FC_DIM, Label.ALIGN_LEFT)
	for t in range(2):
		var lst = Global.ms.ratings(t)
		var cx = t * 205
		_fcRect(pr, cx, 114, 195, 2, _fcCol(t))
		var yy = 120
		for i in range(min(lst.size(), 7)):
			var r = lst[i]
			_fcLabel(pr, str(r[1]), cx, yy, 150, 26, 17, FC_TXT, Label.ALIGN_LEFT, false)
			var rc = FC_ACC if r[2] >= 7.5 else (FC_TXT if r[2] >= 6.0 else Color(1, 0.45, 0.4))
			_fcLabel(pr, "%.1f" % r[2], cx + 150, yy, 45, 26, 18, rc, Label.ALIGN_RIGHT)
			yy += 29
	for bn in ["exit", "replay"]:
		var b = d.get_node(bn)
		b.add_font_override("font", FCM.fcFont(24))
		b.add_stylebox_override("focus", FCM.fcFocus())
	_fcPlace($DialogLarge / exit, 650, 470, 230, 46)
	$DialogLarge / exit.text = "CONTINUE  >"
	$DialogLarge / exit.add_stylebox_override("normal", FCM.fcBox(FC_ACC))
	$DialogLarge / exit.add_color_override("font_color", FC_DARK)
	$DialogLarge / exit.add_color_override("font_color_focus", FC_DARK)
	_fcPlace($DialogLarge / replay, 400, 470, 230, 46)
