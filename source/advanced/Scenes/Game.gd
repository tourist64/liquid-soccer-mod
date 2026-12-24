
extends Spatial
const MP_SNAPSHOT_INTERVAL = 0.033
const MP_GAME_STATE_EXPRESSION = "window.slsMultiplayerGetGameState ? window.slsMultiplayerGetGameState() : '{}'"
const MP_GAME_STATE_VERSION_EXPRESSION = "window.slsMultiplayerGetGameStateVersion ? window.slsMultiplayerGetGameStateVersion() : '0'"
const MP_REMOTE_KEYS_EXPRESSION = "window.slsMultiplayerDrainRemoteKeys ? window.slsMultiplayerDrainRemoteKeys() : '[]'"


var ball
var team1
var team2
var score
var lastAssist = -1      # squad id of whoever set up the latest goal, -1 for none
var t1scorer = []
var t2scorer = []
var goalscorer
var team1Scored: bool
var half = 0
enum gameState{LINEUP, INTRO, SETUP, GAMEON, HALFTIME, GAMEOVER, GOAL, CELEBRATE, REPLAY, HIGHLIGHTS, PAUSE, FREEKICK, PENALTY, PENSETUP, FKSETUP, RESTART, RESTARTPENAI, RESTARTFK, RESTARTFKAI, GOALKICK, THROWIN, CORNER, RESTARTTHROW, RESTARTTHROWAI, SHOOTOUT, GOSHOOTOUT, T1TAKE, T2TAKE, TAKEPEN, TAKEPENAI, PICKSUB, DOSUB, SUBON, BOOKING, WINNER, LAP}
var gameFunc = {}
var state
var hud
enum shotType{SHOT, VOLLEY, FREEKICK, HEADER, DIVINGHEADER, BICYCLE, OWNGOAL, DEFLECTED}
var shottype = 0

var recording: bool
var frame: int
var fframe: float
var slowframe: int
var startframe: int
var userscrub: bool
var replayCam
var mainCam
var replayBall
var scoredGoal
var goal1Sim
var goal2Sim
var penend = 1
var fkend = 1
onready var gametimer = $Timers / GameTime

var targetgoal = null
var fkdir = Vector3.ZERO
var fkcurl = Vector3.ZERO
var fkai = false
var fkteam = 1
var shootoutCount = 0
var firstLegAdded = false
var fullTimeScore = null   # the 90 minutes only, before any aggregate or shootout
var fkshoot = "p1_shoot"
var fkpass = "p1_pass"
var fkchip = "p1_chip"
var fktype = 1
var fktarget = null
var kickTaker = null
var kickTeam = null
var saveTeam = null
var fkzone = 1
var bs = null
var resetPos = Vector3(0, 2, 0)
var halftime = false

var rPos: PoolVector3Array
var rRot: PoolVector3Array
var rVel: PoolVector3Array


var goal1Cams = []
var goal2Cams = []
var currCam = 0
var vp = null

var pmat = null
var sprites = []
var wcount = 0
var blobs = null
var ref = null


var cplayer = 1
var splayer = 7
var needSub = false
var nextState = 0
var fkWaitTicks = 0

# Free kicks from too far out to shoot: the attackers can line up to head the ball in.
# fkRoutine: 0 usual shape, 1 line on the edge of the box, 2 line on the penalty spot, 3 staggered lines.
const FK_ROUTINES = ["Normal", "Edge of the box", "Penalty spot line", "Staggered lines"]
const FAR_FK_DEPTH = 58.0
var fkLineOn = false
var cornerOn = false
var fkRoutine = 0
var fkPopup = null
var fkPopupToken = 0
var setupWaitStart = 0
var bookingWaitTicks = 0
var subteam = null

signal ballpos(pos)


var penTarget = null
var penTeam = null
var penAITeam = null
var fkmov = Vector2.ZERO
var kmov = Vector2.ZERO

var awayFans = null


var worldEnv = null
var mp_replica = false
var mp_snapshot_elapsed = 0.0
var mp_last_snapshot_version = 0
var mp_last_presented_state = -1
var madridGoalSound = null
# New UCL: the anthem (1:54-2:56 of the original, cut into ucl_anthem.mp3) plays while the teams
# line up before kickoff; the Skip Anthem button in the top-right corner goes straight to the game.
signal anthem_finished
var anthemSound = null
var anthemFade = null
var anthemLayer = null
var anthemPlaying = false
var anthemDuck = null
var anthemDuckTween = null
# The anthem is pushed well above the crowd: +9 dB into its own bus, where a limiter keeps the
# peaks from clipping, and the crowd is turned down while it plays.
const ANTHEM_VOLUME_DB = 9.0
const ANTHEM_BUS = "Anthem"
# After the limiter: makes up the 6 dB the music slider takes off at its default 75%.
const ANTHEM_BUS_GAIN_DB = 6.0
const ANTHEM_CROWD_DUCK_DB = -8.0
const ANTHEM_CROWD_RESTORE = 1.5
# The stadium sings along: the crowd loop is lifted over its usual murmur while the anthem plays.
const ANTHEM_CHANT_DB = 6.0
const ANTHEM_FADE_IN = 0.4
const ANTHEM_FADE_OUT = 1.0
const ANTHEM_SKIP_FADE = 0.5
# True when this match is in the Bernabeu; the Madrid goal track only plays there.
var atBernabeu = false
var madridGoalTimer = null
var madridGoalFade = null
var madridCrowdBed = null
var crowdTension = null
var crowdOohWait = 0.0
var crowdExcitement = 0.0
var crowdPressure = 0.0
var madridGoalActive = false
var madridGoalLeftPlay = false
const MADRID_GOAL_DELAY = 2.5
# The track starts from 1:03.5.
const MADRID_GOAL_START = 63.5
# A quieter crowd roar under the track once the big goal roar dies down (louder than normal ambience).
const MADRID_CROWD_BED_DB = -3.0
const MADRID_CROWD_BED_FADE_IN = 4.0
const MADRID_GOAL_VOLUME_DB = 4.0
const MADRID_GOAL_BUS = "MadridGoal"
# Crowd atmosphere: ambience level during play, extra goal roar, and the 8v8 Bernabeu crowd boost.
const CROWD_AMBIENCE_DB = -7.0
const GOAL_ROAR_DB = 7.5
const BERNABEU_CROWD_DB = 3.0
# The crowd rises as the ball nears either goal. Distances are shares of the centre-to-goal
# distance: it starts building at CROWD_DANGER_START and is at full volume by CROWD_DANGER_FULL
# (about the penalty spot). The edge of the box is about 0.31.
# Peak: the murmur and the excited layer together land just under the goal roar (about -12 dBFS).
const CROWD_DANGER_DB = 13.0
const CROWD_DANGER_START = 0.6
const CROWD_DANGER_FULL = 0.15
const CROWD_PITCH_HALF_WIDTH = 90.0
# A higher-pitched copy of the crowd fades in with the danger so it sounds agitated, not just louder.
const CROWD_TENSION_DB = 1.0
# Excitement builds toward the danger level (faster up than down), and pressure that lasts gets an
# extra push: up to CROWD_SUSTAIN_BONUS more after CROWD_SUSTAIN_TIME seconds in a dangerous area.
const CROWD_BUILD_UP = 0.7
const CROWD_BUILD_DOWN = 0.3
const CROWD_SUSTAIN_TIME = 4.0
const CROWD_SUSTAIN_BONUS = 0.35
# Outnumbered defence: when the side on the ball has only 2 (or fewer) outfield defenders between the
# ball and goal, the crowd surges, faster than a normal build-up, even from the halfway line.
# Defenders goal-side of the ball (outfield, keeper not counted) -> how excited the crowd gets.
const CROWD_DEFENDERS_LEFT = {0: 1.0, 1: 0.85, 2: 0.6}
# Fast surge for breakaways, shots and penalties.
const CROWD_SURGE_BUILD = 1.8
# Moments: a shot towards goal, a cross into the box, a set piece near the box, a penalty.
const CROWD_SHOT = 1.0
const CROWD_CROSS = 0.8
const CROWD_SET_PIECE = 0.7
const CROWD_PENALTY = 1.0
const CROWD_TENSION_PITCH = 1.12
# The anticipation "ooh" when the ball gets into the box, at most once per cooldown.
const CROWD_BOX_DEPTH = 0.31
const CROWD_BOX_HALF_WIDTH = 53.0
const CROWD_OOH_COOLDOWN = 8.0
# Crowd reactions (foul, big ooh, cross, applause) sit above the background murmur: each gets a
# boost (dB on top of its scene volume), and while it plays the murmur and the agitated layer duck
# by its duck amount, then come back at CROWD_DUCK_RECOVER dB per second.
const CROWD_FOUL_DB = 4.0
const CROWD_BIG_OOH_DB = 10.0
const CROWD_CROSS_DB = 5.0
const CROWD_APPLAUSE_DB = 3.0
const CROWD_REACT_DUCK_DB = -10.0
const CROWD_CROSS_DUCK_DB = -5.0
const CROWD_APPLAUSE_DUCK_DB = -4.0
const CROWD_DUCK_HOLD_MAX = 2.5
const CROWD_DUCK_RECOVER = 5.0
var crowdDuck = 0.0
var crowdDuckHold = 0.0
func initTeams():
	team1 = $VPC / VP / GameGroup / Team
	team1.opponent = $VPC / VP / GameGroup / Team2
	team1.ball = ball
	team2 = $VPC / VP / GameGroup / Team2
	team2.opponent = $VPC / VP / GameGroup / Team
	team2.ball = ball
	team1.Game = self
	team2.Game = self
	
	if ( not Global.p1alt):
		team1.shirtColor = Global.t1.Shirt1Color
		team1.shirtColor2 = Global.t1.Shirt2Color
		team1.shirtColor3 = Global.t1.Shirt3Color
		team1.shortColor = Global.t1.ShortColor
	else:
		team1.shirtColor = Global.t1.altShirt1Color
		team1.shirtColor2 = Global.t1.altShirt2Color
		team1.shirtColor3 = Global.t1.altShirt3Color
		team1.shortColor = Global.t1.altShortColor
	if ( not Global.p2alt):
		team2.shirtColor = Global.t2.Shirt1Color
		team2.shirtColor2 = Global.t2.Shirt2Color
		team2.shirtColor3 = Global.t2.Shirt3Color
		team2.shortColor = Global.t2.ShortColor
	else:
		team2.shirtColor = Global.t2.altShirt1Color
		team2.shirtColor2 = Global.t2.altShirt2Color
		team2.shirtColor3 = Global.t2.altShirt3Color
		team2.shortColor = Global.t2.altShortColor
	
	team1.numberColor = Global.t1.numberColor
	team2.numberColor = Global.t2.numberColor
	team1.keeperColor = Global.t1.KeeperColor
	team2.keeperColor = Global.t2.KeeperColor
	
	team1.tictacs = Global.t1.tictacs * 0.1
	team2.tictacs = Global.t2.tictacs * 0.1
	team1.approach = Global.t1.approach * 0.1
	team2.approach = Global.t2.approach * 0.1
	team1.aggression = Global.t1.aggression * 0.1
	team2.aggression = Global.t2.aggression * 0.1


func initStadium():
	var stad
	var camenv = "res://Res/SmallStadiumEnv.tres"

	

	
	
	
	
	

	
	
	
	
	
	
	
	
	stad = "res://Scenes/SmallStadium.tscn"

	var gs = load(stad).instance()
	gs.name = "Stadium"
	$VPC / VP / GameGroup.add_child(gs)
	if Global.ps != 1.0:
		# 11v11 and 9v9: a bigger pitch (stadium, lines and zones scale; goals move out).
		# Only stretch length/width: scaling height raised the grass above the players' feet.
		gs.scale *= Vector3(Global.ps, 1.0, Global.ps)
		$VPC / VP / GameGroup / Goal.translation.x *= Global.ps
		$VPC / VP / GameGroup / Goal2.translation.x *= Global.ps
		$Zones.scale *= Vector3(Global.ps, 1.0, Global.ps)
	if Global.elevenMode:
		# The goal model is 9.7 m x 3.2 m at this pitch scale; bring it to a real 7.32 m x 2.44 m.
		if Global.ELEVEN_CUSTOM_PRESENTATION:
			$VPC / VP / GameGroup / Goal.scale = ELEVEN_GOAL_SCALE
			$VPC / VP / GameGroup / Goal2.scale = ELEVEN_GOAL_SCALE
			_useBowlStadium(gs)
	elif Global.eightMode:
		# 8v8 is played in a packed Bernabeu. In New UCL only Real Madrid's home games are; every
		# other match uses the game's default stadium.
		# The UCL final is always played at the Bernabeu.
		# The other big clubs play at home in their own grounds (BowlStadium.GROUNDS).
		var ground = _homeGround(Global.t1)
		if (_inUCL() and Global.final) or ground == "bernabeu" or (ground == "" and not _inUCL() and not _inCareer()):
			_useBowlStadium(gs, "bernabeu")
			atBernabeu = true
		elif ground != "":
			_useBowlStadium(gs, ground)
	awayFans = gs.find_node("AwayFans")
	
	
	var gfx = Global.config.get_value("gfx", "quality")
	var docrowd = Global.config.get_value("gfx", "docrowd")
	
	if (gfx > 0) and docrowd:
		$VPC / VP / GameGroup / Stadium._initCrowd()
		$VPC / VP / GameGroup / Stadium._applause()
	
	
	
	
	
	
	
	var ce = load(camenv)
	$VPC / VP / GameGroup / WorldEnvironment.set_environment(ce)
	$VPC / VP / GameGroup / AltCameras / WinnerCamera.set_environment(ce)
	worldEnv = ce
	penTarget = $VPC / VP / GameGroup / Goal / Target
	
	$VPC / VP / GameGroup / Stadium._setShadows()
	

func _ready():
	
	Global._fadeOut()
	Global.game = self
	Global.ms.reset()
	Global.isTutorial = false
	frame = 0
	fframe = 0.0
	set_process(false)
	var rt = get_tree().get_root()
	print(rt.size.x, " ", rt.size.y)
	
	if rt.size.x != Global.vpRes[0]:
		$VPC / VP.size.x = rt.size.x
		$VPC / VP.size.y = rt.size.y
	else:
		$VPC / VP.size.x = Global.vpRes[0]
		$VPC / VP.size.y = Global.vpRes[1]
	
	
	
	
	
	vp = $VPC / VP
	
	Global.gameOn = false
	hud = $Hud
	Global.enterFullWindow(self)
	ball = $VPC / VP / GameGroup / Ball
	_setupMadridGoalSound()
	_setupAtmosphere()


	gameFunc[gameState.LINEUP] = funcref(self, "goIntro")
	gameFunc[gameState.INTRO] = funcref(self, "goSetup")
	gameFunc[gameState.GAMEON] = funcref(self, "_noop")
	gameFunc[gameState.HALFTIME] = funcref(self, "_noop")
	
	gameFunc[gameState.SETUP] = funcref(self, "checkReady")
	gameFunc[gameState.CELEBRATE] = funcref(self, "replay")
	gameFunc[gameState.REPLAY] = funcref(self, "kickOff")
	gameFunc[gameState.GOAL] = funcref(self, "Goal")
	gameFunc[gameState.FREEKICK] = funcref(self, "freeKick")
	gameFunc[gameState.GAMEOVER] = funcref(self, "fullTime")
	gameFunc[gameState.PENALTY] = funcref(self, "penalty")
	gameFunc[gameState.PENSETUP] = funcref(self, "penSetup")
	gameFunc[gameState.FKSETUP] = funcref(self, "fkSetup")
	gameFunc[gameState.THROWIN] = funcref(self, "throwSetup")
	gameFunc[gameState.GOALKICK] = funcref(self, "goalkickSetup")
	gameFunc[gameState.CORNER] = funcref(self, "cornerSetup")
	
	gameFunc[gameState.RESTART] = funcref(self, "restartPen")
	gameFunc[gameState.RESTARTPENAI] = funcref(self, "restartPenAI")
	
	gameFunc[gameState.RESTARTFK] = funcref(self, "restartFk")
	gameFunc[gameState.RESTARTFKAI] = funcref(self, "restartFKAI")
	gameFunc[gameState.RESTARTTHROW] = funcref(self, "restartThrow")
	gameFunc[gameState.RESTARTTHROWAI] = funcref(self, "restartThrowAI")
	gameFunc[gameState.SHOOTOUT] = funcref(self, "startShootout")
	gameFunc[gameState.TAKEPEN] = funcref(self, "takePen")
	gameFunc[gameState.TAKEPENAI] = funcref(self, "takePenAI")
	gameFunc[gameState.T1TAKE] = funcref(self, "goShootoutT1")
	gameFunc[gameState.T2TAKE] = funcref(self, "goShootoutT2")
	gameFunc[gameState.PICKSUB] = funcref(self, "pickSub")
	gameFunc[gameState.DOSUB] = funcref(self, "doSub")
	gameFunc[gameState.SUBON] = funcref(self, "subOn")
	gameFunc[gameState.BOOKING] = funcref(self, "bookingPlayer")
	gameFunc[gameState.WINNER] = funcref(self, "doWinner")
	gameFunc[gameState.LAP] = funcref(self, "checkLap")
	
	Global.game = self
	
	
	rPos.resize(360)
	rRot.resize(360)
	rVel.resize(360)
	
	
	score = Vector2(0, 0)
	
	
	
	
		
	replayBall = $VPC / VP / GameGroup / ReplayBall
	
	initStadium()
	initTeams()
	
	goal1Sim = $VPC / VP / GameGroup / Goal / Nets._initNet(ball, $VPC / VP / GameGroup / Goal.translation, true)
	goal2Sim = $VPC / VP / GameGroup / Goal2 / Nets._initNet(ball, $VPC / VP / GameGroup / Goal2.translation, false)

	goal1Sim._initialize()
	goal2Sim._initialize()
	goal1Sim._setStantion($VPC / VP / GameGroup / Goal / SP1.translation, $VPC / VP / GameGroup / Goal / SP2.translation, $VPC / VP / GameGroup / Goal / ThreeDLine1, $VPC / VP / GameGroup / Goal / ThreeDLine2)
	goal2Sim._setStantion($VPC / VP / GameGroup / Goal2 / SP1.translation, $VPC / VP / GameGroup / Goal2 / SP2.translation, $VPC / VP / GameGroup / Goal2 / ThreeDLine1, $VPC / VP / GameGroup / Goal2 / ThreeDLine2)
	goal1Sim._calcNet()
	goal2Sim._calcNet()
	goal1Sim.call_deferred("_endNet")
	goal2Sim.call_deferred("_endNet")
	
	hud.team1_col = team1.shirtColor
	hud.team2_col = team2.shirtColor
	
	hud._initializeHud()
	var _foo = connect("ballpos", hud, "_updateMapBall")
	goal1Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera1A)
	goal1Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera1B)
	goal1Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera1C)
	goal1Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera1D)
	goal1Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera1E)
	
	goal2Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera2A)
	goal2Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera2B)
	goal2Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera2C)
	goal2Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera2D)
	goal2Cams.append($VPC / VP / GameGroup / Replays / ReplayCamera2E)
	
	goal1Cams.shuffle()
	goal2Cams.shuffle()
	replayCam = goal1Cams
	replayCam[currCam]._setTarget(replayBall)
	userscrub = false
	
		
		
	
	$Sounds / CrowdSounds.playing = true
	$Sounds / CrowdSounds.volume_db = _crowdBoost(CROWD_AMBIENCE_DB)
	ref = $VPC / VP / GameGroup / Ref
	
	
	
	Global.ballpos = ball.translation
	resetPos = Global.ballpos
	_firstHalf()
	

	
	ball.trail = $VPC / VP / GameGroup / Trailz
	$VPC / VP / GameGroup / Trailz.ball = ball
	
	
	mainCam = $VPC / VP / GameGroup / Camera
	hud._setMap(1)

	match Global.config.get_value("gfx", "camtype"):
		0:
			mainCam = $VPC / VP / GameGroup / Camera
			hud._setMap(0)
			worldEnv.dof_blur_far_distance = Global.config.get_value("gfx", "camdof")
			if Global.elevenMode and Global.ELEVEN_CUSTOM_CAMERAS:
				worldEnv.dof_blur_far_distance = 600.0
		1:
			mainCam = $VPC / VP / GameGroup / AltCameras / CameraTopUD
			hud._setMap(1)
			worldEnv.dof_blur_far_distance = Global.config.get_value("gfx", "camUDdof")
		2:
			mainCam = $VPC / VP / GameGroup / AltCameras / CameraTopLR
			hud._setMap(0)
			worldEnv.dof_blur_far_distance = Global.config.get_value("gfx", "camLRdof")

	ref.game = self
	
	mainCam.call_deferred("_setGame", self)
	blobs = $VPC / VP / GameGroup / Blobs
	if blobs.multimesh.instance_count < 2 * Global.squad + 2:
		blobs.multimesh.instance_count = 2 * Global.squad + 2
	
	if Global.shadtype > 0:
		var viewmat = null
		match Global.shadtype:
			1:
				viewmat = load("res://Materials/ToonMaterial.tres")
			2:
				viewmat = load("res://Materials/retroGame.tres")
			3:
				viewmat = load("res://Materials/retroGame8.tres")
		
		$VPC.material = viewmat
	
	mainCam.current = true
	
	PokiSDK.gameplayStart()
	if _mp_is_replica():
		_mp_enable_replica()


func _mp_is_replica():
	return Global.multiplayer_mode and not Global.multiplayer_host


func _mp_enable_replica():
	mp_replica = true
	recording = false
	Global.gameOn = false
	mp_last_presented_state = -1
	mainCam.set_process(true)
	for timer in $Timers.get_children():
		if timer.has_method("stop"):
			timer.stop()
	ball.mode = RigidBody.MODE_STATIC
	ball.linear_velocity = Vector3.ZERO
	ball.set_physics_process(false)
	ref.set_physics_process(false)
	for current_team in [team1, team2]:
		for player in current_team.players:
			player.myATree.active = true
			player.set_process(false)
			player.set_physics_process(false)
			player.AI.set_process(false)
			player.AI.set_physics_process(false)
	_mp_stop_areas(self)
	set_process(true)
	set_physics_process(true)


# Touches, tackles and goals are the host's to decide, so nothing on this copy may react to them.
func _mp_stop_areas(node):
	if node is Area:
		node.set_deferred("monitoring", false)
	for child in node.get_children():
		_mp_stop_areas(child)


func _mp_apply_remote_controls():
	if not Global.multiplayer_mode or not Global.multiplayer_host:
		return
	var raw_keys = JavaScript.eval(MP_REMOTE_KEYS_EXPRESSION, true)
	if typeof(raw_keys) != TYPE_STRING:
		return
	var keys = parse_json(raw_keys)
	if typeof(keys) != TYPE_ARRAY:
		return
	for key_event in keys:
		if typeof(key_event) != TYPE_DICTIONARY:
			continue
		var action = _mp_action_for_key(str(key_event.get("code", "")))
		if action == "":
			continue
		if bool(key_event.get("down", false)):
			Input.action_press(action)
		else:
			Input.action_release(action)


func _mp_action_for_key(code):
	match code:
		"ArrowUp": return "p2_up"
		"ArrowDown": return "p2_down"
		"ArrowLeft": return "p2_left"
		"ArrowRight": return "p2_right"
		"KeyH": return "p2_pass"
		"KeyJ": return "p2_shoot"
		"KeyK": return "p2_chip"
		"KeyL": return "p2_thru"
		"KeyU": return "p2_burst"
		"KeyI": return "p2_switch"
		"KeyO": return "p2_low"
	return ""


func _mp_publish_replica_state(delta):
	if not Global.multiplayer_mode or not Global.multiplayer_host:
		return
	mp_snapshot_elapsed += delta
	if mp_snapshot_elapsed < MP_SNAPSHOT_INTERVAL:
		return
	mp_snapshot_elapsed = 0.0
	var players = []
	var rendered_ball = replayBall if state == gameState.REPLAY else ball
	for current_team in [team1, team2]:
		for player_index in range(min(Global.squad, current_team.players.size())):
			var player = current_team.players[player_index]
			var animation = player.AI.get("astate")
			if animation == null:
				# Keepers keep it on the animation itself.
				animation = player.myAState.get_current_node() if player.myAState != null else ""
			if state == gameState.REPLAY:
				animation = player.myRoot._getState()
			players.append([player.translation.x, player.translation.y, player.translation.z, player.rotation.x, player.rotation.y, player.rotation.z, animation])
	var referee_state = [ref.translation.x, ref.translation.y, ref.translation.z, ref.rotation.x, ref.rotation.y, ref.rotation.z, ref.state, ref.myAPlayer.current_animation]
	var snapshot = {
		"ball": [rendered_ball.translation.x, rendered_ball.translation.y, rendered_ball.translation.z, rendered_ball.rotation.x, rendered_ball.rotation.y, rendered_ball.rotation.z, rendered_ball.linear_velocity.x, rendered_ball.linear_velocity.y, rendered_ball.linear_velocity.z],
		"players": players,
		"referee": referee_state,
		"score": [score.x, score.y],
		"state": state,
		"time": gametimer.time_left,
		"clock": [_matchMinutes(), addedMins if Global.halfDone else 0],
		"game_on": Global.gameOn,
		"half": half
	}
	JavaScript.eval("window.slsMultiplayerPublishGameState && window.slsMultiplayerPublishGameState(" + to_json(snapshot) + ")", true)


func _mp_apply_replica_state():
	var version = int(JavaScript.eval(MP_GAME_STATE_VERSION_EXPRESSION, true))
	if version <= mp_last_snapshot_version:
		return
	var raw_state = JavaScript.eval(MP_GAME_STATE_EXPRESSION, true)
	if typeof(raw_state) != TYPE_STRING:
		return
	var snapshot = parse_json(raw_state)
	if typeof(snapshot) != TYPE_DICTIONARY:
		return
	mp_last_snapshot_version = version
	var remote_state = int(snapshot.get("state", state))
	var rendered_ball = replayBall if remote_state == gameState.REPLAY else ball
	var ball_state = snapshot.get("ball", [])
	if typeof(ball_state) == TYPE_ARRAY and ball_state.size() >= 9:
		rendered_ball.translation = Vector3(ball_state[0], ball_state[1], ball_state[2])
		rendered_ball.rotation = Vector3(ball_state[3], ball_state[4], ball_state[5])
		rendered_ball.linear_velocity = Vector3(ball_state[6], ball_state[7], ball_state[8])
	var player_states = snapshot.get("players", [])
	if typeof(player_states) == TYPE_ARRAY:
		var player_number = 0
		for current_team in [team1, team2]:
			for player_index in range(min(Global.squad, current_team.players.size())):
				if player_number >= player_states.size():
					break
				var player_state = player_states[player_number]
				if typeof(player_state) == TYPE_ARRAY and player_state.size() >= 6:
					var player = current_team.players[player_index]
					player.translation = Vector3(player_state[0], player_state[1], player_state[2])
					player.rotation = Vector3(player_state[3], player_state[4], player_state[5])
					if player_state.size() >= 7:
						player._mp_apply_visual_state(str(player_state[6]))
				player_number += 1
	_mp_apply_referee_state(snapshot.get("referee", []))
	var remote_score = snapshot.get("score", [])
	if typeof(remote_score) == TYPE_ARRAY and remote_score.size() >= 2:
		if remote_score[0] > score.x:
			_playMadridGoal(0)
		elif remote_score[1] > score.y:
			_playMadridGoal(1)
		score = Vector2(remote_score[0], remote_score[1])
		hud._setScore(score.x, score.y)
	state = remote_state
	half = int(snapshot.get("half", half))
	Global.gameOn = bool(snapshot.get("game_on", false))
	_mp_apply_replica_presentation()
	Global.ballpos = rendered_ball.translation
	Global.ballvel = rendered_ball.linear_velocity
	var clock = snapshot.get("clock", null)
	if typeof(clock) == TYPE_ARRAY and clock.size() >= 2:
		var cm = float(clock[0])
		hud._updateClock(int(cm), int(fmod(cm * 60.0, 60.0)), int(clock[1]))
	else:
		var time_left = float(snapshot.get("time", gametimer.time_left))
		hud._updateTime(time_left / 60.0, fmod(time_left, 60.0))
	emit_signal("ballpos", rendered_ball.translation)
func _mp_apply_referee_state(referee_state):
	if typeof(referee_state) != TYPE_ARRAY or referee_state.size() < 8:
		return
	ref.translation = Vector3(referee_state[0], referee_state[1], referee_state[2])
	ref.rotation = Vector3(referee_state[3], referee_state[4], referee_state[5])
	ref.state = int(referee_state[6])
	var animation = str(referee_state[7])
	if animation != "" and ref.myAPlayer.current_animation != animation:
		ref.myAPlayer.play(animation)


func _mp_apply_replica_presentation():
	if mp_last_presented_state == state:
		return
	mp_last_presented_state = state
	if state == gameState.REPLAY:
		ball.visible = false
		replayBall.visible = true
		mainCam.current = true
		mainCam._setTarget(replayBall)
	else:
		ball.visible = true
		replayBall.visible = false
		mainCam.current = true
		mainCam._setTarget(ball)
	
const ELEVEN_GOAL_SCALE = Vector3(0.8, 0.76, 0.74)

func _noop():
	pass
func _firstHalf():
	hud._showTeams()
	hud._clearTrans()
	Global.stats.stats_dict.games_played += 1
	fktype = 1
	team1.playDir = 1
	Global.halfDone = false
	team1.goal = $VPC / VP / GameGroup / Goal2 / Center.get_global_transform().origin
	team1.goalL = $VPC / VP / GameGroup / Goal2 / Left.get_global_transform().origin
	team1.goalR = $VPC / VP / GameGroup / Goal2 / Right.get_global_transform().origin
	team1.dGoal = $VPC / VP / GameGroup / Goal / RefPoint.get_global_transform().origin
	
	
	team1._initializeTeam(Global.p1human)
	
	var _foo = $VPC / VP / GameGroup / Goal2 / AreaScored.connect("body_entered", self, "_on_team1_scored")
	
	team2.playDir = - 1
	team2.goal = $VPC / VP / GameGroup / Goal / Center.get_global_transform().origin
	team2.goalL = $VPC / VP / GameGroup / Goal / Left.get_global_transform().origin
	team2.goalR = $VPC / VP / GameGroup / Goal / Right.get_global_transform().origin
	team2.dGoal = $VPC / VP / GameGroup / Goal2 / RefPoint.get_global_transform().origin
	
	team2._initializeTeam(Global.p2human)
	var _fee = $VPC / VP / GameGroup / Goal / AreaScored.connect("body_entered", self, "_on_team2_scored")
	if Global.p1human:
		setControls(1)
		
		
	
	
	team1._introTeam(1)
	team2._introTeam( - 1)
	targetgoal = team1.goal
	
	state = gameState.LINEUP
	
	fkai = team1.AIteam
	half = 0
	if Global.isPenalties:
		team1._resetTeam(false, true)
		team2._resetTeam(true, false)
		state = gameState.GAMEOVER
		recording = false
		Global.gameOn = false
		half = 1
		team1.playDir = 1
		team2.playDir = 1
		$VPC / VP / GameGroup / Goal / AreaScored.disconnect("body_entered", self, "_on_team2_scored")
		$VPC / VP / GameGroup / Goal2 / AreaScored.disconnect("body_entered", self, "_on_team1_scored")
		var _fie = $VPC / VP / GameGroup / Goal / AreaScored.connect("body_entered", self, "_on_team1_scored")
		_shootout()
	else:
		
	
	
	
		$Timers / Timer.start()
	
	set_process(true)
	
func _setupSecondHalf():
	
	half = 1
	halftime = true
	fkai = team2.AIteam
	team1.playDir = - 1
	
	team1.goal = $VPC / VP / GameGroup / Goal / Center.get_global_transform().origin
	team1.goalL = $VPC / VP / GameGroup / Goal / Left.get_global_transform().origin
	team1.goalR = $VPC / VP / GameGroup / Goal / Right.get_global_transform().origin
	team1.dGoal = $VPC / VP / GameGroup / Goal2 / RefPoint.get_global_transform().origin
	ref._kickOff()
	$VPC / VP / GameGroup / Goal / AreaScored.disconnect("body_entered", self, "_on_team2_scored")
	var _foo = $VPC / VP / GameGroup / Goal / AreaScored.connect("body_entered", self, "_on_team1_scored")
	
	team2.playDir = 1
	team2.goal = $VPC / VP / GameGroup / Goal2 / Center.get_global_transform().origin
	team2.goalL = $VPC / VP / GameGroup / Goal2 / Left.get_global_transform().origin
	team2.goalR = $VPC / VP / GameGroup / Goal2 / Right.get_global_transform().origin
	team2.dGoal = $VPC / VP / GameGroup / Goal / RefPoint.get_global_transform().origin
	
	$VPC / VP / GameGroup / Goal2 / AreaScored.disconnect("body_entered", self, "_on_team1_scored")
	var _fee = $VPC / VP / GameGroup / Goal2 / AreaScored.connect("body_entered", self, "_on_team2_scored")
	
	resetPos = Vector3(0, 0.5, 0)
	ball.linear_velocity = Vector3.ZERO
	ball.translation = resetPos
	ball._initialize()
	
	fktype = 1
	state = gameState.SETUP
	team1._resetTeam(false, false)
	team2._resetTeam(true, true)
	
func _secondHalf():
	
	
	$Timers / Timer.start()
	gametimer.paused = true
	gametimer.wait_time = Global.gameLength
	gametimer.start()
	if hud != null:
		_showClock()
	$Timers / Timer.start()
	
	
	
func checkInput():
	if state == gameState.REPLAY:
		if (Input.is_action_pressed("p1_pass") or Input.is_action_pressed("p1_chip")) or Input.is_action_pressed("p1_shoot"):
			userscrub = false
			hud._hideReplay()
			
			$Timers / Timer.wait_time = 0.25
			$Timers / Timer.start()
		
		
	elif state == gameState.WINNER:
		if (Input.is_action_just_pressed("p1_pass") or Input.is_action_just_pressed("p2_pass")):
			state = gameState.LAP
			doLap()

func _process(delta):
	_updateMadridGoalTrack()
	_updateCrowdTension(delta)
	if mp_replica:
		_mp_apply_replica_state()
		_mp_update_blobs()
		return
	_mp_apply_remote_controls()
	_mp_publish_replica_state(delta)
	_updateRemontada()
	if team1 != null and team2 != null:
		team1._cornerTick(delta)
		team2._cornerTick(delta)

	if recording:
		frame += 1
		fframe += delta * 60.0
		team1._calcPositions()
		team2._calcPositions()
		
		frame = frame % 360
		rPos[frame] = ball.translation
		rRot[frame] = ball.rotation
		rVel[frame] = ball.linear_velocity
		emit_signal("ballpos", rPos[frame])
		Global.ballpos = ball.translation
		Global.ballvel = ball.linear_velocity
		if ball._isTrapped():
			Global.ballvel = ball.player.velocity
		if fframe > 60.0:
			fframe = 0.0
			_showClock()
		
		if Global.doTrail:
			ball.trail.process(delta)
		if (frame % 30 == 0):
			ref.process(delta)
		






























		
		
	elif state == gameState.WINNER:
		checkInput()
	
	
	
	
	
	
	
	
	
	
func _mp_update_blobs():
	var tt
	for m in range(0, 2 * Global.squad):
		if m < Global.squad:
			tt = team1.players[m].translation
			
			
			
		else:
			tt = team2.players[m - Global.squad].translation
		tt.y = 0.1
		blobs.multimesh.set_instance_transform(m, Transform(Basis(), tt))
	var rendered_ball = replayBall if mp_replica and state == gameState.REPLAY else ball
	tt = rendered_ball.translation
	tt.y = 0.1
	blobs.multimesh.set_instance_transform(2 * Global.squad, Transform(Basis(), tt))
	tt = ref.translation
	tt.y = 0.1
	blobs.multimesh.set_instance_transform(2 * Global.squad + 1, Transform(Basis(), tt))


# A loose ball that comes to rest inside a player's trap area while he couldn't take it (he'd just
# passed, or it arrived too fast) never "enters" his area again, so it sat stuck at his feet with
# nobody able to pick it up. If a loose ball hasn't really moved for a moment, the nearest player
# whose area it's in gets the usual first-touch check again.
const UNSTICK_SPEED = 8.0
const UNSTICK_TIME = 0.35
var stuckT = 0.0
func _unstickBall(delta):
	if not Global.gameOn or ball == null or team1 == null or team2 == null:
		stuckT = 0.0
		return
	if not ball._canHead() or ball._isCaught() or ball.translation.y > 2.0 or ball.linear_velocity.length() > UNSTICK_SPEED:
		stuckT = 0.0
		return
	stuckT += delta
	if stuckT < UNSTICK_TIME:
		return
	stuckT = 0.0
	var best = null
	var bd = 1e9
	for t in [team1, team2]:
		for q in t.players:
			if q == null or not is_instance_valid(q) or q.myID == 0 or q.get("myTrapArea") == null:
				continue
			if not q.canControl or q.carded >= 2 or not q.myTrapArea.overlaps_body(ball):
				continue
			var dd = q.translation.distance_squared_to(ball.translation)
			if dd < bd:
				bd = dd
				best = q
	if best != null:
		best._on_TrapArea_body_entered(ball)

func _physics_process(delta):
	if not mp_replica:
		_unstickBall(delta)
	if Global.elevenMode and ball and state != gameState.REPLAY and not ball.visible:
		ball.visible = true
	if mp_replica:
		return
	if Global.gameOn and team1 != null and team2 != null:
		Global.ms.possessionTick(team1.posession, team2.posession)
	_cornerMarkerTick(delta)
	_mp_update_blobs()
	if state == gameState.REPLAY:
		
		checkInput()
		
		
		if (slowframe % 2 == 0):
		
			frame += 1
			frame = frame % 360
			replayBall.translation = rPos[frame]
			replayBall.rotation = rRot[frame]
			replayBall.linear_velocity = rVel[frame]
			if frame == (startframe - 32) % 360:
				
				$VPC / VP / GameGroup / Trailz.render = false
				$VPC / VP / GameGroup / Trailz._clear()
				
			if frame == startframe:
				var lastcam = replayCam[currCam]
				currCam = (currCam + 1) % 5
				replayCam[currCam].target = replayBall
				replayCam[currCam]._pickCamera()
				lastcam._endCamera()
				$VPC / VP / GameGroup / Trailz.ball = replayBall
				$VPC / VP / GameGroup / Trailz.render = true
			
		else:
			replayBall.translation = (rPos[frame] + rPos[(frame + 1) % 360]) * 0.5
			replayBall.rotation = (rRot[frame] + rRot[(frame + 1) % 360]) * 0.5
			replayBall.linear_velocity = (rVel[frame] + rVel[(frame + 1) % 360]) * 0.5
		slowframe += 1
		ball.trail.process(delta)
	
func kickOff():
	Engine.set_time_scale(1.0)
	
	mainCam._setLimits()
	$VPC / VP / GameGroup / Stadium._relax()
	scoredGoal._endNet()
	
	scoredGoal.ball = ball
	replayBall.visible = false
	ball._reset()
	$VPC / VP / GameGroup / Trailz.render = false
	recording = true
	resetPos = Vector3(0, 2, 0)
	ball._initialize()
	ball.translation = resetPos
	
	replayCam[currCam]._endCamera()
	mainCam.current = true
	mainCam.set_target_node(ball)
	team1._lineup( not team1Scored)
	team2._lineup(team1Scored)
	if team1Scored:
		fkai = team2.AIteam
		if not fkai:
			setControls(2)
	else:
		fkai = team1.AIteam
		if not fkai:
			setControls(1)
	fktype = 1
	state = gameState.SETUP
	ref._kickOff()
	
	$VPC / VP / GameGroup / Trailz.ball = ball
	
	checkSub(state)
	$Timers / Timer.wait_time = 1
	$Timers / Timer.start()
	
func freeKick():
	fkWaitTicks = 0
	$VPC / VP / GameGroup / Stadium._relax()
	ball._reset()
	
	recording = true
	
	state = gameState.FKSETUP
	$Timers / Timer.wait_time = 1
	
	
	$Timers / Timer.start()
	
func penalty():
	
	ball._reset()
	
	recording = true
	state = gameState.PENSETUP
	
	$Timers / Timer.wait_time = 1
	$Timers / Timer.start()
	
func fullTime():
	recording = false
	Global.gameOn = false
	
	
func goIntro():
	_applause()
	team1._introTeam(1)
	team2._introTeam( - 1)
	
	Global.ballpos = Vector3(0, 0, 1000)
	if _startAnthem():
		yield(self, "anthem_finished")
	else:
		yield(get_tree().create_timer(5), "timeout")
	$VPC / VP / GameGroup / Replays / ReplayCamera2A._pickCamera()
	team1._resetTeam(false, true)
	team2._resetTeam(true, false)
	
	Global.ballpos = Vector3.ZERO
	
	state = gameState.SETUP
	
	gametimer.wait_time = Global.gameLength
	gametimer.paused = true
	gametimer.start()
	if hud != null:
		_showClock()
	$Timers / Timer.start()
	
	
func goSetup():
	
	$Stadium._applause()
	yield(get_tree().create_timer(5), "timeout")
	team1._resetTeam(false, true)
	team2._resetTeam(true, false)
	
	state = gameState.SETUP
func replay():
	hud._hideScorer()
	hud._hideExclaim()
	hud._showReplay()
	state = gameState.REPLAY
	team1._replay()
	team2._replay()
	ball._replay()
	hud._pressToQuit()
	
	scoredGoal._isReplay()
	var ts = 30.0 / Engine.get_frames_per_second()
	ts = max(0.5, min(ts, 0.75))
	
	Engine.set_time_scale(ts)
	
	replayBall.visible = true
	scoredGoal.ball = replayBall
	$VPC / VP / GameGroup / Trailz.ball = replayBall
	$VPC / VP / GameGroup / Trailz.render = true
	slowframe = 0
	frame = startframe
	replayCam[currCam]._pickCamera()
	mainCam.current = false
	
func _switchCamera( var cam):
	frame = startframe
	if cam == 0:
		mainCam.current = true
		
	else:
		var lastcam = replayCam[currCam]
		currCam = cam - 1
		replayCam[currCam]._pickCamera()
		lastcam._endCamera()
		replayCam[currCam].target = replayBall
func _renderVid():
	frame = startframe
	$VPC / VP.size = Vector2(638, 338)
func _renderFinish():
	$VPC / VP.size = Vector2(1920, 1080)
	
# Celebration length: normally 6 seconds; a Madrid goal that levels a Champions League tie on
# aggregate in the second leg (the comeback) gets a very long one.
const COMEBACK_CELEBRATION = 20.0
func _celebrationTime():
	if _inUCL() and Global.tournament.get("leg") == 2:
		var agg = Global.tournament.aggscore
		var a1 = score.x + agg.y
		var a2 = score.y + agg.x
		var madrid = _isRealMadrid(team1.tdata) if team1Scored else _isRealMadrid(team2.tdata)
		if madrid and a1 == a2:
			return COMEBACK_CELEBRATION
	return 6.0

func Goal():
	
	ball._ballFree()
	hud._setScore(score.x, score.y)
	recording = false
	startframe = frame
	if startframe < Global.goalframe:
		Global.sfBeforeGf = true
	else:
		Global.sfBeforeGf = false
		
	$VPC / VP / GameGroup / Trailz.render = false
	state = gameState.CELEBRATE
	mainCam.set_target_node(goalscorer)
	mainCam._setCelebrate()
	hud._showScorer(team1Scored, goalscorer.myID, lastAssist)
	Global.ms.goal(team1Scored, goalscorer, lastAssist)
	if team1Scored:
		t1scorer.append(goalscorer.myID)
	else:
		t2scorer.append(goalscorer.myID)
	
	$Timers / Timer.wait_time = _celebrationTime()
	$Timers / Timer.start()
	ref._kickOff()

















func goGamePen():
	
	if fkLineOn:
		_fkTeam()._startFkRun()
		fkLineOn = false
	_hideFkPopup()
	$VPC / VP / GameGroup / Stadium._relax()
	ref._gameOn()
	ball.oob = false
	gametimer.paused = false
	Global.gameOn = true
	recording = true
	mainCam.set_target_node(ball)
	
	state = gameState.GAMEON
	
	var ft = ball.translation
	if fktarget:
		ft = fktarget.translation
	
	if fkteam == 1:
		team1._goGameAttack(ft)
		team2._goGameDefend()
	else:
		team1._goGameDefend()
		team2._goGameAttack(ft)
	
func goGameThrow():
	
	gametimer.paused = false
	Global.gameOn = true
	ball.oob = false
	recording = true
	mainCam.set_target_node(ball)
	state = gameState.GAMEON
	if fkteam == 1:
		team1._goGameAttack(ball.translation)
		team2._goGameDefend()
	else:
		team1._goGameDefend()
		team2._goGameAttack(ball.translation)


func checkReady():
	
	var wait = 2.0
	if halftime:
		wait = 7.0
		
	if Global.teamsReady[0] and Global.teamsReady[1]:
		setupWaitStart = 0
		halftime = false
		yield(get_tree().create_timer(wait), "timeout")
		
		ref._blowWhistle()
		ball.linear_velocity = Vector3.ZERO
		ball.translation = resetPos
		ball._initialize()
		
		mainCam.current = true
		if fkai:
			
			state = gameState.RESTARTFKAI
			$Timers / Timer.wait_time = 0.75
			$Timers / Timer.start()
		else:
			hud._pressToRestart()
			state = gameState.RESTARTFK
			$Timers / Timer.wait_time = 0.5
			$Timers / Timer.start()
	else:
		# Safety net: never wait forever for a player who can't reach his spot.
		if _setupStuck(8000):
			Global.teamsReady[0] = true
			Global.teamsReady[1] = true
		$Timers / Timer.start()
		
func restartPen():
	
	
	if Input.is_action_pressed(fkshoot):
		mainCam.current = true
		
		saveTeam = kickTaker.myTeam.opponent
		saveTeam.players[0].AI._defendPen(saveTeam.AIteam)
		
		kickTaker._loseControl()
		kickTaker.isAI = true
		
		
		kickTaker.AI.fkdir = fkdir
		saveTeam = kickTaker.myTeam.opponent
		saveTeam.players[0].AI.DZ = true
	
		
		kickTaker.AI._freeKickTaker(0, false)
		hud._hideScorer()
		yield(get_tree().create_timer(0.5), "timeout")
		
		kickTaker.canControl = true
		penTarget.visible = false
	else:
		var mov = Vector2(0, 0)
		mov.x = Input.get_joy_axis(kickTaker.myC, 0)
		mov.y = Input.get_joy_axis(kickTaker.myC, 1)
		if Global.touchPad.isActive():
			var m = Global.touchPad.get_force()
			mov.x += - m.y
			mov.y += m.x
			
		if (Input.is_action_pressed("p1_left")):
			fkmov.y -= 0.2
		elif (Input.is_action_pressed("p1_right")):
			fkmov.y += 0.2
		if (Input.is_action_pressed("p1_up")):
			fkmov.x += 0.2
		elif (Input.is_action_pressed("p1_down")):
			fkmov.x -= 0.2
		
		mov += fkmov
		penTarget.translation = Vector3(0.0, max(2.0, mov.x * 8), - mov.y * 14.0)
		
		fkmov *= 0.98
		
		
		fkdir = Vector3(0, - mov.x, mov.y)
		
		
		$Timers / Timer.wait_time = 0.15
		$Timers / Timer.start()
func restartPenAI():
	
	
	
	
	saveTeam = kickTaker.myTeam.opponent
	saveTeam.players[0].AI._defendPen(saveTeam.AIteam)
	Global.ballpos = resetPos
	
	$Sounds / WhistleSounds.play()
	kickTaker._loseControl()
	kickTaker.isAI = true
	kickTaker.AI._freeKickTaker(0, false)
	hud._hideScorer()
	yield(get_tree().create_timer(0.5), "timeout")
	
	mainCam.current = true
	penTarget.visible = false
	kickTaker.canControl = true
	
func restartFKAI():
	
	
	kickTaker._loseControl()
	kickTaker.isAI = true
	
	kickTaker.AI._kickTaker(fktype, true)
	
	hud._hideScorer()
	yield(get_tree().create_timer(0.5), "timeout")
	goGamePen()
	
	
func restartFk():
	
	
	fktarget = null
	
		
	if Input.is_action_pressed(fkshoot):
		
		
		kickTaker._loseControl()
		kickTaker.isAI = true
		
		kickTaker.AI.fkdir = fkdir
		kickTaker.AI.fkcurl = fkcurl
		kickTaker.AI.isFK = true
		
		kickTaker.AI._freeKickTaker(0, true)
		
		$VPC / VP / GameGroup / ThreeDLine._clean()
		$VPC / VP / GameGroup / ThreeDLine.drawP = false
		mainCam.current = true
		hud._hideScorer()
		
		
		
	
	elif Input.is_action_pressed(fkpass):
		
		mainCam.current = true
		kickTaker._loseControl()
		kickTaker.isAI = true
		kickTaker.AI._kickTaker(1, true)
		$VPC / VP / GameGroup / ThreeDLine._clean()
		$VPC / VP / GameGroup / ThreeDLine.drawP = false
		hud._hideScorer()
		yield(get_tree().create_timer(0.5), "timeout")
		goGamePen()
		kickTaker.canControl = true
	
	elif Input.is_action_pressed(fkchip):
		mainCam.current = true
		kickTaker._loseControl()
		kickTaker.isAI = true
	
		kickTaker.AI._kickTaker(2, true)
		$VPC / VP / GameGroup / ThreeDLine._clean()
		$VPC / VP / GameGroup / ThreeDLine.drawP = false
		
		hud._hideScorer()
		yield(get_tree().create_timer(0.5), "timeout")
		goGamePen()
		kickTaker.canControl = true
	else:
		
		fkmov.x = Input.get_joy_axis(kickTaker.myC, 0) * - fkend
		fkmov.y = Input.get_joy_axis(kickTaker.myC, 1)
		if Global.touchPad.isActive():
			var m = Global.touchPad.get_force()
			m.x *= - fkend
			fkmov = m
		if (Input.is_action_pressed("p1_left")):
			kmov.x += - 0.1 * - fkend
		elif (Input.is_action_pressed("p1_right")):
			kmov.x += 0.1 * - fkend
		if (Input.is_action_pressed("p1_up")):
			kmov.y += - 0.1
		elif (Input.is_action_pressed("p1_down")):
			kmov.y += 0.1
		fkmov.x = clamp(fkmov.x + kmov.x, - 1.0, 1.0)
		fkmov.y = clamp(fkmov.y + kmov.y, - 1.0, 1.0)
		
		if (fkend != 0):
			fkdir = (targetgoal + Vector3(0, lerp(4.0, 30.0, smoothstep( - 1.0, 1.0, fkmov.y)), fkmov.x * 35.0)) - resetPos
			fkcurl = Vector3(0, 1.0 + fkmov.y * 0.65, - fkmov.x * 0.66)
			$VPC / VP / GameGroup / ThreeDLine.calcPath(resetPos, fkdir, fkcurl * (0.5 + 0.5 * kickTaker.pCurl))
			$VPC / VP / GameGroup / ThreeDLine.process(1.0)
		$Timers / Timer.wait_time = 0.1
		$Timers / Timer.start()


func restartThrow():
	
	
	
	if Input.is_action_pressed(fkpass):
		mainCam.current = true
		kickTaker._loseControl()
		kickTaker.isAI = true
		kickTaker.AI._throwTaker(1, true)
		hud._hideScorer()
		yield(get_tree().create_timer(0.8), "timeout")
		goGamePen()
	else:
		$Timers / Timer.wait_time = 0.1
		$Timers / Timer.start()
		
func restartThrowAI():
	
	kickTaker._loseControl()
	kickTaker.isAI = true
	kickTaker.AI._throwTaker(1, true)
	hud._hideScorer()
	yield(get_tree().create_timer(0.8), "timeout")
	goGamePen()

func penSetup():
	
	ball._initialize()
	if (penend > 0):
		replayCam = $VPC / VP / GameGroup / PenaltyCams / CameraP1
		penTarget = $VPC / VP / GameGroup / Goal / Target
	else:
		replayCam = $VPC / VP / GameGroup / PenaltyCams / CameraP2
		penTarget = $VPC / VP / GameGroup / Goal2 / Target
	if fkai:
		hud._pressToRestartPenDefend()
	else:
		hud._pressToRestartPen()
	replayCam.current = true
	if Global.teamsReady[0] and Global.teamsReady[1]:
		setupWaitStart = 0
		
		$Sounds / WhistleSounds.play()
		if fkai:
			state = gameState.RESTARTPENAI
		else:
			state = gameState.RESTART
		ball.linear_velocity = Vector3.ZERO
		ball.translation = resetPos
		$Timers / Timer.wait_time = 1.0
		$Timers / Timer.start()
		penTarget.visible = true
	else:
		# Safety net: never wait forever for a player who can't reach his spot.
		if _setupStuck(8000):
			Global.teamsReady[0] = true
			Global.teamsReady[1] = true
		$Timers / Timer.start()

func fkSetup():
	
	ball.translation = resetPos
	ball._initialize()
	Global.ballpos = ball.translation
	kickTaker._shush()
	fkdir = targetgoal - resetPos
	
	if (fkend == 1) and not fkai:
		replayCam = $VPC / VP / GameGroup / PenaltyCams / CameraFK
		var campos = ($VPC / VP / GameGroup / Goal.translation - resetPos).normalized()
		replayCam.translation = resetPos - campos * 30 + Vector3(0, 12, 0)
		replayCam.look_at($VPC / VP / GameGroup / Goal.translation, Vector3.UP)
		targetgoal = $VPC / VP / GameGroup / Goal.translation
		
		replayCam.current = true
		$VPC / VP / GameGroup / ThreeDLine.drawP = true
		$VPC / VP / GameGroup / ThreeDLine.calcPath(resetPos, targetgoal - resetPos, Vector3.ZERO)
	elif (fkend == - 1) and not fkai:
		replayCam = $VPC / VP / GameGroup / PenaltyCams / CameraFK
		var campos = ($VPC / VP / GameGroup / Goal2.translation - resetPos).normalized()
		replayCam.translation = resetPos - campos * 30 + Vector3(0, 12, 0)
		replayCam.look_at($VPC / VP / GameGroup / Goal2.translation, Vector3.UP)
		targetgoal = $VPC / VP / GameGroup / Goal2.translation
		$VPC / VP / GameGroup / ThreeDLine.drawP = true
		$VPC / VP / GameGroup / ThreeDLine.calcPath(resetPos, targetgoal - resetPos, Vector3.ZERO)
		replayCam.current = true
		
	
	if Global.teamsReady[0] and Global.teamsReady[1]:
		
		$Sounds / WhistleSounds.play()
		if fkai:
			
			fktype = 1
			if fkzone == 1:
				fktype = 0
			if fkzone < 3:
				if abs(resetPos.z) > 30 * Global.ps:
					fktype = 2
			if fkLineOn and fkRoutine > 0:
				fktype = 2
			state = gameState.RESTARTFKAI
			$Timers / Timer.wait_time = 0.5
			$Timers / Timer.start()
		else:
			hud._pressToRestartFK()
			state = gameState.RESTARTFK
			$Timers / Timer.wait_time = 0.1
			
		ball.linear_velocity = Vector3.ZERO
		ball.translation = resetPos
		
		$Timers / Timer.start()
	else:
		# Safety net: if a player can't reach his free-kick spot, don't wait forever.
		fkWaitTicks += 1
		if fkWaitTicks > 8:
			Global.teamsReady[0] = true
			Global.teamsReady[1] = true
		$Timers / Timer.start()

func throwSetup():
	ball.offsideExempt = true
	ball._reset()
	
	
	recording = true
	
	
	if kickTaker.AI.state == kickTaker.AI.pstate.HOLDING:
		setupWaitStart = 0
		yield(get_tree().create_timer(0.5), "timeout")
		if fkai:
			kickTaker.myTeam._activateThrow(kickTaker)
			state = gameState.RESTARTTHROWAI
			$Timers / Timer.wait_time = 0.8
			$Timers / Timer.start()
		else:
			hud._pressToRestartThrow()
			
			kickTaker.myTeam._activateThrow(kickTaker)
			state = gameState.RESTARTTHROW
			$Timers / Timer.wait_time = 0.1
			$Timers / Timer.start()
	elif kickTaker.AI.state == kickTaker.AI.pstate.IDLE:
		kickTaker.AI._takeThrow(resetPos)
		if _setupStuck(6000):
			kickTaker.AI._forcePickup(resetPos)
		$Timers / Timer.wait_time = 0.5
		$Timers / Timer.start()
	else:
		# The thrower's PICKUP order is dropped while he is mid-slide/getting up
		# (AI.changeState ignores non-moving states) and he then returns to his old
		# state, so this used to wait forever. Re-issue it; after ~6 s hand him the ball.
		if _setupStuck(6000):
			kickTaker.AI._forcePickup(resetPos)
		elif kickTaker.AI.state != kickTaker.AI.pstate.PICKUP and kickTaker.AI._moving():
			kickTaker.AI._takeThrow(resetPos)
		$Timers / Timer.wait_time = 0.5
		$Timers / Timer.start()
func goalkickSetup():
	
	
	
	recording = true
	
	
	if Global.teamsReady[0] and Global.teamsReady[1]:
		setupWaitStart = 0
		
		ball.oob = false
		$Sounds / WhistleSounds.play()
		ball._initialize()
		ball.translation = resetPos
		if fkai:
			fktype = 2
			state = gameState.RESTARTFKAI
			$Timers / Timer.wait_time = 1
			$Timers / Timer.start()
		else:
			hud._pressToRestart()
			state = gameState.RESTARTFK
			$Timers / Timer.wait_time = 0.1
			$Timers / Timer.start()
			
	else:
		# Safety net: never wait forever for a player who can't reach his spot.
		if _setupStuck(8000):
			Global.teamsReady[0] = true
			Global.teamsReady[1] = true
		$Timers / Timer.wait_time = 0.25
	
		$Timers / Timer.start()
		
func cornerSetup():
	
	recording = true
	
	
	if Global.teamsReady[0] and Global.teamsReady[1]:
		setupWaitStart = 0
		
		
		$Sounds / WhistleSounds.play()
		ball._initialize()
		ball.translation = resetPos
		if fkai:
			fktype = 2
			state = gameState.RESTARTFKAI
			$Timers / Timer.wait_time = 1
			$Timers / Timer.start()
		else:
			hud._pressToRestart()
			state = gameState.RESTARTFK
			$Timers / Timer.wait_time = 0.1
			$Timers / Timer.start()
			
	else:
		# Safety net: never wait forever for a player who can't reach his spot.
		if _setupStuck(8000):
			Global.teamsReady[0] = true
			Global.teamsReady[1] = true
		$Timers / Timer.wait_time = 1
	
		$Timers / Timer.start()

func _on_Timer_timeout():
	gameFunc[state].call_func()


func goalScored():
	
	scoredGoal._isNormal()
	scoredGoal._calcNet()
	Global.gameOn = false
	state = gameState.GOAL
	var gs = ball.shooter
	
	Global.goalframe = frame
	
	goalscorer = ball.shooter
	if ball.lastPlayer != null:
		if ball.lastPlayer != ball.shooter:
			ball.lastPlayer.myTeam.pplayer = ball.lastPlayer
			if ball.lastPlayer.myTeam.teamID != ball.shooter.myTeam.teamID:
				shottype = 7
				gs = ball.lastPlayer
				goalscorer = ball.shooter
			else:
				shottype = 6
				goalscorer = ball.lastPlayer
				gs = goalscorer
	mainCam.shake = 10
	lastAssist = -1
	var scoring = team1 if team1Scored else team2
	# Own goals have no assist.
	if shottype != 7 and goalscorer.myTeam == scoring:
		lastAssist = scoring._assistFor(goalscorer.myID)
	team1.touches.clear()
	team2.touches.clear()
	hud._checkGoal(ball, gs)
	$Sounds / NetSounds.play()
	$Sounds / GoalSounds.play()
	currCam = 0
	replayCam[currCam]._setTarget(replayBall)
	$Timers / Timer.wait_time = 2
	$Timers / Timer.start()

# Louder goal roar and a stadium reverb on the whole crowd, with a limiter so nothing clips.
func _setupAtmosphere():
	$Sounds / GoalSounds.volume_db = _crowdBoost(GOAL_ROAR_DB)
	$Sounds / CrowdExcited.volume_db = _crowdBoost($Sounds / CrowdExcited.volume_db + 4.0)
	$Sounds / CrowdApplause.volume_db = _crowdBoost($Sounds / CrowdApplause.volume_db + 4.0 + CROWD_APPLAUSE_DB)
	$Sounds / CrowdFoul.volume_db = _crowdBoost($Sounds / CrowdFoul.volume_db + CROWD_FOUL_DB)
	$Sounds / CrowdBigOOH.volume_db = _crowdBoost($Sounds / CrowdBigOOH.volume_db + CROWD_BIG_OOH_DB)
	$Sounds / CrowdCross.volume_db = _crowdBoost($Sounds / CrowdCross.volume_db + CROWD_CROSS_DB)
	var idx = AudioServer.get_bus_index("Crowd")
	if idx == -1 or AudioServer.get_bus_effect_count(idx) > 0:
		return
	var reverb = AudioEffectReverb.new()
	reverb.room_size = 0.85
	reverb.damping = 0.4
	reverb.spread = 1.0
	reverb.predelay_msec = 60.0
	reverb.hipass = 0.1
	reverb.dry = 1.0
	reverb.wet = 0.25
	AudioServer.add_bus_effect(idx, reverb)
	var limiter = AudioEffectLimiter.new()
	limiter.threshold_db = -2.0
	limiter.ceiling_db = -0.5
	AudioServer.add_bus_effect(idx, limiter)

# The crowd follows how dangerous play is: how few defenders are left goal-side of the ball, how
# close it is to goal, shots, crosses and set pieces near the box. Goals, kickoffs and full time
# set the crowd level themselves.
func _updateCrowdTension(delta):
	crowdOohWait = max(crowdOohWait - delta, 0.0)
	if crowdDuckHold > 0.0:
		crowdDuckHold = max(crowdDuckHold - delta, 0.0)
	else:
		crowdDuck = min(crowdDuck + CROWD_DUCK_RECOVER * delta, 0.0)
	var crowd = $Sounds / CrowdSounds
	var moment = _crowdMoment()
	if (state != gameState.GAMEON and moment == 0.0) or not crowd.playing:
		crowdExcitement = max(crowdExcitement - CROWD_BUILD_DOWN * delta, 0.0)
		crowdPressure = 0.0
		# Play has stopped (foul, goal, restart): the murmur settles instead of holding its peak.
		if crowd.playing:
			crowd.volume_db = _crowdBoost(CROWD_AMBIENCE_DB) + CROWD_DANGER_DB * sqrt(crowdExcitement) + crowdDuck
			if anthemPlaying:
				crowd.volume_db = max(crowd.volume_db, _crowdBoost(CROWD_AMBIENCE_DB) + ANTHEM_CHANT_DB)
		_fadeCrowdTension(delta)
		return
	var gx = abs($VPC / VP / GameGroup / Goal.translation.x)
	var toGoal = (gx - abs(Global.ballpos.x)) / gx
	var close = smoothstep(CROWD_DANGER_START, CROWD_DANGER_FULL, toGoal)
	close *= 1.0 - 0.3 * clamp(abs(Global.ballpos.z) / CROWD_PITCH_HALF_WIDTH, 0.0, 1.0)
	var outnumbered = _defendersLeftDanger()
	# Each adds to the other: a breakaway that reaches the box is louder than either alone.
	var danger = clamp(max(close, outnumbered) + 0.35 * min(close, outnumbered), 0.0, 1.0)
	danger = max(danger, moment)
	if danger > 0.4:
		crowdPressure = min(crowdPressure + delta, CROWD_SUSTAIN_TIME)
	else:
		crowdPressure = max(crowdPressure - 2.0 * delta, 0.0)
	var target = clamp(danger * (1.0 - CROWD_SUSTAIN_BONUS + CROWD_SUSTAIN_BONUS * 2.0 * crowdPressure / CROWD_SUSTAIN_TIME), 0.0, 1.0)
	target = max(target, moment)
	var up = CROWD_SURGE_BUILD if (outnumbered > 0.0 or moment > 0.0) else CROWD_BUILD_UP
	var step = (up if target > crowdExcitement else CROWD_BUILD_DOWN) * delta
	crowdExcitement += clamp(target - crowdExcitement, - step, step)
	var level = sqrt(crowdExcitement)
	crowd.volume_db = _crowdBoost(CROWD_AMBIENCE_DB) + CROWD_DANGER_DB * level + crowdDuck
	if crowdTension == null:
		crowdTension = AudioStreamPlayer.new()
		crowdTension.stream = crowd.stream
		crowdTension.pitch_scale = CROWD_TENSION_PITCH
		crowdTension.bus = "Crowd"
		crowdTension.volume_db = -60.0
		$Sounds.add_child(crowdTension)
	if not crowdTension.playing:
		crowdTension.play(8.0)
	crowdTension.volume_db = lerp(-40.0, _crowdBoost(CROWD_TENSION_DB), level) + crowdDuck if crowdExcitement > 0.02 else -60.0
	if state == gameState.GAMEON and toGoal < CROWD_BOX_DEPTH and abs(Global.ballpos.z) < CROWD_BOX_HALF_WIDTH and crowdOohWait <= 0.0:
		crowdOohWait = CROWD_OOH_COOLDOWN
		_crowdReact($Sounds / CrowdCross, CROWD_CROSS_DUCK_DB)

# Who is on the ball: whoever holds it, otherwise whoever touched it last (a ball knocked ahead on a run).
func _ballCarrier():
	if ball.state == ball.bstate.TRAPPED and ball.player != null:
		return ball.player
	return ball.lastPlayer

# 0 normally; higher the fewer outfield defenders are goal-side of the ball (see CROWD_DEFENDERS_LEFT).
func _defendersLeftDanger():
	var carrier = _ballCarrier()
	if carrier == null or not is_instance_valid(carrier) or carrier.get("myTeam") == null:
		return 0.0
	var att = carrier.myTeam
	var def = att.opponent
	if def == null:
		return 0.0
	var dir = sign(att.goalL.x - Global.ballpos.x)
	if dir == 0:
		return 0.0
	var ahead = 0
	# Outfield players on the pitch only (the bench is in the list too, off the pitch).
	for i in range(1, min(Global.squad, def.players.size())):
		if (def.players[i].translation.x - Global.ballpos.x) * dir > 0.0:
			ahead += 1
	return CROWD_DEFENDERS_LEFT.get(ahead, 0.0)

# Big moments regardless of position: shots, crosses into the box, set pieces near goal, penalties.
func _crowdMoment():
	if state == gameState.PENALTY or state == gameState.TAKEPEN or state == gameState.TAKEPENAI or Global.penShoot:
		return CROWD_PENALTY
	var gx = abs($VPC / VP / GameGroup / Goal.translation.x)
	var nearBox = (gx - abs(Global.ballpos.x)) / gx < 0.45
	if (state == gameState.CORNER or state == gameState.FREEKICK) and nearBox:
		return CROWD_SET_PIECE
	if state == gameState.GAMEON:
		if ball.state == ball.bstate.SHOOTING:
			return CROWD_SHOT
		if ball.state == ball.bstate.CROSSING and nearBox:
			return CROWD_CROSS
	return 0.0

func _fadeCrowdTension(delta):
	if crowdTension != null and crowdTension.playing:
		crowdTension.volume_db = _approachDb(crowdTension.volume_db, -60.0, delta * 3.0)
		if crowdTension.volume_db <= -59.0:
			crowdTension.stop()

# Rise quickly, settle slowly.
func _approachDb(cur, target, delta):
	var rate = 10.0 if target > cur else 4.0
	return cur + clamp(target - cur, - rate * delta, rate * delta)

func _inCareer():
	return Global.tType == 7 and Global.tournament != null and Global.tournament.has_method("buildTeam")

# A New UCL match (the menu clears the tournament, so 8v8 friendlies afterwards don't count).
func _inUCL():
	return Global.tType == 6 and Global.tournament != null and Global.tournament.has_method("simulateRound")

# Real Madrid sides losing with under 20% of the match left go into remontada mode (see Team.gd).
func _updateRemontada():
	var length = float(Global.gameLength)
	if length <= 0.0 or team1 == null or team2 == null:
		return
	var left = (gametimer.time_left + (length if half == 0 else 0.0)) / (2.0 * length)
	team1._setRemontada(_isRealMadrid(team1.tdata) and score.x < score.y and left < 0.2)
	team2._setRemontada(_isRealMadrid(team2.tdata) and score.y < score.x and left < 0.2)
	if team1.AIteam:
		team1._aiMentality(int(score.x - score.y), left)
	if team2.AIteam:
		team2._aiMentality(int(score.y - score.x), left)
	# Diomande's defensive spot follows Madrid's score (see Team._setOutlet).
	# The late lockdown only applies while the opponent has the ball; loose balls and Madrid's own
	# possession are for sprinting forward on the counter.
	var lastMinute = half == 1 and gametimer.time_left < 120.0
	if lastMinute and _inUCL():
		_madrid2017Late()
	var carrier = _ballCarrier()
	var onBall = null
	if carrier != null and is_instance_valid(carrier) and ball.state == ball.bstate.TRAPPED:
		onBall = carrier.get("myTeam")
	if _isRealMadrid(team1.tdata):
		team1._setOutlet(int(score.x - score.y), lastMinute and onBall == team2)
	if _isRealMadrid(team2.tdata):
		team2._setOutlet(int(score.y - score.x), lastMinute and onBall == team1)

# UCL quarter-finals on: 2017 Real Madrid's boosted ratings kick in for the last two minutes.
func _madrid2017Late():
	if not Global.has_meta("madrid2017Late"):
		return
	var boosted = Global.get_meta("madrid2017Late")
	Global.remove_meta("madrid2017Late")
	for t in [team1, team2]:
		if t.tdata != null and t.tdata.teamname == boosted.teamname:
			t.tdata = boosted
			for p in t.players:
				if p.has_meta("squadSlot"):
					t.setPlayerParams(p, p.get_meta("squadSlot"))

# The home ground of one of the big eight clubs ("" for anyone else).
const HOME_GROUNDS = {"barcelona": "campnou", "bayern": "allianz", "arsenal": "emirates",
	"man city": "etihad", "man utd": "oldtrafford", "psg": "parc", "atletico": "metropolitano"}
func _homeGround(td):
	if td == null:
		return ""
	if _isRealMadrid(td):
		return "bernabeu"
	var n = str(td.get("teamname")).to_lower()
	for k in HOME_GROUNDS:
		if k in n:
			return HOME_GROUNDS[k]
	return ""

func _isRealMadrid(td):
	if td == null:
		return false
	var n = str(td.get("teamname")).to_lower()
	return "real madrid" in n or "mudrid" in n

func _crowdBoost(db):
	return db + BERNABEU_CROWD_DB if Global.eightMode else db

func _startAnthem():
	if not _inUCL() or mp_replica:
		return false
	var stream = load("res://Res/ucl_anthem.mp3")
	if not stream:
		push_error("couldn't load UCL anthem")
		return false
	anthemSound = AudioStreamPlayer.new()
	anthemSound.stream = stream
	anthemSound.bus = _anthemBus()
	anthemSound.volume_db = -40.0
	$Sounds.add_child(anthemSound)
	var _a = anthemSound.connect("finished", self, "_endAnthem")
	anthemFade = Tween.new()
	$Sounds.add_child(anthemFade)
	# Fade in over the cut at 1:54; the music ends by itself at 2:55, so only a short fade there.
	var length = stream.get_length()
	anthemFade.interpolate_property(anthemSound, "volume_db", -40.0, ANTHEM_VOLUME_DB, ANTHEM_FADE_IN)
	anthemFade.interpolate_property(anthemSound, "volume_db", ANTHEM_VOLUME_DB, -40.0, ANTHEM_FADE_OUT,
		Tween.TRANS_LINEAR, Tween.EASE_IN, max(0.0, length - ANTHEM_FADE_OUT))
	anthemPlaying = true
	# The menu theme is still fading out from the scene change; cut it so the anthem plays alone.
	Global._musicOff()
	anthemSound.play()
	anthemFade.start()
	_showSkipAnthem()
	return true

# Its own layer so the button sits in the window's top-right corner (the HUD is centred).
func _showSkipAnthem():
	anthemLayer = CanvasLayer.new()
	anthemLayer.layer = 5
	add_child(anthemLayer)
	var btn = Button.new()
	btn.name = "SkipAnthem"
	btn.theme = load("res://Res/UI.tres")
	btn.text = "SKIP ANTHEM  >>"
	btn.focus_mode = Control.FOCUS_ALL
	btn.anchor_left = 1.0
	btn.anchor_right = 1.0
	btn.margin_left = -230.0
	btn.margin_right = -16.0
	btn.margin_top = 16.0
	btn.margin_bottom = 60.0
	anthemLayer.add_child(btn)
	var _b = btn.connect("pressed", self, "_skipAnthem")
	btn.grab_focus()

func _skipAnthem():
	if not anthemPlaying:
		return
	if anthemLayer != null:
		anthemLayer.queue_free()
		anthemLayer = null
	anthemFade.stop_all()
	anthemFade.interpolate_property(anthemSound, "volume_db", anthemSound.volume_db, -40.0, ANTHEM_SKIP_FADE)
	anthemFade.start()
	yield(get_tree().create_timer(ANTHEM_SKIP_FADE), "timeout")
	_endAnthem()

func _endAnthem():
	if not anthemPlaying:
		return
	anthemPlaying = false
	if anthemLayer != null:
		anthemLayer.queue_free()
		anthemLayer = null
	anthemFade.stop_all()
	anthemSound.stop()
	_restoreCrowdAfterAnthem()
	emit_signal("anthem_finished")

# Feeds the Music bus, so the music volume setting still applies.
func _anthemBus():
	if AudioServer.get_bus_index(ANTHEM_BUS) != -1:
		return ANTHEM_BUS
	var idx = AudioServer.get_bus_count()
	AudioServer.add_bus(idx)
	AudioServer.set_bus_name(idx, ANTHEM_BUS)
	AudioServer.set_bus_send(idx, "Music")
	var limiter = AudioEffectLimiter.new()
	limiter.threshold_db = -1.0
	limiter.ceiling_db = -0.3
	AudioServer.add_bus_effect(idx, limiter)
	AudioServer.set_bus_volume_db(idx, ANTHEM_BUS_GAIN_DB)
	return ANTHEM_BUS

# A temporary gain stage at the front of the Crowd bus, so the player's crowd volume setting is
# left alone.
func _duckCrowdForAnthem():
	_removeAnthemDuck()
	var idx = AudioServer.get_bus_index("Crowd")
	if idx == -1:
		return
	anthemDuck = AudioEffectAmplify.new()
	anthemDuck.volume_db = 0.0
	AudioServer.add_bus_effect(idx, anthemDuck, 0)
	anthemDuckTween = Tween.new()
	$Sounds.add_child(anthemDuckTween)
	anthemDuckTween.interpolate_property(anthemDuck, "volume_db", 0.0, ANTHEM_CROWD_DUCK_DB, 1.0)
	anthemDuckTween.start()

func _restoreCrowdAfterAnthem():
	if anthemDuck == null or anthemDuckTween == null:
		return
	anthemDuckTween.stop_all()
	anthemDuckTween.interpolate_property(anthemDuck, "volume_db", anthemDuck.volume_db, 0.0, ANTHEM_CROWD_RESTORE)
	anthemDuckTween.interpolate_callback(self, ANTHEM_CROWD_RESTORE, "_removeAnthemDuck")
	anthemDuckTween.start()

func _removeAnthemDuck():
	var idx = AudioServer.get_bus_index("Crowd")
	if idx == -1:
		return
	for i in range(AudioServer.get_bus_effect_count(idx) - 1, -1, -1):
		if AudioServer.get_bus_effect(idx, i) is AudioEffectAmplify:
			AudioServer.remove_bus_effect(idx, i)
	anthemDuck = null

func _setupMadridGoalSound():
	var stream = load("res://Res/madrid_goal.mp3")
	if not stream:
		push_error("couldn't load Madrid goal track")
		return
	madridGoalSound = AudioStreamPlayer.new()
	madridGoalSound.stream = stream
	madridGoalSound.volume_db = MADRID_GOAL_VOLUME_DB
	madridGoalSound.bus = _madridGoalBus()
	$Sounds.add_child(madridGoalSound)
	madridGoalTimer = Timer.new()
	madridGoalTimer.one_shot = true
	madridGoalTimer.wait_time = MADRID_GOAL_DELAY
	var _t = madridGoalTimer.connect("timeout", self, "_startMadridGoalTrack")
	$Sounds.add_child(madridGoalTimer)
	madridGoalFade = Tween.new()
	$Sounds.add_child(madridGoalFade)
	madridCrowdBed = AudioStreamPlayer.new()
	madridCrowdBed.stream = $Sounds / CrowdSounds.stream
	madridCrowdBed.bus = "Crowd"
	$Sounds.add_child(madridCrowdBed)

# Stadium sound for the Madrid track: echo off the far stands, a big reverb tail and a limiter
# so the extra volume never clips. It feeds the Music bus, so the music volume setting still applies.
func _madridGoalBus():
	if AudioServer.get_bus_index(MADRID_GOAL_BUS) != -1:
		return MADRID_GOAL_BUS
	var idx = AudioServer.get_bus_count()
	AudioServer.add_bus(idx)
	AudioServer.set_bus_name(idx, MADRID_GOAL_BUS)
	AudioServer.set_bus_send(idx, "Music")
	var echo = AudioEffectDelay.new()
	echo.set_dry(1.0)
	echo.set_tap1_active(true)
	echo.set_tap1_delay_ms(260.0)
	echo.set_tap1_level_db(-9.0)
	echo.set_tap1_pan(-0.4)
	echo.set_tap2_active(true)
	echo.set_tap2_delay_ms(520.0)
	echo.set_tap2_level_db(-15.0)
	echo.set_tap2_pan(0.4)
	echo.set_feedback_active(false)
	AudioServer.add_bus_effect(idx, echo)
	var reverb = AudioEffectReverb.new()
	reverb.room_size = 0.9
	reverb.damping = 0.35
	reverb.spread = 1.0
	reverb.predelay_msec = 90.0
	reverb.predelay_feedback = 0.3
	reverb.hipass = 0.15
	reverb.dry = 1.0
	reverb.wet = 0.3
	AudioServer.add_bus_effect(idx, reverb)
	var limiter = AudioEffectLimiter.new()
	limiter.threshold_db = -3.0
	limiter.ceiling_db = -0.5
	AudioServer.add_bus_effect(idx, limiter)
	return MADRID_GOAL_BUS

func _isMadrid(t):
	if t == null:
		return false
	var sn = str(t.get("shortname")).to_upper()
	var tn = str(t.get("teamname")).to_lower()
	# Real Madrid, 2017 Real Madrid, Atletico Madrid, Royal Mudrid,
	# Mudrid 2017, Mudrid 2026 and Athletic Mads
	return sn == "MAD" or "madrid" in tn or "mudrid" in tn or "athletic mads" in tn

func _playMadridGoal(teamIndex):
	if madridGoalSound == null or not atBernabeu:
		return
	if _isMadrid(Global.t1 if teamIndex == 0 else Global.t2):
		madridGoalFade.stop_all()
		madridGoalSound.stop()
		madridCrowdBed.stop()
		madridGoalActive = true
		madridGoalLeftPlay = false
		madridGoalTimer.start()

func _startMadridGoalTrack():
	if not madridGoalActive:
		return
	madridGoalSound.volume_db = MADRID_GOAL_VOLUME_DB
	madridGoalSound.play(MADRID_GOAL_START)
	madridCrowdBed.volume_db = -40.0
	madridCrowdBed.play()
	madridGoalFade.interpolate_property(madridCrowdBed, "volume_db", -40.0, _crowdBoost(MADRID_CROWD_BED_DB), MADRID_CROWD_BED_FADE_IN)
	madridGoalFade.start()

func _inPlay():
	return state == gameState.GAMEON or state == gameState.TAKEPEN or state == gameState.TAKEPENAI

# The track waits for play to stop after the goal, then fades out as soon as play resumes
# (kickoff, or the next penalty in a shootout).
func _updateMadridGoalTrack():
	if not madridGoalActive:
		return
	if not _inPlay():
		madridGoalLeftPlay = true
		return
	if not madridGoalLeftPlay:
		return
	madridGoalActive = false
	madridGoalTimer.stop()
	madridGoalFade.stop_all()
	for snd in [madridGoalSound, madridCrowdBed]:
		if snd.playing:
			madridGoalFade.interpolate_property(snd, "volume_db", snd.volume_db, -60.0, 0.8)
			madridGoalFade.interpolate_callback(snd, 0.8, "stop")
	madridGoalFade.start()

func _on_team1_scored(_body):

	gametimer.paused = true
	
	if (state != gameState.GOAL) and (Global.gameOn):
		if (half == 1):
			scoredGoal = goal1Sim
			replayCam = goal2Cams
		else:
			scoredGoal = goal2Sim
			replayCam = goal1Cams
		
		score.x += 1
		goalscorer = team1._goal_scored()
		team2._goal_conceded()
		$VPC / VP / GameGroup / Stadium._celebrate()
		$VPC / VP / GameGroup / Stadium._awayConceded()
		
		team1Scored = true
		goalScored()
		_playMadridGoal(0)
	elif Global.penShoot:

		goal1Sim._calcNet()
		if Global.penOn and kickTaker != null:
			_playMadridGoal(0 if kickTaker.myTeam == team1 else 1)
		$VPC / VP / GameGroup / Stadium._celebrate()
		$VPC / VP / GameGroup / Stadium._awayConceded()
		
		_shootoutScored()
		$Sounds / NetSounds.play()
		$Sounds / GoalSounds.play()

func _on_team2_scored(_body):
	gametimer.paused = true
	
	if (state != gameState.GOAL) and (Global.gameOn):
		if (half == 0):
			scoredGoal = goal1Sim
			replayCam = goal2Cams
		else:
			scoredGoal = goal2Sim
			replayCam = goal1Cams
		scoredGoal._calcNet()
		
		score.y += 1
		goalscorer = team2._goal_scored()
		$VPC / VP / GameGroup / Stadium._awayCelebrate()
		$VPC / VP / GameGroup / Stadium._conceded()
		
		team1._goal_conceded()
	
		team1Scored = false
		goalScored()
		_playMadridGoal(1)

func _on_Zone1_body_entered(body):
	if body != ball:
		return
	if (half > 0):
		team1._setZone(3)
		team2._setZone(1)
	else:
		team1._setZone(1)
		team2._setZone(3)

func _on_Zone2_body_entered(body):
	if body != ball:
		return
	team1._setZone(2)
	team2._setZone(2)
	

func _on_Zone3_body_entered(body):
	
	if body != ball:
		return
	if (half > 0):
		team1._setZone(1)
		team2._setZone(3)
	else:
		team1._setZone(3)
		team2._setZone(1)
	
func setControls( var t):
	fkpass = "p1_pass"
	fkchip = "p1_chip"
	fkshoot = "p1_shoot"
	if t == 2 and Global.p1human:
		fkpass = "p2_pass"
		fkchip = "p2_chip"
		fkshoot = "p2_shoot"
		

func _foul( var _position, var victim, var offender):
	cornerOn = false
	$Sounds / WhistleSounds.play()
	_crowdReact($Sounds / CrowdFoul, CROWD_REACT_DUCK_DB)
	mainCam.shake = 10
	gametimer.paused = true
	
	hud._foul()
	team1.touches.clear()
	team2.touches.clear()
	fkteam = victim.teamID
	
	fkai = victim.AIteam
	targetgoal = victim.goal
	fkLineOn = _farFK()
	_hideFkPopup()
	if not fkai:
		setControls(fkteam)
	state = gameState.FREEKICK
	
	
	
	
	
	checkBooking(state, offender)
	$Timers / Timer.wait_time = 1
	$Timers / Timer.start()
	
func _offsideCall( var victim):
	cornerOn = false
	Global.ms.offside(3 - victim.teamID)
	$Sounds / WhistleSounds.play()
	gametimer.paused = true
	hud._offside()
	fkteam = victim.teamID
	fkai = victim.AIteam
	targetgoal = victim.goal
	fkLineOn = _farFK()
	_hideFkPopup()
	if not fkai:
		setControls(fkteam)
	state = gameState.FREEKICK
	$Timers / Timer.wait_time = 1
	$Timers / Timer.start()

# --- Free kick line-ups (from too far out to shoot) ----------------------------------------------
func _farFK():
	if fkend == 0 or targetgoal == null or Global.penOn:
		return false
	return abs(targetgoal.x - resetPos.x) >= FAR_FK_DEPTH * Global.ps

func _fkTeam():
	return team1 if fkteam == 1 else team2

# Which line-up this free kick starts with: the AI picks one (usually a line); you start from the
# one you used last (the usual shape the first time) and change it with the through-ball key.
func _planFkRoutine():
	if not fkLineOn:
		fkRoutine = 0
		return
	if fkai:
		var r = randi() % 100
		fkRoutine = 0 if r < 30 else 1 + (r % 3)
	elif Global.has_meta("fkRoutinePref"):
		fkRoutine = int(Global.get_meta("fkRoutinePref"))
	else:
		fkRoutine = 0

func _thruAction():
	return fkpass.replace("pass", "thru")

func _input(event):
	if not fkLineOn or fkai or not (state == gameState.FKSETUP or state == gameState.RESTARTFK):
		return
	if event is InputEventKey and event.is_pressed() and not event.is_echo() and event.is_action_pressed(_thruAction()):
		_cycleFkRoutine()

func _cycleFkRoutine():
	fkRoutine = (fkRoutine + 1) % FK_ROUTINES.size()
	Global.set_meta("fkRoutinePref", fkRoutine)
	_fkTeam()._replanFkLine()
	_showFkPopup()
	hud._hideScorer()
	state = gameState.FKSETUP
	$Timers / Timer.wait_time = 0.1
	$Timers / Timer.start()

# Flash a short message on screen for a move the human player just pulled off.
func _flashMove(text):
	if hud != null and hud.has_method("_flash"):
		hud._flash(text)

func _showCornerHint():
	if hud == null or not hud.has_method("_cornerHint"):
		return
	var t = _fkTeam()
	if fkai:
		hud._cornerHint(str(t.tdata.shortname) + " CORNER", "")
	else:
		var key = "<" + OS.get_scancode_string(Global.config.get_value("game", "chipk")) + ">"
		hud._cornerHint("CORNER", "move the marker, " + key + " to cross")

# --- Corner marker -----------------------------------------------------------------------------
# While you take a corner a marker shows where the ball will land; steer it with the direction
# keys and cross with chip (Player.chipPass aims at it).
# From the corner being given until it's over, for the camera.
func _cornerView():
	if not cornerOn or team1 == null or team2 == null:
		return false
	if state == gameState.CORNER or state == gameState.RESTARTFK or state == gameState.RESTARTFKAI:
		return true
	return state == gameState.GAMEON and (team1.isCorner or team2.isCorner)

var cornerAim = null
var cornerMarker = null
var cornerMarkerT = 0.0
const MARKER_SPEED = 32.0

func _marker():
	if cornerMarker == null or not is_instance_valid(cornerMarker):
		cornerMarker = Spatial.new()
		var mat = SpatialMaterial.new()
		mat.flags_unshaded = true
		mat.flags_transparent = true
		mat.albedo_color = Color(0.12, 0.96, 0.51, 0.85)
		var ring = MeshInstance.new()
		var cm = CylinderMesh.new()
		cm.top_radius = 6.0 * Global.ps
		cm.bottom_radius = 6.0 * Global.ps
		cm.height = 0.2
		cm.radial_segments = 32
		ring.mesh = cm
		ring.material_override = mat
		cornerMarker.add_child(ring)
		var hole = MeshInstance.new()
		var hm = CylinderMesh.new()
		hm.top_radius = 4.8 * Global.ps
		hm.bottom_radius = 4.8 * Global.ps
		hm.height = 0.3
		hm.radial_segments = 32
		hole.mesh = hm
		var hmat = SpatialMaterial.new()
		hmat.flags_unshaded = true
		hmat.flags_transparent = true
		hmat.albedo_color = Color(0.12, 0.96, 0.51, 0.22)
		hole.material_override = hmat
		hole.translation.y = 0.05
		cornerMarker.add_child(hole)
		var dot = MeshInstance.new()
		var dm = CylinderMesh.new()
		dm.top_radius = 1.1 * Global.ps
		dm.bottom_radius = 1.1 * Global.ps
		dm.height = 0.5
		dot.mesh = dm
		var dmat = SpatialMaterial.new()
		dmat.flags_unshaded = true
		dmat.albedo_color = Color(1, 1, 1, 1)
		dot.material_override = dmat
		dot.translation.y = 0.1
		cornerMarker.add_child(dot)
		$VPC / VP / GameGroup.add_child(cornerMarker)
	return cornerMarker

func _cornerMarkerTick(delta):
	var active = cornerOn and not fkai and (state == gameState.CORNER or state == gameState.RESTARTFK)
	if not active:
		cornerAim = null
		if cornerMarker != null and is_instance_valid(cornerMarker):
			cornerMarker.visible = false
		return
	var t = _fkTeam()
	var ps = Global.ps
	var inward = - sign(t.goal.x)
	var m = _marker()
	if cornerAim == null:
		# start on the penalty spot
		cornerAim = Vector3(t.goal.x + inward * 36.0 * ps, 0.0, 0.0)
	var d = Vector2.ZERO
	if Input.is_action_pressed("p1_left"):
		d.x -= 1.0
	if Input.is_action_pressed("p1_right"):
		d.x += 1.0
	if Input.is_action_pressed("p1_up"):
		d.y -= 1.0
	if Input.is_action_pressed("p1_down"):
		d.y += 1.0
	var kt = kickTaker
	if kt != null and kt.get("myC") != null:
		var jx = Input.get_joy_axis(kt.myC, 0)
		var jy = Input.get_joy_axis(kt.myC, 1)
		if abs(jx) > 0.2:
			d.x += jx
		if abs(jy) > 0.2:
			d.y += jy
	if Global.touchPad.isActive():
		var tp = Global.touchPad.get_force()
		d += Vector2(tp.x, - tp.y)
	if d.length() > 1.0:
		d = d.normalized()
	# Move it the way the keys point on screen, whichever way the camera faces.
	var mv = Vector3(d.x, 0.0, d.y)
	var cam = $VPC / VP.get_camera()
	if cam != null:
		var r = cam.global_transform.basis.x
		r.y = 0.0
		var f = - cam.global_transform.basis.z
		f.y = 0.0
		if r.length() > 0.01 and f.length() > 0.01:
			mv = r.normalized() * d.x - f.normalized() * d.y
	cornerAim.x += mv.x * MARKER_SPEED * ps * delta
	cornerAim.z += mv.z * MARKER_SPEED * ps * delta
	# stay in the box area: from the goal area out to the edge of the box and a bit beyond
	var depth = clamp((cornerAim.x - t.goal.x) * inward, 4.0 * ps, 62.0 * ps)
	cornerAim.x = t.goal.x + inward * depth
	cornerAim.z = clamp(cornerAim.z, - 40.0 * ps, 40.0 * ps)
	m.visible = true
	cornerMarkerT += delta * 4.0
	m.translation = Vector3(cornerAim.x, 0.15, cornerAim.z)
	var s = 1.0 + 0.08 * sin(cornerMarkerT)
	m.scale = Vector3(s, 1.0, s)

func _hideFkPopup():
	fkPopupToken += 1
	if fkPopup != null and is_instance_valid(fkPopup):
		fkPopup.visible = false

func _showFkPopup():
	if not fkLineOn:
		_hideFkPopup()
		return
	if fkPopup == null or not is_instance_valid(fkPopup):
		fkPopup = load("res://Scenes/FkLineup.gd").new()
		hud.add_child(fkPopup)
		fkPopup.rect_position = Vector2(14, 92)
		fkPopup.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var team = _fkTeam()
	var ps = Global.ps
	var spots = []
	for pid in team.fkLineSpots:
		var s = team.fkLineSpots[pid]
		var depth = abs(team.goal.x - s.x) / ps
		if depth <= 110.0:
			spots.append(Vector2(s.z / ps, depth))
	var kick = Vector2(resetPos.z / ps, abs(team.goal.x - resetPos.x) / ps)
	var hint = ""
	if not fkai:
		var key = "<" + OS.get_scancode_string(Global.config.get_value("game", "thruk")) + ">"
		hint = key + " change line-up"
	var title = "SET PIECE LINE-UP" if not fkai else str(team.tdata.shortname) + " SET PIECE"
	var font = hud.get_node("goalscorer").get("custom_fonts/font")
	fkPopup.setup(font, FK_ROUTINES[fkRoutine], kick, spots, hint, sign(team.goal.x), title)
	fkPopup.visible = true
	fkPopupToken += 1
	if fkai:
		var tok = fkPopupToken
		yield(get_tree().create_timer(4.0), "timeout")
		if tok == fkPopupToken and fkPopup != null and is_instance_valid(fkPopup):
			fkPopup.visible = false

func _penalty( var offender, var fteam):
	$Sounds / WhistleSounds.play()
	_crowdReact($Sounds / CrowdFoul, CROWD_REACT_DUCK_DB)
	hud._penalty()
	$VPC / VP / GameGroup / Stadium._celebrate()
	gametimer.paused = true
	mainCam.shake = 10
	
	fkLineOn = false
	_hideFkPopup()
	state = gameState.PENALTY
	ball._initialize()
	resetPos = Vector3( - 100 * Global.ps * penend, 1, 0)
	fkai = offender
	
	fkteam = fteam
	
	if ( not fkai):
		setControls(fkteam)
	$Timers / Timer.wait_time = 2
	$Timers / Timer.start()
	
func _shootout():
	
	
	Global.isPenalties = true
	team1.goal = $VPC / VP / GameGroup / Goal / Center.get_global_transform().origin
	team1.goalL = $VPC / VP / GameGroup / Goal / Left.get_global_transform().origin
	team1.goalR = $VPC / VP / GameGroup / Goal / Right.get_global_transform().origin
	team2.goal = $VPC / VP / GameGroup / Goal / Center.get_global_transform().origin
	team2.goalL = $VPC / VP / GameGroup / Goal / Left.get_global_transform().origin
	team2.goalR = $VPC / VP / GameGroup / Goal / Right.get_global_transform().origin
	team1.dGoal = $VPC / VP / GameGroup / Goal / Center.get_global_transform().origin
	team2.dGoal = $VPC / VP / GameGroup / Goal / Center.get_global_transform().origin
	hud._penaltyShootout()
	team1._shootout()
	team2._shootout()
	shootoutCount = 0
	if not team1.AIteam:
		fkteam = 1
	else:
		fkteam = 2
	state = gameState.SHOOTOUT
	resetPos = Vector3( - 100 * Global.ps, 0.5, 0.0)
	ball._initialize()
	$Timers / Timer.wait_time = 2
	$Timers / Timer.start()
	targetgoal = team1.goal
	

func _on_GameTime_timeout():
	
	
	if Global.halfDone:
		# Added time is up, but the ref lets an attack play out (a little, never forever).
		var advMax = max(2.0, float(Global.gameLength) / 30.0)
		if advantageExtra < advMax and _attackOn():
			var step = advMax / 4.0
			advantageExtra += step
			stoppageLen += step
			gametimer.wait_time = step
			gametimer.start()
			return
		gametimer.stop()
		stoppageLen = 0.0
		addedMins = 0
		advantageExtra = 0.0
		_halfOver()
	else:
		hud._injuryTime()
		Global.halfDone = true
	
		# 2 to 5 minutes of added time, at the match's own speed
		gametimer.wait_time = max(3.0, float(Global.gameLength) * rand_range(0.045, 0.11))
		stoppageLen = gametimer.wait_time
		advantageExtra = 0.0
		addedMins = max(1, int(round(stoppageLen * 45.0 / max(float(Global.gameLength), 1.0))))
		gametimer.start()

# --- Match clock ---------------------------------------------------------------------------
# The clock reads 0-45 in the first half and 45-90 in the second, sped up to the match length;
# added time carries on past 45 / 90 with the board showing how much was added.
var stoppageLen = 0.0
var addedMins = 0
var advantageExtra = 0.0
func _matchMinutes():
	var L = max(float(Global.gameLength), 1.0)
	var base = 45.0 * half
	if half == 1 and halftime:
		return 45.0
	if gametimer.is_stopped():
		# between halves the clock rests on 45:00; at the final whistle on 90:00
		if state == gameState.GAMEOVER or state == gameState.WINNER:
			return 90.0
		return base
	if Global.halfDone:
		return base + 45.0 + max(stoppageLen - gametimer.time_left, 0.0) * 45.0 / L
	return base + clamp(L - gametimer.time_left, 0.0, L) * 45.0 / L

func _showClock():
	var m = _matchMinutes()
	hud._updateClock(int(m), int(fmod(m * 60.0, 60.0)), addedMins if Global.halfDone else 0)

# An attack is on: a side has the ball (or it is in flight to them) in the final third.
func _attackOn():
	if not Global.gameOn or state != gameState.GAMEON or team1 == null or team2 == null:
		return false
	var bx = Global.ballpos.x
	if abs(bx) < 70.0 * Global.ps:
		return false
	for t in [team1, team2]:
		if sign(t.goal.x) != sign(bx):
			continue
		if t.posession or ball._isShooting() or ball._isCrossing():
			return true
		if ball._isFree() and abs(bx) > 100.0 * Global.ps:
			return true
	return false
	
	
	
func _halfOver():
	
	$Sounds / WhistleSounds.play()
	
	if half == 0:
		Global.gameOn = false
		$Sounds / CrowdApplause.playing = true
		state = gameState.HALFTIME
		hud._showHalfTime()
		ball._initialize()
		team1._halfTime()
		team2._halfTime()
		Global.halfDone = false
		_setupSecondHalf()
		
		
	else:
		Global.gameOn = false
		state = gameState.GAMEOVER
		
		var pts = 0
		
		if fullTimeScore == null:
			fullTimeScore = Vector2(score.x, score.y)
		# Add the first leg once: after a shootout this runs again, and adding it twice could
		# hand the tie to the side that lost the shootout.
		if Global.tournament and Global.tournament.leg == 2 and not firstLegAdded:
			firstLegAdded = true
			score.x += Global.tournament.aggscore.y
			score.y += Global.tournament.aggscore.x

		
		# No tournament (e.g. a friendly after a cup set doShootout) means no shootout;
		# reading .leg on null here used to freeze the game at full time.
		if score.x != score.y or not Global.doShootout or Global.tournament == null or Global.tournament.leg == 1:
			
			_gameOver()
			ball._initialize()
			if score.x > score.y:
				$VPC / VP / GameGroup / Stadium._celebrate()
				$Sounds / GoalSounds.play()
				team1._fullTime(true)
				team2._fullTime(false)
				if team1._isHumanSide():
					Global.stats.stats_dict.wins += 1
					Global.stats.stats_dict.goals_for += score.x
					Global.stats.stats_dict.goals_against += score.y
					pts = 3
				else:
					if Global.tournament:
						hud._showReplayButton()
					Global.stats.stats_dict.defeats += 1
					Global.stats.stats_dict.goals_against += score.x
					Global.stats.stats_dict.goals_for += score.y
			elif score.y > score.x:
				$VPC / VP / GameGroup / Stadium._awayCelebrate()
				team1._fullTime(false)
				team2._fullTime(true)
				if team1._isHumanSide():
					Global.stats.stats_dict.defeats += 1
					Global.stats.stats_dict.goals_against += score.y
					Global.stats.stats_dict.goals_for += score.x
					if Global.tournament:
						hud._showReplayButton()
				else:
					Global.stats.stats_dict.wins += 1
					Global.stats.stats_dict.goals_for += score.y
					Global.stats.stats_dict.goals_against += score.x
					$Sounds / GoalSounds.play()
					pts = 3
			else:
				
				team1._fullTime(false)
				team2._fullTime(false)
				if team1._isHumanSide():
					Global.stats.stats_dict.goals_against += score.y
					Global.stats.stats_dict.goals_for += score.x
				else:
					Global.stats.stats_dict.goals_for += score.y
					Global.stats.stats_dict.goals_against += score.x
				pts = 1
				Global.stats.stats_dict.draws += 1
				
			Global.stats.stats_dict.games_completed += 1
			# A career match counts the moment it ends; quitting early doesn't count.
			if _inCareer():
				Global.tournament._gamePlayed(score, false, fullTimeScore)
			
			if Global.final:
				# The final ends in the trophy ceremony and then the menu, never back at the New UCL
				# screen, so record its result (and the champion) now.
				if _inUCL():
					Global.tournament._gamePlayed(score)
				state = gameState.WINNER
				$Timers / Timer.wait_time = 4
				$Timers / Timer.start()
			
			elif Global.tType == 1:
				if Global.tournament:
					if Global.tournament._didWeWin(pts):
						state = gameState.WINNER
						$Timers / Timer.wait_time = 4
						$Timers / Timer.start()
					else:
						hud._showFullTime(score, not team1._isHumanSide(), false)
			else:
				var tg = false
				if Global.tournament:
					tg = true
				hud._showFullTime(score, not team1._isHumanSide(), tg)
		
		else:
			_shootout()
		
func _setCurrentPlayer( var team, var id):
	hud._setCPlayer(team, id)
	
func throwin( var las):
	
	
	gametimer.paused = true
	$Sounds / WhistleSounds.play()
	Global.gameOn = false
	# where it crossed the line, not wherever it has rolled since
	resetPos = ball.oobpos if ball.oobpos != Vector3.ZERO else Global.ballpos
	resetPos.x = clamp(resetPos.x, - 135.0 * Global.ps, 135.0 * Global.ps)
	resetPos.z = sign(resetPos.z) * 92 * Global.ps
	resetPos.y = 0.1
	ball.pinAt = resetPos
	state = gameState.THROWIN
	hud._throwin()
	cornerOn = false
	
	var side = 1
	if abs(Global.ballpos.z) > Global.ballpos.z:
		side = 0
	var lastteam = las.myTeam.teamID
	if lastteam == 1:
		team1._defendThrowin()
		team2._throwin(side, resetPos)
		fkai = team2.AIteam
		fkteam = 2
	else:
		fkteam = 1
		team2._defendThrowin()
		team1._throwin(side, resetPos)
		fkai = team1.AIteam
	
	if ( not fkai):
			setControls(fkteam)
	
	
	
	
	ball.linear_velocity = Vector3.ZERO
	
	checkSub(state)
	$Timers / Timer.wait_time = 1
	$Timers / Timer.start()
	
func checkCorner( var las):
	
	
		
	
	gametimer.paused = true
	Global.gameOn = false
	$Sounds / WhistleSounds.play()
	ball.trail.render = false
	
	var side = 1
	if abs(Global.ballpos.z) > Global.ballpos.z:
		side = 0
	
	var lastteam = las.myTeam.teamID
	var cstate = 0
	var e = 0
	
	if Global.ballpos.x < 0:
		e = 1
		if lastteam != 2:
				
			cstate = 1
			if half > 0:
				cstate = 3
		else:
				
			cstate = 2
			if half > 0:
				cstate = 0
	else:
		if lastteam != 2:
			cstate = 3
			if half > 0:
				cstate = 1
		else:
			cstate = 0
			if half > 0:
				cstate = 2
	
	if lastteam == 2 and ( not team1.AIteam):
		setControls(1)
	if lastteam == 1 and ( not team2.AIteam):
		setControls(2)
	
	ball.offsideExempt = true
	cornerOn = false
	match cstate:
		0:
			team1._corner(side, e)
			Global.ms.corner(1)
			cornerOn = true
			fkteam = 1
			fkai = team1.AIteam
			_showCornerHint()
			team2._defendCorner()
			state = gameState.CORNER
			hud._corner()
			targetgoal = team1.goal
			fkai = team1.AIteam
			fkteam = 1
		1:
			team2._corner(side, e)
			Global.ms.corner(2)
			cornerOn = true
			fkteam = 2
			fkai = team2.AIteam
			_showCornerHint()
			team1._defendCorner()
			hud._corner()
			state = gameState.CORNER
			targetgoal = team2.goal
			fkai = team2.AIteam
			fkteam = 2
		2:
			team1._goalkick(side, e)
			team2._defendGoalkick()
			state = gameState.GOALKICK
			targetgoal = team1.goal
			fkai = team1.AIteam
			hud._goalkick()
			_applause()
			fkteam = 1
		3:
			team2._goalkick(side, e)
			team1._defendGoalkick()
			state = gameState.GOALKICK
			targetgoal = team2.goal
			hud._goalkick()
			_applause()
			fkai = team2.AIteam
			fkteam = 2
	
	checkSub(state)
	$Timers / Timer.wait_time = 1
	$Timers / Timer.start()
	
	
func _oob( var lst):
	
	
	
	if state != gameState.GAMEON:
		return
	Global.ms.deadBall()
	if abs(ball.oobpos.z) > 90.0 * Global.ps:
		throwin(lst)
	
	else:
		checkCorner(lst)

func _oof():
	$Sounds / OofSound.playing = true
func _slide():
	if rand_range(0, 1) > 0.5:
		$Sounds / SlideSound.playing = true
	else:
		$Sounds / SlideSound2.playing = true
func _hitP():
	$VPC / VP / GameGroup / HitFX.translation = Global.ballpos
	$VPC / VP / GameGroup / HitFX / Particles.emitting = Global.doParticles
	
	team1.pplayer = null
	team2.pplayer = null
	team1._rebound()
	team2._rebound()
	
func _catch():
	_crowdReact($Sounds / CrowdBigOOH, CROWD_REACT_DUCK_DB)
	_applause()
func _crowdooh():
	_crowdReact($Sounds / CrowdBigOOH, CROWD_REACT_DUCK_DB)
	_applause()
func _cross():
	_crowdReact($Sounds / CrowdCross, CROWD_CROSS_DUCK_DB)
func _applause():
	_crowdReact($Sounds / CrowdApplause, CROWD_APPLAUSE_DUCK_DB)
	$VPC / VP / GameGroup / Stadium._applause()
# Plays a crowd reaction and ducks the background murmur under it (the deepest duck wins).
func _crowdReact(snd, duckDb):
	snd.play()
	if duckDb < crowdDuck:
		crowdDuck = duckDb
	var hold = CROWD_DUCK_HOLD_MAX
	if snd.stream != null:
		hold = min(snd.stream.get_length(), CROWD_DUCK_HOLD_MAX)
	crowdDuckHold = max(crowdDuckHold, hold)
func setupWeather():

	$ViewportContainer / Viewport.set_update_mode(Viewport.UPDATE_ONCE)
	
	sprites.append($ViewportContainer / Viewport / TextureRect / P0)
	for i in range(1, 2 * Global.squad):
		var s = $ViewportContainer / Viewport / TextureRect / P0.duplicate()
		sprites.append(s)
		$ViewportContainer / Viewport / TextureRect.add_child(sprites[i])

func doWeather():
	
	var x = 0
	var y = 0
	for i in range(0, Global.squad):
		
		x = range_lerp(team1.players[i].translation.x, - 150, 150, 0, 2048)
		y = range_lerp(team1.players[i].translation.z, - 100, 100, 0, 1024)
		sprites[i].position.x = x
		sprites[i].position.y = y
		sprites[i].rotation_degrees = - team1.players[i].rotation_degrees.y
		x = range_lerp(team2.players[i].translation.x, - 150, 150, 0, 2048)
		y = range_lerp(team2.players[i].translation.z, - 100, 100, 0, 1024)
		sprites[i + Global.squad].position.x = x
		sprites[i + Global.squad].position.y = y
		sprites[i + Global.squad].rotation_degrees = - team2.players[i].rotation_degrees.y
		
		
		
	if Global.ballpos.y < 0.5:
		$ViewportContainer / Viewport / TextureRect / Ball.visible = true
		
		x = range_lerp(Global.ballpos.x, - 150, 150, 0, 2048)
		y = range_lerp(Global.ballpos.z, - 100, 100, 0, 1024)
		$ViewportContainer / Viewport / TextureRect / Ball.position = Vector2(x, y)
		
	else:
		$ViewportContainer / Viewport / TextureRect / Ball.visible = false
		
	$ViewportContainer / Viewport.set_update_mode(Viewport.UPDATE_ONCE)
	$ViewportContainer / Viewport / TextureRect / TextureRect.visible = false
	
func goShootoutT1():
	
	hud._setCPlayer(1, kickTaker.myID)
	if kickTaker:
		kickTaker.AI._shootout()
	var kp = shootoutCount / 2
	# Team._shootoutOrder wraps round once everyone fit to kick has had a go.
	kickTaker = kickTeam._shootoutKick(kp)
	saveTeam._shootoutDefend()
	if Global.teamsReady[0] and Global.teamsReady[1]:
		
		ball._initialize()
		ball.translation = resetPos
		Global.penOn = true
		$VPC / VP / GameGroup / Goal / Target.visible = true
		$Sounds / WhistleSounds.play()
		if kickTeam.AIteam:
			state = gameState.TAKEPENAI
		else:
			state = gameState.TAKEPEN
		$Timers / Timer.wait_time = 1.0
		$Timers / Timer.start()
	else:
		$Timers / Timer.start()
	

func goShootoutT2():
	if kickTaker:
		kickTaker.AI._shootout()

	
	var kp = shootoutCount / 2
	# Team._shootoutOrder wraps round once everyone fit to kick has had a go.
	kickTaker = team2._shootoutKick(kp)
	
	hud._setCPlayer(2, kickTaker.myID)
	
	team1._shootoutDefend()
	kickTeam = team2
	saveTeam = team1
	if Global.teamsReady[0] and Global.teamsReady[1]:
		
		ball._initialize()
		ball.translation = resetPos
		Global.penOn = true
		
		
		
		$Sounds / WhistleSounds.play()
		if team2.AIteam:
			state = gameState.TAKEPENAI
		else:
			state = gameState.TAKEPEN
		$Timers / Timer.wait_time = 1.0
		$Timers / Timer.start()
	else:
	
		$Timers / Timer.start()
	

func startShootout():
	
	
	if Global.teamsReady[0] and Global.teamsReady[1]:
		goal1Sim._endNet()
		Global.penShoot = true
		Global.teamsReady[0] = false
		Global.teamsReady[1] = false
		
		$VPC / VP / GameGroup / PenaltyCams / CameraP1.current = true
		penTarget = $VPC / VP / GameGroup / Goal / Target
		$Sounds / WhistleSounds.play()
		if shootoutCount % 2 == 0:
			kickTeam = team1
			saveTeam = team2
			state = gameState.T1TAKE
		else:
			kickTeam = team2
			saveTeam = team1
			state = gameState.T1TAKE
		$Timers / Timer.wait_time = 0.25
		$Timers / Timer.start()
	else:
		$Timers / Timer.wait_time = 0.25
		$Timers / Timer.start()
func takePen():
	
	
	
	
	if Input.is_action_pressed(fkshoot):
		
		
		Global.ballpos = resetPos
		saveTeam.players[0].AI._defendPen(saveTeam.AIteam)
		
		kickTaker._loseControl()
		kickTaker.isAI = true
		kickTaker.AI.fkdir = fkdir
		kickTaker.AI._freeKickTaker(0, false)
		hud._hideScorer()
		yield(get_tree().create_timer(0.5), "timeout")
		$Timers / ShootoutTimer.start()
		kickTaker.canControl = true
		
	else:
		
		var mov = Vector2(0, 0)
		mov.x = Input.get_joy_axis(kickTaker.myC, 1)
		mov.y = Input.get_joy_axis(kickTaker.myC, 0)
		if Global.touchPad.isActive():
			var m = Global.touchPad.get_force()
			mov.y += m.x
			mov.x -= m.y
			
		if (Input.is_action_pressed("p1_left")):
			fkmov.y -= 0.2
		elif (Input.is_action_pressed("p1_right")):
			fkmov.y += 0.2
		if (Input.is_action_pressed("p1_up")):
			fkmov.x += - 0.2
		elif (Input.is_action_pressed("p1_down")):
			fkmov.x += 0.2
		mov += fkmov
		fkmov *= 0.95
		if ( not kickTeam.AIteam):
			penTarget.translation = Vector3(0.0, max(2.0, - mov.x * 8), - mov.y * 14.0)
		fkdir = Vector3(0, - mov.x, mov.y)
		
		$Timers / Timer.wait_time = 0.1
		$Timers / Timer.start()
func takePenAI():
	
	
	
	
	saveTeam.players[0].AI._defendPen(saveTeam.AIteam)
	Global.ballpos = resetPos
	
	$Sounds / WhistleSounds.play()
	kickTaker._loseControl()
	kickTaker.isAI = true
	
	kickTaker.AI.fkdir = fkdir
	kickTaker.AI._freeKickTaker(0, false)

	hud._hideScorer()
	yield(get_tree().create_timer(0.6), "timeout")
	$Timers / ShootoutTimer.start()
	kickTaker.canControl = true
	
func resetKick():
	
	
	if kickTeam.AIteam:
		hud._pressToRestartPen()
	else:
		hud._pressToRestartPenDefend()
	penTarget.visible = true
	kickTeam.players[0].AI._defendPen(kickTeam.AIteam)
	saveTeam.players[0].AI._shootout()
	kickTaker.AI._shootout()
	shootoutCount += 1
	if shootoutCount > 9 and shootoutCount % 2 == 0:
		hud._suddenDeath()
	
	
	state = gameState.SHOOTOUT
	$Timers / Timer.start()
func _shootoutScored():
	
	if not Global.penOn:
		return
	Global.penOn = false
	hud._updateShootout(shootoutCount, true)
	
	var winner = hud._checkScores()
	if winner > 0:
		_shootoutOver(winner)
		return
	
	kickTaker.AI._celebratePen()
	
	
	
	yield(get_tree().create_timer(2.0), "timeout")
	resetKick()
func _shootoutMissed():
	
	if not Global.penOn:
		return
	
	Global.penOn = false
	kickTaker.AI._missed()
	saveTeam.players[0].AI._resetKeeper()
	hud._updateShootout(shootoutCount, false)
	var winner = hud._checkScores()
	if winner > 0:
		_shootoutOver(winner)
		return
	
	
	
	
	
	yield(get_tree().create_timer(2.0), "timeout")
	resetKick()
func _shootoutOver( var winner):
	mainCam.current = true
	$Sounds / GoalSounds.play()
	state = gameState.GAMEOVER
	Global.penShoot = false
	Global.penOn = false
	if winner == 1:
		team1._fullTime(true)
		team2._fullTime(false)
		mainCam._setTarget(team1.players[0])
	else:
		team1._fullTime(false)
		team2._fullTime(true)
		mainCam._setTarget(team2.players[0])
	
	score += hud._getFinalScore()
	
	
	yield(get_tree().create_timer(6), "timeout")
	
	_halfOver()

func _on_ShootoutTimer_timeout():
	
	if (Global.penOn):
		_shootoutMissed()


func checkSub( var cstate):
	
	
	if needSub:
		nextState = cstate
		state = gameState.DOSUB
		mainCam._setTarget(subteam.players[cplayer])
		
		hud._substitution()
		
		subteam.players[cplayer].AI._subOff(splayer)
	
		

		

func doSub():
	
	
	
	if subteam.players[cplayer].AI._offField(splayer):
		subteam.players[splayer].AI._subOn(cplayer)
		
		var tmp = subteam.players[cplayer]
		subteam.players[cplayer] = subteam.players[splayer]
		subteam.players[splayer] = tmp
		state = gameState.SUBON
		subteam.players[cplayer].myID = cplayer
		mainCam._setTarget(subteam.players[splayer])
		hud._swapPNames()
	$Timers / Timer.wait_time = 0.5
	$Timers / Timer.start()
		
func subOn():
	
		
	if subteam.players[cplayer].AI._onField():
		
		state = nextState
		needSub = false
		mainCam._setTarget(ball)
		
	$Timers / Timer.wait_time = 0.5
	$Timers / Timer.start()
	

func _doSubs():
	
	
	if team1.AIteam:
		subteam = team2
	else:
		subteam = team1
	mainCam._setTarget(subteam.players[1])
	mainCam.fov = 25
	mainCam.limitZ = 100 * Global.ps
func _pickSub( var i):
	
	
	mainCam._setTarget(subteam.players[i])
	return true
func _setSub( var cp, var sp, var _te):
	needSub = true
	cplayer = cp
	splayer = sp
	mainCam._setLimits()
	mainCam._setTarget(ball)
	if not Global.gameOn and state != gameState.REPLAY:
		checkSub(state)
		$Timers / Timer.wait_time = 1
		$Timers / Timer.start()
	
func _cancelSub():
	mainCam._setLimits()
	mainCam._setTarget(ball)
	



func checkBooking( var cstate, var offender):
		
	
	if ref._bookPlayer(offender, _lastDefender(offender)):
		bookingWaitTicks = 0
		nextState = cstate
		offender.AI._bookMe()
		state = gameState.BOOKING
		mainCam._setTarget(offender)
		mainCam.fov = 35
	
	
# True when no outfield team-mate of the offender is nearer his own goal than he is.
func _lastDefender(p):
	var tm = p.myTeam
	if tm == null:
		return false
	var mine = p.translation.distance_squared_to(tm.dGoal)
	for i in range(1, Global.squad):
		var o = tm.players[i]
		if o != p and o.carded < 2 and o.translation.distance_squared_to(tm.dGoal) < mine:
			return false
	return true

func _doneBooking():
	# Called by the referee (yellow) or the sent-off player (red); only act once.
	if state != gameState.BOOKING:
		return
	state = nextState
	mainCam._setLimits()
	mainCam._setTarget(ball)
	$Timers / Timer.wait_time = 0.5
	$Timers / Timer.start()
	
func bookingPlayer():
	# Safety net: if the card scene stalls (~12 s), finish the booking and play on.
	bookingWaitTicks += 1
	if bookingWaitTicks > 24:
		bookingWaitTicks = 0
		if ref.offender:
			ref.card.visible = false
			ref.anim = false
			ref.changeState(ref.tostate)
			ref.offender._loseControl()
			ref.offender = null
		_doneBooking()
		return
	$Timers / Timer.wait_time = 0.5
	$Timers / Timer.start()
func doWinner():
	hud._hideFullTime()
	$VPC / VP / Particles.emitting = true
	$VPC / VP / Particles.visible = true
	
	
	var wteam = team1
	if score.y > score.x:
		wteam = team2
	ball._initialize()
	recording = false
	ball.translation = Vector3(65, 0, 80)
	Global.ballpos = ball.translation
	
	var tourney = Global.tournament.cup
	
	
	match tourney:
		0:
			Global.stats.stats_dict.amcups += 1
		1:
			Global.stats.stats_dict.procups += 1
		2:
			Global.stats.stats_dict.chumpcups += 1
		3:
			Global.stats.stats_dict.intcups += 1
		4:
			Global.stats.stats_dict.globalcups += 1
	$VPC / VP / ChampBanner.get_active_material(0).uv1_offset = Vector3(0.0, tourney * 0.2, 0.0)
	$VPC / VP / Cups._showCup(tourney)
	if Global.tType == 4:
		$VPC / VP / ChampBanner.get_active_material(0).uv1_offset = Vector3(0.0, 0.4, 0.0)
		$VPC / VP / Cups._showCup(3)
	$VPC / VP / ChampBanner.visible = true
	$VPC / VP / GameGroup / AltCameras / WinnerCamera.current = true
	
	$VPC / VP / Cups.visible = true
	wteam._winners()
	_trophyCelebration(wteam)
	
# Trophy lift: the cup rises out of the pitch with a little overshoot, then spins and bobs;
# confetti in gold, white and the winners' colours, fireworks behind it, a slow camera push-in
# and a big roar.
const TROPHY_LIFT_TIME = 1.6
const FIREWORK_COLORS = [Color(1.0, 0.85, 0.3), Color(1.0, 1.0, 1.0), Color(0.55, 0.35, 1.0), Color(0.3, 0.8, 1.0)]
func _trophyCelebration(wteam):
	var cup = $VPC / VP / Cups
	var tw = Tween.new()
	add_child(tw)
	var base = cup.translation
	var size = cup.scale
	cup.translation = base - Vector3(0, 6, 0)
	cup.scale = size * 0.15
	tw.interpolate_property(cup, "translation", cup.translation, base + Vector3(0, 1.5, 0), TROPHY_LIFT_TIME, Tween.TRANS_BACK, Tween.EASE_OUT)
	tw.interpolate_property(cup, "scale", cup.scale, size, TROPHY_LIFT_TIME, Tween.TRANS_BACK, Tween.EASE_OUT)
	var cam = $VPC / VP / GameGroup / AltCameras / WinnerCamera
	tw.interpolate_property(cam, "fov", cam.fov, cam.fov - 14.0, 7.0, Tween.TRANS_SINE, Tween.EASE_IN_OUT)
	tw.start()
	$Sounds / GoalSounds.play()
	$Sounds / CrowdApplause.play()
	var shirt = Global.t1.Shirt1Color if wteam == team1 else Global.t2.Shirt1Color
	var vp = $VPC / VP
	for c in [Color(1.0, 0.82, 0.25), Color(1.0, 1.0, 1.0), shirt]:
		vp.add_child(_confetti(base + Vector3(0, 22, 0), c))
	_spinTrophy(cup, base + Vector3(0, 1.5, 0))
	for i in range(6):
		yield(get_tree().create_timer(0.9 + i * 0.75), "timeout")
		if not is_inside_tree():
			return
		var at = base + Vector3(rand_range(-35, 35), rand_range(14, 24), rand_range(-70, -45))
		vp.add_child(_firework(at, FIREWORK_COLORS[i % FIREWORK_COLORS.size()] if i % 3 else shirt))

func _spinTrophy(cup, top):
	yield(get_tree().create_timer(TROPHY_LIFT_TIME), "timeout")
	var t = 0.0
	# Spin the cup model itself (its own centre), not the holder, so it stays in place.
	var model = cup.get_node_or_null("Cups")
	while is_inside_tree() and cup.visible:
		var dt = get_process_delta_time()
		t += dt
		(model if model else cup).rotate_y(dt * 0.9)
		cup.translation = top + Vector3(0, sin(t * 2.2) * 0.35, 0)
		yield(get_tree(), "idle_frame")

func _particleMaterial():
	var m = SpatialMaterial.new()
	m.flags_unshaded = true
	m.vertex_color_use_as_albedo = true
	m.params_cull_mode = SpatialMaterial.CULL_DISABLED
	m.flags_transparent = true
	return m

func _confetti(at, col):
	var p = CPUParticles.new()
	p.translation = at
	var q = QuadMesh.new()
	q.size = Vector2(0.45, 0.25)
	q.material = _particleMaterial()
	p.mesh = q
	p.amount = 220
	p.lifetime = 7.0
	p.preprocess = 1.5
	p.emission_shape = CPUParticles.EMISSION_SHAPE_BOX
	p.emission_box_extents = Vector3(34, 1, 26)
	p.direction = Vector3(0, -1, 0)
	p.spread = 25.0
	p.gravity = Vector3(0, -2.2, 0)
	p.initial_velocity = 2.0
	p.initial_velocity_random = 0.6
	p.angular_velocity = 260.0
	p.angular_velocity_random = 1.0
	p.angle_random = 1.0
	p.color = col
	p.emitting = true
	return p

func _firework(at, col):
	var p = CPUParticles.new()
	p.translation = at
	var q = QuadMesh.new()
	q.size = Vector2(0.9, 0.9)
	q.material = _particleMaterial()
	p.mesh = q
	p.amount = 90
	p.lifetime = 1.8
	p.one_shot = true
	p.explosiveness = 1.0
	p.direction = Vector3(0, 1, 0)
	p.spread = 180.0
	p.initial_velocity = 16.0
	p.initial_velocity_random = 0.3
	p.gravity = Vector3(0, -4.0, 0)
	p.damping = 3.0
	var ramp = Gradient.new()
	ramp.set_color(0, col)
	ramp.set_color(1, Color(col.r, col.g, col.b, 0.0))
	p.color_ramp = ramp
	p.emitting = true
	return p

func doLap():
	
	var wteam = team1
	if score.y > score.x:
		wteam = team2
	hud._pressToExit()
	wteam._lapOfHonour()
	replayCam = goal1Cams
	_switchCamera(1 + ((currCam + 1) % 4))
	state = gameState.LAP
	$Timers / Timer.wait_time = 5.0
	$Timers / Timer.start()
	
func checkLap():
	currCam = 1 + ((currCam + 1) % 4)
	
	_switchCamera(currCam)
	$Timers / Timer.wait_time = 5.0
	$Timers / Timer.start()
func _setCam( var index):
	match index:
		0:
			mainCam = $VPC / VP / GameGroup / Camera
			Global.camrot = false
			Global.config.get_value("gfx", "camdof")
		1:
			mainCam = $VPC / VP / GameGroup / AltCameras / CameraTopUD
			Global.camrot = true
			Global.config.get_value("gfx", "camUDdof")
		2:
			mainCam = $VPC / VP / GameGroup / AltCameras / CameraTopLR
			Global.camrot = false
			Global.config.get_value("gfx", "camLRdof")
			
	mainCam._setupCamera()
	mainCam.current = true
	team1._updateCamChange()
	team2._updateCamChange()
	Global.camtype = index
func _blowWhistle():
	$Sounds / WhistleSounds.play()
func _gameOver():
	$Sounds / Winner.play()
func _shushCrowd():
	$Sounds / CrowdSounds.playing = false
	$Sounds / CrowdSounds.volume_db = - 92

func _exit_tree():
	Global.exitFullWindow(self)
	# Quitting mid-anthem must not leave the crowd turned down for the next match.
	_removeAnthemDuck()

# True once a set-piece setup has been waiting longer than limit_ms (then resets).
func _setupStuck(limit_ms):
	var now = OS.get_ticks_msec()
	if setupWaitStart == 0:
		setupWaitStart = now
		return false
	if now - setupWaitStart > limit_ms:
		setupWaitStart = 0
		return true
	return false

# 11v11 replaces the 7-a-side stands with the generated bowl (see BowlStadium.gd). Only the
# pitch, perimeter boards, benches and flags of the small stadium stay.
func _useBowlStadium(gs, style = ""):
	var deco = gs.get_node("SmallStadium/Decoration")
	for c in deco.get_children():
		var n = String(c.name)
		if n.begins_with("Stand") or n.begins_with("EndStand") or n.begins_with("Rail") or n.begins_with("Banner") or n == "corners":
			c.visible = false
	deco.get_node("adsg1/big_ads").visible = false
	deco.get_node("adsg1/big_ads1").visible = false
	# The pitch and the grass around it keep their original look; only the stands change.
	var bowl = load("res://Scenes/BowlStadium.gd").new()
	bowl.name = "Bowl"
	bowl.style = style
	$VPC / VP / GameGroup.add_child(bowl)
	gs.bowl = bowl
