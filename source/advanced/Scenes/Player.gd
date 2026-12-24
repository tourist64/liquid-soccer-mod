
extends KinematicBody

var pSpeed = 30
var pOSpeed = 30
var pDSpeed = 29
var pAgility = 5
var pAggression = 0.7
var pSmart = 10
var dSmart = 0.16
var pTSmart = 10
var pShoot = 0.75
var pCurl = 0.75
# Pass accuracy (0 to 1). Only FC rated squads have one; null = the original game's perfect passes.
var pPass = null
var pLongShot = 0.0
var pCloseRange = 0.0
var placed = false    # his last shot was a placed one-on-one finish (AI._finishSpot)
var pPressRes = 0.0
var pBallWin = 0.0
var pStrength = 0.5
var pBlock = 0.0
var pAerial = 0.5
var aerialRated = false
var blockRated = false
var pAcc = 3
var pBurst = 44
var dBurst = 44
var tSpeed = null
var marked = false
var myMesh = null
var myPM = null

var velocity
var acc
var aiacc
var dvel
var pushforce = Vector3.ZERO
var pushcooldown = 0.97
var myHeadFix = Vector3( - 2.3, 2.3, - 2.3)
var isAI = true
# Player career: you control this player and nobody else (see Team._lockPlayer).
var careerLock = false
var canControl = true
var canHead = false

var shooting = false
var tackled = false
var target = null
var view = null
var lastview = null
var lastlean = 0.0
var shotdir = Vector3.ZERO
var shotcharge = 0
# Stamina (1 = fresh). Sprinting drains it, running and walking recover it; tired players
# are slower and can't burst as often. Tune the numbers here.
var stamina = 1.0
var pStamina = 0.7   # FC stamina rating: fitter players drain slower and recover faster
var pTackle = 0.6    # FC tackling rating: better tacklers win the ball more and foul less
const STAM_BURST_COST = 0.02
const STAM_MIN_BURST = 0.12
const STAM_SLOW = 0.010         # extra drag per frame at zero stamina
# Contain: hold the through ball key without the ball to jockey the man on it.
const CONTAIN_GAP = 7.0
const CONTAIN_PACE = 0.72
var containing = false
# Stand tackle (shoot key without the ball, close to the carrier).
const STAND_RANGE = 9.0
const STAND_REACH = 6.0
const STAND_COOLDOWN = 1100
const STAND_WIN = 0.85          # share of a slide's chance
const STAND_FOUL = 0.12         # chance a failed stand tackle is a foul
var lastStand = 0
# Finesse shot: hold the pass key as you release the shot for a curled, slightly softer strike.
const FINESSE_CURL = 1.9
const CROSS_MIN_CURL = 0.55
const FINESSE_SPEED = 0.9
var finesse = false
var aimedSpot = null
# Drag back (switch key with the ball): a sharp turn that shrugs off the next challenge.
const DRAG_COOLDOWN = 900
const DRAG_GUARD_MS = 700
const DRAG_STAMINA = 0.03
var lastDrag = 0
var containFlashAt = 0
# First-time shots and passes: press shoot or pass as the ball is coming to you and it is struck
# the moment it arrives, without taking a touch. Armed for FIRST_TIME_WINDOW ms.
const FIRST_TIME_WINDOW = 700
const FIRST_TIME_RANGE = 36.0     # squared distance (6 units) at which the touch happens
const FIRST_TIME_ARM_DIST = 40.0  # ball must be within this to arm it
var firstUntil = 0
var firstKind = 0                 # 0 shot, 1 pass
var skillUntil = 0
var lowshot = false
var shotTimer
var shotcurl = Vector3.ZERO

var ball = null
var myTeam = null
var myGoal
var myGoalL
var myGoalR
var dGoal
var AI = null
var myArea = null
var myBody = null
var myRoot = null
var myATree = null
var myCaught = null
var myHead = null
onready var myHeadArea = $HeadArea / CollisionShape
onready var myTrapArea = $TrapArea
onready var myCollider = $CollisionShape
var myP = null
var myAState
var TA = null
var myID = 1
var aiFrame
var replay = false
var myfx = null
var myC = 0
var assist = false
var acomp = 0.0
var inertia = 0.94

signal posession(id)
var phys = null
var physhit = null

var cshoot = "p1_shoot"
var cpass = "p1_pass"
var cchip = "p1_chip"
var cthru = "p1_thru"
var cswitch = "p1_switch"
var cburst = "p1_burst"
var ccontain = "p1_contain"
var cstand = "p1_stand"
var cdrag = "p1_drag"
var cfinesse = "p1_finesse"
var clow = "p1_low"
var cud = 1
var clr = 0
var jflip = 1


var spm = null
var sp = null

var posI = null
onready var indicator = $Indicator

var dbt = null
var tdl = null
var tdl2 = null
var headoffset = Vector3(0.0, 1.5, - 1.25)

var tackledBall = false

var foulCount = 0
var carded = 0
# Set when this player's last foul was a hard tackle (from behind the attacker).
var hardFoul = false

func _isHardTackle(victim):
	var behind = false
	var run = victim.velocity
	run.y = 0.0
	if run.length() > 4.0:
		var toVictim = victim.translation - translation
		toVictim.y = 0.0
		behind = toVictim.normalized().dot(run.normalized()) > 0.5
	return behind
var yellowI = null
var playersay = null

func _ready():
	AI = $AI
	velocity = Vector3(0, 0, 0)
	acc = Vector3(0, 0, 0)
	aiacc = Vector3(0, 0, 0)
	dvel = Vector3(0, 0, 0)
	target = Vector3(0, 0, 0)
	view = Vector3(0, 0, 5)
	lastview = Vector3(0, 0, 5)
	
	
	TA = $DangerZone
	shotTimer = $ShotTimer
	
	var pm = null
	if Global.setupWomens:
		pm = load("res://Scenes/femplayer.tscn").instance()
	else:
		pm = load("res://Scenes/newPlay.tscn").instance()
	
	pm.name = "PlayerMesh"
	pm.translation.y = 0.15
	pm.rotation_degrees.y = - 180
	add_child(pm)
	myPM = pm
	myRoot = get_parent()
	
	
	
	myArea = $BallPos
	myBody = $PlayerMesh / AnimationPlayer
	myATree = $PlayerMesh / AnimationTree
	myAState = $PlayerMesh / AnimationTree.get("parameters/StateMachine/playback")
	
	
	
	aiFrame = myID
	myfx = $SlideFX / SP2
	myCaught = $PlayerMesh / QuickRigCharacter_Reference / BoneAttachmentThrow / CaughtPos
	myHead = $PlayerMesh / QuickRigCharacter_Reference / HeadAttach
	myMesh = $PlayerMesh / QuickRigCharacter_Reference / PlayerM
	dbt = get_parent().find_node("DebugTarget")
	
	
	tSpeed = $TweenSpeed
	
	if Global.moveAssist > 0:
		assist = true
		acomp = 1.0 - Global.moveAssist
	phys = $PlayerMesh / QuickRigCharacter_Reference
	physhit = $PlayerMesh / QuickRigCharacter_Reference / PhysicalHips
	playersay = $PlayerSay
	AI.rayc = $RayCast
	
	spm = $ShotPower.get_active_material(0)
	sp = $ShotPower
	
	
	
	set_process(false)
func _initP2Controls():
	cshoot = "p2_shoot"
	cpass = "p2_pass"
	cchip = "p2_chip"
	cthru = "p2_thru"
	cswitch = "p2_switch"
	cburst = "p2_burst"
	ccontain = "p2_contain"
	cstand = "p2_stand"
	cdrag = "p2_drag"
	cfinesse = "p2_finesse"

func _inputAction(action):
	if Global.multiplayer_mode and myTeam and myTeam.teamID == 2 and action.begins_with("p1_"):
		return Input.is_action_pressed(action.replace("p1_", "p2_"))
	return Input.is_action_pressed(action)

func chipPass2( var dir):
	dir = _capLob(dir)
	var h = 0.1 + smoothstep(0, 100, dir.length())
	
	if Global.originalPasses() and Vector2(dir.x, dir.z).length() > HIGH_LOB_FROM:
		_highLob(dir)
	else:
		ball._passBall((dir + Vector3(0, h * 34.0, 0)) * 0.8, self)
	
	
	myTeam._cross(self)
	myTeam.posession = false
	AI._losePosession()
func passBall( var dir):
	ball._passBall(dir, self)
	
	myTeam._cross(self)
	myTeam.posession = false
	AI._losePosession()

func _clearBall():
	ball._passBall(Vector3(myTeam.playDir * 3.0, 1.0, rand_range( - 0.5, 0.5)) * 5.0, self)
	ball.passGuard = false
	
	myTeam.posession = false
	AI._losePosession()
	
const LOB_MAX_PACE = 230.0
# Long lobs in the original-pass modes go up like a keeper's long kick, a little lower: the lift
# grows with distance from HIGH_LOB_FROM to HIGH_LOB_FULL, and the pace along the ground is what it
# takes to come down on the aim, up to about what a keeper can manage.
const HIGH_LOB_FROM = 60.0
const HIGH_LOB_FULL = 140.0
const HIGH_LOB_LOW_LIFT = 39.0
const HIGH_LOB_LIFT = 50.0
const HIGH_LOB_PACE = 95.0

func _highLob(dir):
	var flat = Vector3(dir.x, 0.0, dir.z)
	var lift = lerp(HIGH_LOB_LOW_LIFT, HIGH_LOB_LIFT, smoothstep(HIGH_LOB_FROM, HIGH_LOB_FULL, flat.length()))
	var hang = 2.0 * lift / (20.0 * ball.gravity_scale)
	var pace = min(flat.length() * LOB_AIR_DRAG / (1.0 - exp( - LOB_AIR_DRAG * hang)), HIGH_LOB_PACE)
	# _passBall adds 5 of lift itself.
	ball._passBall(flat.normalized() * pace + Vector3(0, lift - 5.0, 0), self, LOB_MAX_PACE, true)
# Long lobs hang in the air longer instead of being hit flatter and harder: same landing spot,
# flight time grows with distance (about 1.8 s at 100 units, 2.9 s at 200, capped at 3.6 s).
# Tune: LOB_HANG_PER larger = quicker long lobs, smaller = slower; LOB_SLOW_FROM = shortest lob touched.
const LOB_SLOW_FROM = 100.0
const LOB_HANG_BASE = 0.7
const LOB_HANG_PER = 90.0
const LOB_HANG_MAX = 3.6
# Where the old flat lob came down, as a share of the pass distance, so the aim doesn't move.
const LOB_REACH = 1.1
# Air drag on a free ball: its own linear_damp 0.2 plus the default area damp 0.1.
const LOB_AIR_DRAG = 0.3

# The longest lob anyone can hit: two thirds of the pitch. A punt from your own end to a striker
# left up top comes down around the halfway-to-box area instead of carrying into the net.
const LOB_MAX_SHARE = 0.667
func _lobMaxDist():
	return abs(myTeam.goal.x) * 2.0 * LOB_MAX_SHARE
func _capLob(flat):
	if Global.originalPasses():
		return flat
	var m = _lobMaxDist()
	var f = Vector3(flat.x, 0.0, flat.z)
	if f.length() > m:
		var c = f.normalized() * m
		return Vector3(c.x, flat.y, c.z)
	return flat

func _lobLaunch(flat):
	var d = flat.length()
	var hang = min(LOB_HANG_BASE + d / LOB_HANG_PER, LOB_HANG_MAX)
	var g = 20.0 * ball.gravity_scale
	var fade = 1.0 - exp( - LOB_AIR_DRAG * hang)
	var v = flat * (LOB_REACH * LOB_AIR_DRAG / fade)
	v.y = g * (hang / fade - 1.0 / LOB_AIR_DRAG)
	return v

# The lob itself, aimed with myTeam.passDir / myTeam.passto. Open-play chips and lobbed free kicks
# both go through here, so a set piece lob flies the same arc as one in play.
func _lobLongPass():
	if Global.originalPasses():
		if Vector2(myTeam.passDir.x, myTeam.passDir.z).length() > HIGH_LOB_FROM:
			_highLob(myTeam.passDir)
			return
		var lift = 0.4 + smoothstep(0, 100, myTeam.passDir.length())
		ball._passBall((myTeam.passDir + Vector3(0, lift * 30.0, 0)) * 0.8, self)
		return
	# This lob comes down LOB_REACH times the aimed distance, so aim a little shorter at the cap.
	myTeam.passDir = _capLob(myTeam.passDir * LOB_REACH) / LOB_REACH
	var h = 0.4 + smoothstep(0, 100, myTeam.passDir.length())
	
	if Global.elevenMode:
		if myTeam.passto:
			var landed = _lobTo(myTeam.passto)
			if myTeam.passto.isAI:
				myTeam.passto.AI._receivePass(translation, landed, 1)
		else:
			_loftAt(translation + Vector3(myTeam.passDir.x, 0.0, myTeam.passDir.z))
	else:
		# Lobs aren't capped at the usual pass pace: from anywhere on the pitch they can carry all the way to the far end.
		var flat = Vector3(myTeam.passDir.x, 0.0, myTeam.passDir.z)
		if flat.length() > LOB_SLOW_FROM:
			# _passBall adds 5 of lift itself.
			var lob = _lobLaunch(flat) - Vector3(0, 5, 0)
			ball._passBall(lob, self, lob.length())
		else:
			ball._passBall((myTeam.passDir + Vector3(0, h * 30.0, 0)) * 0.8, self, clamp(myTeam.passDir.length() * 1.1, 0.0, LOB_MAX_PACE))

# Human crossing position: wide in the attacking end. L lofts a cross here, whichever way the
# player is facing. (The through-ball key keeps the original game's low cross, from wide in the
# final third.)
func _wideAttackPos():
	return Global.ballpos.x * myTeam.playDir > 55.0 * Global.ps and abs(Global.ballpos.z) > 24.0 * Global.ps

const CROSS_AIM_NEAR = 14.0
const CROSS_AIM_FAR = 30.0
func chipPass( var human):
	if myTeam.zone == 3 or (human and _wideAttackPos()):
			
			canControl = false
			# Aimed between the six-yard box and the penalty spot, where the runners attack it.
			var crossto = Vector3(myGoal.x - sign(myGoal.x) * rand_range(CROSS_AIM_NEAR, CROSS_AIM_FAR), myGoal.y, myGoal.z)
			if Global.elevenMode:
				var aimAt = myTeam._crossTarget(self)
				if aimAt != null:
					crossto = Vector3(aimAt.x, crossto.y, aimAt.z)
			
			var swing = - 1
			var sw = 0
			# Strong crossing sides (crossing above 0.5) whip in many more ground crosses.
			var crossSide = not Global.elevenMode and myTeam.tdata.crossing > 0.5
			if myTeam.AIteam and not careerLock:
				sw = sign(velocity.x) * myTeam.playDir
				if rand_range(0, 1) > (lerp(0.8, 0.45, clamp(myTeam.tdata.crossing, 0.0, 1.0)) if crossSide else 0.8):
					lowshot = true
			else:
				sw = sign(Input.get_joy_axis(myC, clr)) * myTeam.playDir
				if Global.touchPad.isActive():
					var mov = Global.touchPad.get_force()
					sw = sign(mov.y * jflip)
				elif _inputAction("p1_right"):
					sw = myTeam.playDir
				elif _inputAction("p1_left"):
					sw = myTeam.playDir * - 1.0
			
			# Steering one way picks the near post, the other way the far post (it used to stretch the
			# aim out past the goal line instead, so the ball sailed over everyone).
			var nearSide = sign(translation.z) if translation.z != 0.0 else 1.0
			if AI.state == AI.pstate.POSESSION:
				swing = sw
				if sw < 0:
					swing = - 1.1
				else:
					swing = 1.08
			else:
				if sw < 0:
					swing = 1.08
				else:
					swing = - 1.1
			if not Global.elevenMode:
				if sw < 0:
					crossto.z = myGoal.z + nearSide * rand_range(1.0, 9.0)
				else:
					crossto.z = myGoal.z - nearSide * rand_range(2.0, 11.0)
			
			if Global.elevenMode:
				crossto.x = clamp(crossto.x, - 141.0 * Global.ps, 141.0 * Global.ps)
			var picked = null
			if crossSide and lowshot:
				# Ground crosses are picked out for the man nearest goal; high balls keep the usual aim.
				picked = myTeam._crossTarget(self, true)
				if picked != null:
					crossto = Vector3(picked.x, crossto.y, picked.z)
			# Corners and set-piece crosses are aimed at the best header in the box.
			# (corners don't always set isSP, so the live marker itself says this is our aimed corner)
			if picked == null and not myTeam.AIteam and myTeam.Game.cornerAim != null and myTeam.Game.kickTaker == self:
				# Corner aimed with the marker: it lands there, give or take the taker's quality.
				var miss = lerp(6.0, 1.0, clamp(max(myTeam.tdata.crossing, myTeam.tdata.setPieces) * 0.5 + pCurl * 0.05, 0.0, 1.0))
				var cs = myTeam.Game.cornerAim
				crossto = Vector3(cs.x + rand_range( - miss, miss), crossto.y, cs.z + rand_range( - miss, miss))
				picked = cs
				myTeam.Game.cornerAim = null
				ball.aimedCorner = true
				aimedSpot = Vector3(cs.x, 0.0, cs.z)
			if picked == null and AI.isSP:
				picked = myTeam._crossTarget(self, false, true)
				if picked != null:
					crossto = Vector3(picked.x, crossto.y, picked.z)
			# An open team-mate (just outside the box too) can be the target instead of the usual drop.
			var openMate = null
			if picked == null and not AI.isSP and not Global.elevenMode:
				openMate = myTeam._openCrossMate(self, lowshot)
				if openMate != null:
					crossto = Vector3(openMate.translation.x + openMate.velocity.x * 0.45, crossto.y, openMate.translation.z + openMate.velocity.z * 0.45)
					picked = openMate
			# Every cross bends (even from a poor crosser); the ball is aimed off to allow for it, so it still lands on the target.
			var curl = Vector3( - myTeam.playDir * swing, - 0.2, 0) * max(pCurl, CROSS_MIN_CURL)
			var cp = myTeam._closestPToP(crossto)
			
			
			
			crossto -= translation
			ball._crossBall(crossto, self, curl, lowshot, true)
			if openMate != null and myTeam.AIteam and openMate.isAI:
				openMate.AI._receivePass(translation, crossto, 1)
			lowshot = false
			myTeam.posession = false
			AI._losePosession()
			myTeam.Game._cross()
			if aimedSpot != null:
				# Marker corner: the two nearest team-mates attack the spot, then you take over.
				myTeam._attackMarker(aimedSpot, self)
				aimedSpot = null
			elif not myTeam.AIteam and cp:
				myTeam._switchPControl(cp)
			
			yield(get_tree().create_timer(0.1), "timeout")
			canControl = true
		
			
			
			
				
			
			return true
	else:
		var passV = myTeam._findLongPass(translation, - transform.basis.z, myID)
		if (passV):
			_lobLongPass()
			
			myTeam.momentum = true
			myTeam.opponent.momentum = false
			
			myTeam.posession = false
			AI._losePosession()
			
			return true
			
		elif human:
			var cdir = myGoal - translation
			ball._passBall(cdir * Vector3(1.3, 22.5, 1.4), self)
			myTeam.momentum = true
			myTeam.opponent.momentum = false
			
			myTeam.posession = false
			AI._losePosession()
			return true
	
	return false
# Close-range finishing (pCloseRange, see shoot()). Tune here: CLOSE_POWER is the extra shot
# speed at full effect (0.2 = 20% harder), CLOSE_LIFT_CUT how much of the shot's rise is taken
# off (0.5 = half), CLOSE_FULL / CLOSE_NONE the distances to the target where it is full / gone.
const CLOSE_POWER = 0.2
const CLOSE_LIFT_CUT = 0.5
const CLOSE_FULL = 30.0
const CLOSE_NONE = 50.0
func shoot( var targ):
	
	
	
	if not ball._canSave():
		return
	var bods = $TrapArea.get_overlapping_bodies()
	
	var canshoot = false
	for b in bods:
		if b == ball:
			canshoot = true
			break
	if not canshoot:
		return
		
	var shotV = targ - ball.translation
	# Close-range finisher ("closeRange" in the squad file, 0 to 1): from inside about the box
	# the shot is struck harder and kept lower, so the keeper has less time and it stays under the
	# bar. Full effect within CLOSE_FULL of the target, gone by CLOSE_NONE; long shots are untouched.
	var closeRange = pCloseRange * (1.0 - smoothstep(CLOSE_FULL * Global.ps, CLOSE_NONE * Global.ps, shotV.length()))
	
	
	myTeam.posession = false
	
	
	var coffset = smoothstep(0.0, 130.0 * Global.ps, abs(Global.ballpos.x))
	shotV.z += - shotcurl.z * lerp(35.0, 2.0, coffset) * pCurl
	var longRange = pLongShot * smoothstep(55.0, 110.0, shotV.length())
	var shotDist = shotV.length()
	shotV = shotV.normalized()
	shotcurl.z *= 1.1
	var yadd = range_lerp(pShoot, 0.0, 1.0, 0.35, 0.075) * (1.0 - CLOSE_LIFT_CUT * closeRange)
	# Slower shots drop sooner, so lift them a little more the further they have to go.
	yadd *= lerp(1.1, 1.5, clamp(shotDist / (100.0 * Global.ps), 0.0, 1.0))
	if lowshot:
		yadd *= lerp(0.5, 0.01, pShoot)
		shotcurl.y *= 0.05
	shotV += Vector3(0, yadd * (1.0 - shotcharge), 0)
	
	shotV.z += rand_range( - 0.2, 0.2) * (1.0 - pShoot) * (1.0 - longRange) * (1.0 - closeRange)
	
	if (shotcurl.y > 0):
		shotV.y += 0.05
		shotcurl.y = shotcurl.y * - 2.1
		shotcharge *= 1.1
	var shotSpeed = lerp(100, lerp(130, 165, pShoot), 1.0 - shotcharge) * (1.0 + 0.2 * longRange) * (1.0 + CLOSE_POWER * closeRange)
	if finesse:
		shotcurl.y *= FINESSE_CURL
		shotcurl.z *= 1.4
		shotSpeed *= FINESSE_SPEED
		finesse = false
		_flashMove("FINESSE")
	shotV = shotV * min(shotSpeed * Global.SHOT_SPEED, Global.SHOT_SPEED_CAP)
	
	
	canControl = false
	ball._shootBall(self, shotV, shotcurl)
	
	lowshot = false
	myTeam._shot(myID, shotV, shotcurl, 0)
	yield(get_tree().create_timer(0.1), "timeout")
	canControl = true
	
		
# A free kick is tuned to reach the top corner from just outside the box. From further out it is hit
# harder in proportion to the distance, so it covers the extra ground in the same flight time and
# still arrives at the aimed height (it used to dip and bounce short of the goal).
const FK_REF_RANGE = 60.0
const FK_MAX_POWER = 1.7
func _fkPower():
	if not AI.isFK or myGoal == null:
		return 1.0
	var d = Vector2(myGoal.x - Global.ballpos.x, myGoal.z - Global.ballpos.z).length()
	return clamp(d / (FK_REF_RANGE * Global.ps), 1.0, FK_MAX_POWER)

func setPieceShoot( var targ):
	
	var shotV = targ
	
	myTeam.posession = false
	shotV = shotV.normalized()
	shotV += Vector3(0, 0.12 * (1.0 - shotcharge), 0)
	shotV = shotV * lerp(120, 150, 1.0 - shotcharge) * _fkPower() * Global.FK_SHOT_SPEED
	
	ball._shootBall(self, shotV, shotcurl)
	myTeam._pshot(myID, shotV, shotcurl * 2.0, 2, AI.isFK)
	yield(get_tree().create_timer(0.1), "timeout")
	
	AI.isFK = false
	myTeam._goGame()
	
	
func volleyShoot( var ai):
	if ball.state == ball.bstate.SHOOTING:
		return
		
	var aim = Input.get_joy_axis(myC, cud) * jflip
	if Global.touchPad.isActive():
			var mov = Global.touchPad.get_force()
			aim = mov.y * jflip * - 1.0
	
	if (ai):
		aim = rand_range( - 0.7, 0.7)
	shooting = false
	
	
	
	if abs(aim) < 0.1:
		aim = 2.0 * smoothstep( - 25, 25, Global.ballpos.z) - 1.0
	shotdir = myGoal
	if (_inputAction("p1_up")):
		aim = 0.2
	elif (_inputAction("p1_down")):
		aim = 0.8
	shotdir = lerp(myGoalL, myGoalR, aim)
	shotdir = shotdir - Global.ballpos
	
	shotcharge = rand_range(0.1, 0.5)
	AI._volley()
	
	myTeam.posession = false
	shotcurl = Vector3(0, rand_range( - 0.7, - 0.5), 0) * pCurl
	shotdir = shotdir.normalized()
	var mul = 1.0
	if lowshot:
		mul = lerp(0.7, 0.01, pShoot)
	shotdir += Vector3(0, 0.75 * (1.0 - shotcharge) * (1.0 - pShoot) * mul, 0)
	
	shotdir = shotdir * min(lerp(100, 170, 1.0 - shotcharge) * Global.SHOT_SPEED, Global.SHOT_SPEED_CAP)
	ball._shootBall(self, shotdir, shotcurl)
	myTeam._shot(myID, shotdir, shotcurl, 1)
	
		
# Your career player is yours to move, with three bits of help: he is brought back onside while
# somebody else has the ball, back into view if he drifts off screen (the help stops as soon as
# he's on screen again), and when your side plays a ball forward, running roughly at it bends
# you halfway onto its path.
const VIEW_EDGE = 0.03       # this close to the edge of the screen (share of it) counts as gone
const VIEW_BACK = 0.12       # ...and he has to get this far in before the help lets go
const ONSIDE_EASE = 2.0      # stop pushing forward this far short of the line
var returning = false

func _onScreen(margin):
	var cam = get_viewport().get_camera()
	if cam == null:
		return true
	var at = global_transform.origin + Vector3(0, 3, 0)
	if cam.is_position_behind(at):
		return false
	var size = get_viewport().size
	var s = cam.unproject_position(at)
	return s.x > size.x * margin and s.x < size.x * (1.0 - margin) and s.y > size.y * margin and s.y < size.y * (1.0 - margin)

# Offside only matters while the ball is waiting to be played: once it's on its way, run.
func _mustStayOnside():
	if not Global.gameOn or Global.game.state != Global.game.gameState.GAMEON or AI._hasBall():
		return false
	if ball._isCaught():
		return true
	for team in [myTeam, myTeam.opponent]:
		var h = team.pplayer
		if team.posession and h != null and h != self and h.AI.has_method("_hasBall") and h.AI._hasBall():
			return true
	return false

# Your side's ball, loose and there to be run onto.
func _attackingBall():
	if not Global.gameOn or AI._hasBall() or ball._isCaught() or _mustStayOnside():
		return false
	return ball.shooter != null and ball.shooter != self and ball.shooter.get("myTeam") == myTeam

func _careerAssist(mov):
	if mov.length_squared() > 0.0 and _attackingBall():
		var lead = Global.ballpos + Global.ballvel * 0.16 - translation
		var to = Vector2(lead.x, lead.z).normalized()
		if to.dot(mov.normalized()) > 0.0:
			mov = (mov.normalized() + to).normalized()
	if returning:
		returning = not _onScreen(VIEW_BACK)
	else:
		returning = not _onScreen(VIEW_EDGE)
	if returning:
		# Half assist: mostly towards the ball, still bent by where you're pushing.
		var to = Vector2(Global.ballpos.x - translation.x, Global.ballpos.z - translation.z).normalized()
		mov = (to + mov * 0.5).normalized()
	if _mustStayOnside():
		var past = translation.x * myTeam.playDir - (myTeam._onsideLine() - ONSIDE_HARD_MARGIN)
		if past > 0.0:
			mov.x = - myTeam.playDir
		elif past > - ONSIDE_EASE and mov.x * myTeam.playDir > 0.0:
			mov.x = 0.0
		if mov.length_squared() > 1.0:
			mov = mov.normalized()
	return mov

# The finesse key is a shoot key of its own (press, hold to power, release), and also works
# held with shoot or tapped just before it (FINESSE_ARM_MS).
const FINESSE_ARM_MS = 700
var finesseArm = 0
func _shotJust():
	return Input.is_action_just_pressed(cshoot) or (Input.is_action_just_pressed(cfinesse) and AI._hasBall())
func _shotHeld():
	return Input.is_action_pressed(cshoot) or (shooting and Input.is_action_pressed(cfinesse))
func _shotReleased():
	if Input.is_action_pressed(cshoot) or Input.is_action_pressed(cfinesse):
		return false
	return Input.is_action_just_released(cshoot) or (shooting and Input.is_action_just_released(cfinesse))

func checkInput():
	var mov = Vector2.ZERO
	if not canControl:
		return
	if firstUntil > 0:
		_firstTimeTick()
	if Global.gameOn and not careerLock:
		if Input.is_action_just_pressed(cstand) and not AI._hasBall():
			_standTackle()
		if Input.is_action_just_pressed(cdrag) and AI._hasBall():
			_dragBack()
	
	
	
	
	var ismov = AI._moving()
	if (ismov):
		mov.x = Input.get_joy_axis(myC, clr)
		mov.y = Input.get_joy_axis(myC, cud) * jflip
		if Global.touchPad.isActive():
			mov += Global.touchPad.get_force()
			mov.y *= jflip * - 1.0
		if (abs(mov.x) < 0.2):
			mov.x = 0
		if (abs(mov.y) < 0.2):
			mov.y = 0
		if (_inputAction("p1_left")):
			mov.x = - 1
		elif (_inputAction("p1_right")):
			mov.x = 1
		if (_inputAction("p1_up")):
			mov.y = - 1
		elif (_inputAction("p1_down")):
			mov.y = 1
		
		
		if mov.length_squared() > 1:
			mov = mov.normalized()
			
		if (abs(mov.x) > 0 or abs(mov.y) > 0) and Global.gameOn and assist:
		
		
			if not myTeam.posession and (Global.moveAssist == 2 or Input.is_action_pressed(cpass)):
					
				var db = (Global.ballpos + Global.ballvel * 0.16) - translation
				db = db.normalized()
				var df = db.dot(Vector3(mov.x, 0.0, mov.y))
				
				if df > acomp:
					mov = Vector2(db.x, db.z)
		
		if careerLock:
			mov = _careerAssist(mov)
		
	if Input.is_action_just_pressed(cfinesse):
		finesseArm = OS.get_ticks_msec() + FINESSE_ARM_MS
	if (_shotJust()):
		if (AI._hasBall()):
			
			spm.set_shader_param("progress", 0.0)
			sp.visible = true
			shotcharge = - 1.0
			shooting = true
			
			shotTimer.start(0.25)
			AI._shoot()
			AI.isFK = false
			
			var shotV = myGoal
			var aim = Input.get_joy_axis(myC, cud) * jflip
			if Global.touchPad.isActive():
				var m = Global.touchPad.get_force()
				aim += m.y * jflip * - 1.0
			if (_inputAction("p1_up")):
				aim += - 1
			elif (_inputAction("p1_down")):
				aim += 1
			if abs(aim) < 0.1:
				aim = 2.0 * smoothstep( - 25, 25, Global.ballpos.z) - 1.0
			aim *= myTeam.playDir
			shotV = lerp(myGoalL, myGoalR, smoothstep( - 1.0, 1.0, aim))
			
			shotdir = shotV
		elif not careerLock:
			_armFirstTime(0)
			
	elif (_shotHeld()):
		if Global.gameOn:
			if not shooting and (AI.state != AI.pstate.SHOOT) and not AI._hasBall() and not ball._isShooting():
				shooting = false
				AI.isFK = false
				
				var db = (translation - Global.ballpos).length_squared()
				var bp = Global.ballpos + (Global.ballvel * 0.1)
				
				
				if bp.y > 8.0:
					if db < 500.0:
						AI._header(true)
					else:
				
						AI._divingHeader(true)
				elif bp.y > 5.0 and db > 25.0 and db < 128:
				
					AI._divingHeader(true)
						
				elif db < 16.0:
					
					lowshot = Input.is_action_pressed(clow)
					volleyShoot(false)
				
			elif shooting:
				shotcharge += 0.048
				spm.set_shader_param("progress", shotcharge + 1.0)
	elif (_shotReleased()):
		
		lowshot = Input.is_action_pressed(cthru)
		# Finesse: shoot with the finesse key itself, hold it with shoot, or tap it just before.
		if shooting:
			finesse = (Input.is_action_pressed(cfinesse) or Input.is_action_just_released(cfinesse) or OS.get_ticks_msec() < finesseArm) and not lowshot
		finesseArm = 0
		AI.isFK = false
		
		if shooting:
			sp.visible = false
			shotcharge = shotTimer.time_left * 2.0
			
			shotTimer.stop()
			
			
			var m = Vector2(Input.get_joy_axis(myC, clr), Input.get_joy_axis(myC, cud))
			if Global.touchPad.isActive():
				m += Global.touchPad.get_force()
				m.y *= jflip * - 1.0
			if (_inputAction("p1_up")):
				m.y += - 0.9
			elif (_inputAction("p1_down")):
				m.y += 0.9
		
			shotcurl.y = range_lerp(m.x, - 1, 1, 1, - 1) * pCurl
			shotcurl.z = - m.y * 3.25 * pCurl * jflip
			
			
			shotcurl.y *= myTeam.playDir
			shooting = false
			
		
	elif (Input.is_action_just_pressed(cchip)):
		if (AI._hasBall()):
			shooting = false
			lowshot = Input.is_action_pressed(clow)
			if lowshot:
				_flashMove("LOW")
			chipPass(true)
		elif ismov and Global.gameOn:
			isAI = true
			shooting = false
			AI._updateData(translation, velocity)
			if mov.length_squared() < 0.1:
				mov = - transform.basis.z
			AI._slide(true, mov)
	elif careerLock and not AI._hasBall() and (Input.is_action_just_pressed(cpass) or Input.is_action_just_pressed(cthru)) and myTeam._callForPass(self):
		pass
	elif (Input.is_action_just_pressed(cpass)):
		if (AI._hasBall()):
			shooting = false
			
			var passD = Vector3.ZERO
			if (_inputAction("p1_left")):
				passD.x = - 1
			elif (_inputAction("p1_right")):
				passD.x = 1
			if (_inputAction("p1_up")):
				passD.z = - 1
			elif (_inputAction("p1_down")):
				passD.z = 1
			passD.x += Input.get_joy_axis(myC, clr)
			passD.z += Input.get_joy_axis(myC, cud) * jflip
			if Global.touchPad.isActive():
				var m = Global.touchPad.get_force()
				passD.x += m.x
				passD.z += m.y * jflip * - 1.0
			
			myTeam.posession = false
			var passV = myTeam._findPass(translation, passD, myID)
			if (passV):
				
				
				
				
				ball._passBall(myTeam.passDir * 1.5, self)
			else:
				
				ball._passBall(velocity, self)
			
			AI._losePosession()
		elif not careerLock:
			_armFirstTime(1)
				
	elif Input.is_action_pressed(cpass) and not careerLock:
		if ( not AI._hasBall()):
			var vm = ball.translation - translation
			mov.x = vm.x
			mov.y = vm.z
			mov = mov.normalized()
			
	elif Input.is_action_pressed(ccontain) and not careerLock and Global.gameOn and not AI._hasBall() and myTeam.opponent.posession and ball.player != null and ball.player != self:
		# Contain: stay goal side of the carrier, facing him, at a safe distance.
		var carrier = ball.player.translation
		var own = Vector3( - myTeam.playDir * 138.0 * Global.ps, 0.0, 0.0)
		var tgt = carrier + (own - carrier).normalized() * CONTAIN_GAP
		var dv = tgt - translation
		if dv.length() < 1.5:
			mov = Vector2.ZERO
		else:
			mov = Vector2(dv.x, dv.z).normalized() * CONTAIN_PACE
		var face = carrier - translation
		face.y = 0.0
		if face.length() > 0.1:
			view = face.normalized()
		containing = true
		if not isAI and myTeam.Game != null and myTeam.Game.hud != null and myTeam.Game.hud.has_method("_containOn"):
			myTeam.Game.hud._containOn()
		if containFlashAt < OS.get_ticks_msec() - 1500:
			_flashMove("CONTAIN")
		containFlashAt = OS.get_ticks_msec()
			
	elif (Input.is_action_just_pressed(cswitch)):
		var cp = myTeam._closestSPToBall()
		myTeam._switchPControl(cp)
		
	elif (Input.is_action_just_pressed(cburst)):
		if pSpeed <= pOSpeed and stamina > STAM_MIN_BURST:
			stamina = max(stamina - STAM_BURST_COST * _stamDrainMul(), 0.0)
			_burst()
			inertia = 0.999
			myfx.emitting = Global.doParticles
			
	elif Input.is_action_just_pressed(cthru):
		
		if AI._hasBall():
			var passD = Vector3(0, 0, 0)
			passD.x += Input.get_joy_axis(myC, clr)
			passD.z += Input.get_joy_axis(myC, cud) * jflip
			if Global.touchPad.isActive():
				var m = Global.touchPad.get_force()
				passD.x += m.x
				passD.z += m.y * jflip * - 1.0
			if (_inputAction("p1_left")):
				passD.x = - 1
			elif (_inputAction("p1_right")):
				passD.x = 1
			if (_inputAction("p1_up")):
				passD.z = - 1
			elif (_inputAction("p1_down")):
				passD.z = 1
			
			lowshot = Input.is_action_pressed(clow)
			
			if myTeam.zone == 3 and abs(Global.ballpos.z) > 25:
				shooting = false
				lowshot = true
				chipPass(true)
			else:
				AI._thruPass(passD)
		elif (Global.ballpos.y > 2):
				AI._bicycleKick(true)
	if ismov:
		acc.x += mov.x * pAgility
		acc.z += mov.y * pAgility
		
	if AI._celebrating():
		if Input.is_action_just_pressed(cshoot):
			AI._celebrateAnim(0)
		elif Input.is_action_just_pressed(cpass):
			AI._celebrateAnim(1)
		elif Input.is_action_just_pressed(cchip):
			AI._celebrateAnim(2)
		elif Input.is_action_just_pressed(cthru):
			AI._celebrateAnim(3)

# Your player is yours the whole match, stoppages included. The AI only has him for the
# kick-off line-up and cut-scenes, while a slide, header or fall plays out, and when he is the
# one taking the set piece.
const KICK_LIMIT = 3.0      # never leave him stuck as the taker once play has restarted
var kickWait = 0.0

func _keepLock():
	var g = Global.game
	var gs = g.state
	var s = g.gameState
	var cutscene = [s.LINEUP, s.INTRO, s.SETUP, s.HALFTIME, s.GAMEOVER, s.GOAL, s.CELEBRATE, s.REPLAY, s.HIGHLIGHTS, s.SHOOTOUT, s.GOSHOOTOUT, s.T1TAKE, s.T2TAKE, s.TAKEPEN, s.TAKEPENAI, s.PICKSUB, s.DOSUB, s.SUBON, s.WINNER, s.LAP].has(gs)
	var live = gs == s.GAMEON and Global.gameOn
	var setPiece = [AI.pstate.KICKER, AI.pstate.PENALTY, AI.pstate.THROWIN, AI.pstate.PICKUP, AI.pstate.HOLDING].has(AI.state)
	if live and setPiece:
		kickWait += get_process_delta_time()
		if kickWait > KICK_LIMIT:
			AI.changeState(AI.pstate.PLAYING)
	else:
		kickWait = 0.0
	var taking = setPiece or (not live and g.kickTaker == self)
	if live:
		myTeam._feedStar(get_process_delta_time())
	if cutscene or taking or carded > 1:
		isAI = true
	elif isAI and AI._moving():
		AI.isSP = false
		_controlMe()
	indicator.visible = carded < 2

func _controlMe():
	
	if myTeam.AIteam and not careerLock:
		return
	canControl = false
	isAI = false
	indicator.visible = true
	
func _loseControl():
	isAI = true
	indicator.visible = careerLock
	

# A stand tackle: a short lunge at the man on the ball. Safer than a slide (lower chance, rarely a
# foul), and it keeps you on your feet.
func _standTackle():
	if not Global.gameOn or Global.penOn or ball.player == null or ball.player == self:
		return
	if not myTeam.opponent.posession or not ball._isTrapped():
		return
	var now = OS.get_ticks_msec()
	if now - lastStand < STAND_COOLDOWN:
		return
	var holder = ball.player
	var to = holder.translation - translation
	to.y = 0.0
	if to.length() > STAND_RANGE:
		return
	lastStand = now
	_flashMove("STAND TACKLE")
	var dir = to.normalized()
	view = dir
	velocity += dir * 20.0
	_briefNoControl()
	yield(get_tree().create_timer(0.14), "timeout")
	if not ball._isTrapped() or ball.player != holder or not Global.gameOn:
		return
	var gap = holder.translation - translation
	gap.y = 0.0
	if gap.length() > STAND_REACH:
		return
	var keep = clamp(_holdScore(holder) / TACKLE_ROLL, 0.0, 1.0)
	var win = clamp((1.0 - keep) * STAND_WIN * lerp(0.8, 1.2, clamp(pAggression, 0.0, 1.0)) * lerp(0.7, 1.3, clamp(pTackle, 0.0, 1.0)) + 0.1, 0.1, 0.8)
	if randf() < win:
		if holder.has_method("_push"):
			holder._push(velocity)
		ball._tapBall((Vector3(0, 0.5, 0) + dir * 1.0) * 30, self)
		myTeam.opponent._lostPosession(myTeam.opponent.zone > 2)
		tackledBall = true
	elif randf() < STAND_FOUL and not ball._isShooting():
		hardFoul = false
		holder.AI._fouled()
		myTeam._foul(translation, self)

# A message on screen for moves the human player pulls off (not the AI's).
func _flashMove(text):
	if isAI or myTeam == null or myTeam.AIteam and not (Global.pswitch > 1):
		return
	if myTeam.Game != null:
		myTeam.Game._flashMove(text)

func _armFirstTime(kind):
	if not Global.gameOn or Global.penOn or AI.isSP or not ball._isFree() or ball._isShooting():
		return
	if (translation - Global.ballpos).length() > FIRST_TIME_ARM_DIST or Global.ballpos.y > 6.0:
		return
	firstKind = kind
	firstUntil = OS.get_ticks_msec() + FIRST_TIME_WINDOW
	_flashMove("FIRST TIME")

func _firstTimeTick():
	if OS.get_ticks_msec() > firstUntil or not Global.gameOn or AI._hasBall() or ball._isTrapped():
		firstUntil = 0
		return
	if not ball._isFree() or Global.ballpos.y > 5.0:
		return
	if (translation - Global.ballpos).length_squared() > FIRST_TIME_RANGE:
		return
	firstUntil = 0
	shooting = false
	if firstKind == 0:
		lowshot = Input.is_action_pressed(clow)
		volleyShoot(false)
	else:
		var passD = Vector3.ZERO
		if (_inputAction("p1_left")):
			passD.x = - 1
		elif (_inputAction("p1_right")):
			passD.x = 1
		if (_inputAction("p1_up")):
			passD.z = - 1
		elif (_inputAction("p1_down")):
			passD.z = 1
		passD.x += Input.get_joy_axis(myC, clr)
		passD.z += Input.get_joy_axis(myC, cud) * jflip
		var passV = myTeam._findPass(translation, passD, myID)
		if passV:
			ball._passBall(myTeam.passDir * 1.5, self)
		else:
			ball._passBall(Vector3(Global.ballvel.x, 0.0, Global.ballvel.z) * 0.8 + (- transform.basis.z) * 20.0, self)
		myTeam.posession = false
		AI._losePosession()

func _dragBack():
	var now = OS.get_ticks_msec()
	if now - lastDrag < DRAG_COOLDOWN or stamina < 0.05:
		return
	lastDrag = now
	skillUntil = now + DRAG_GUARD_MS
	_flashMove("DRAG BACK")
	stamina = max(stamina - DRAG_STAMINA, 0.0)
	var d = - velocity
	d.y = 0.0
	if d.length() < 1.0:
		d = transform.basis.z
		d.y = 0.0
	d = d.normalized()
	view = d
	velocity = d * min(velocity.length() * 0.8 + 6.0, 22.0)

# How fast this player tires, from his FC stamina rating: a 93 (Bellingham, Valverde, Rice) uses
# about two thirds of the energy of an average (78) player: some 27 full bursts from a full tank
# against about 17 (every one of them is a pro, so all of them last), and he recovers faster; a 61
# like De Bruyne gets about 12.
func _stamDrainMul():
	var t = pow(clamp((pStamina - 0.45) / 0.5, 0.0, 1.0), 0.8)
	return lerp(1.5, 0.45, t)

# Only sprinting (a burst, pSpeed above his normal top speed) uses stamina. Running and jogging
# win it back slowly, walking or standing quickly; fitter players recover faster.
const STAM_SPRINT_DRAIN = 0.07   # per second while bursting (pros: about 17 bursts from full for an average player)
const STAM_RUN_GAIN = 0.10       # per second while running or jogging (about 10 s to refill)
const STAM_WALK_GAIN = 0.25      # per second when walking or standing (about 4 s)
func _staminaTick(delta):
	var sp2 = velocity.length()
	var sprinting = (tSpeed.is_active() or pSpeed > pOSpeed + 0.5) and sp2 > 5.0
	if sprinting:
		stamina -= STAM_SPRINT_DRAIN * _stamDrainMul() * delta
	else:
		var gain = STAM_WALK_GAIN if sp2 < 9.0 else STAM_RUN_GAIN
		stamina += gain * lerp(0.8, 1.35, clamp((pStamina - 0.45) / 0.5, 0.0, 1.0)) * delta
	stamina = clamp(stamina, 0.0, 1.0)

func _burst():
	var fromspeed = dBurst
	var tospeed = pOSpeed
	if AI._hasBall():
		fromspeed = pDSpeed + (dBurst - pOSpeed)
		tospeed = pDSpeed
		dBurst -= 1.0
	tSpeed.interpolate_property(self, "pSpeed", fromspeed, tospeed, 0.8, Tween.TRANS_QUAD, Tween.EASE_IN)
	tSpeed.start()
	

func _process(delta):
	
	
	var rspeed = 1.0
	if not replay:
		
		aiFrame += 60.0 * delta
		if aiFrame > pSmart:
			aiFrame = 0.0
		
		
		if careerLock:
			_keepLock()
		
		if (isAI):
			# Players think every few frames; a man waiting for a pass watches it every frame, or a
			# firm one runs past him in between.
			if aiFrame < 1.0 or AI._collecting():
		
				
				AI._updateData(translation, velocity)
				AI._update()
				
			else:
				
				
				
				AI._updateData(translation, velocity)
				AI._updateVel()
				
		else:
			
			checkInput()
			canControl = true
		
		var ismov = AI._moving()
		if ismov:
			acc += pushforce * delta
			velocity += 60.0 * delta * acc * (lerp(0.35, 1.0, pAcc))
			
			velocity.y = 0
			
			pushforce *= pushcooldown
			
			
			velocity = velocity.limit_length(pSpeed)
			var vl = velocity.length()
			
			
			
			
			
			if isAI and AI.state == AI.pstate.IDLE:
				var close = (target - translation).length()
				if close < 2.0:
					velocity *= 0.75 + 0.125 * close
					vl *= 0.75 + 0.125 * close
				
			if (vl > 1.5):
				
				
				
				view = lastview.normalized().slerp(velocity / vl, 0.33) * vl
				
				
				
				
				
				lastview = view
			else:
				view = lastview
				
				
			lastview.y = 0.5
			if vl > 1.5:
				rspeed = (vl / pOSpeed) * 1.33
				if vl > 18:
					
					
					if pSpeed > pOSpeed:
						myAState.travel("sprinthard")
						AI.astate = "sprinthard"
						myATree["parameters/StateMachine/sprinthard/sprintspeed/scale"] = rspeed
						myfx.emitting = vl > pOSpeed and Global.doParticles
					
					else:
						myAState.travel("sprint")
						AI.astate = "sprint"
						myATree["parameters/StateMachine/sprint/RunSpeed/scale"] = rspeed
						
						myfx.emitting = false
		
				else:
					myAState.travel("walk")
					AI.astate = "walk"
					
					
			else:
				AI._idle()
				if not AI._hasBall():
					if not AI._isThrow():
						
						view = (Global.ballpos - translation)
						view = lastview.normalized().slerp(view.normalized(), 0.33) * 5.0
				
						lastview = view
					else:
						if myTeam.throwTarget:
							view = myTeam.throwTarget.translation - translation
						else:
							view = myGoal - translation
						
						lastview = view
					
				myfx.emitting = false
				pSpeed = pOSpeed
				
			acc *= 0.4
		else:
			
			velocity = AI.slidevel
			
			AI.slidevel *= pow(0.99, (delta / 0.01666667))
			if velocity.length_squared() > 1.0:
				view = AI.slidevel
				lastview = view
			else:
				view = lastview
			pSpeed = pOSpeed
			myfx.emitting = false
			
			if AI.state == AI.pstate.CONCEDED:
				view = - transform.basis.z
				lastview = view
		
		
		if AI._hasBall():
			if pSpeed > pDSpeed:
				pSpeed -= 0.2
		elif pSpeed < pOSpeed:
			pSpeed += 0.2
			
		
		if pSpeed <= pOSpeed:
			myfx.emitting = false
				
		if inertia > 0.95:
			inertia *= 0.999
		else:
			inertia = 0.95
	
	if dBurst < pBurst:
		dBurst += 0.25 * delta
		
	myRoot.process(delta)
func _physics_process(delta):
		
	if not replay:
		
		
		var up = Vector3.UP
		if (acc.length_squared() > 0.05) and AI._moving():
			var lean = acc.normalized().dot(transform.basis.x)
			up += ((lastlean + lean) * 0.5) * transform.basis.x * 0.4 * smoothstep(5.0, 36.0, velocity.length_squared())
			lastlean = (lastlean + lean) * 0.5
		else:
			lastlean *= 0.5
			
		view.y = 0.0
		
		myHeadArea.translation = myHead.translation * myHeadFix + headoffset
		# Hard onside rule for every AI player: unless he's going for the ball, he can't step
		# beyond the onside line (whatever nudged him there), only back towards it.
		if isAI and Global.gameOn and myID > 0 and carded < 2 and not AI._offsideFree():
			var lim = myTeam._onsideLine() - ONSIDE_HARD_MARGIN
			var past = translation.x * myTeam.playDir - lim
			if past > 0.0 and velocity.x * myTeam.playDir > 0.0:
				velocity.x = 0.0
			# Already beyond it (the line stepped up or he got pushed): get back onside now.
			if past > ONSIDE_HARD_MARGIN:
				velocity.x = - myTeam.playDir * max(abs(velocity.x), pOSpeed * ONSIDE_RETREAT_PACE)
		if Global.gameOn:
			_staminaTick(delta)
		else:
			# Dead ball (throw-ins, corners, goal kicks): everyone gets a breather.
			stamina = min(1.0, stamina + STAM_WALK_GAIN * delta)
		velocity = move_and_slide(velocity, up, false, 4)
		if stamina < 0.5:
			velocity *= pow(1.0 - STAM_SLOW * (1.0 - stamina * 2.0), delta / 0.01666667)
		_update_movement_animation()
		
		var newt = transform.looking_at(translation + view * 5.0, up.normalized())
		transform = transform.interpolate_with(newt, delta * 18)
		translation.y = - 0.2
		velocity *= inertia
		posI.translation = translation
		posI.translation.y = 0.1
		
	else:
		
		
		translation = myRoot._getPos()
		var vel = myRoot._getVel() * 60.0 * delta
		view = myRoot._getLook()
		acc = myRoot._getAcc()
		var up = Vector3.UP
		if (acc.length_squared() > 1.0):
			up += acc.normalized() * 0.3 * (pSpeed / pDSpeed)
		view.y = 0.05
		var newt = transform.looking_at(translation + view * 5, up.normalized())
		transform = transform.interpolate_with(newt, delta * 10)
		
		var astate = myRoot._getState()
		if myAState.get_current_node() != astate:
			if astate == "concede":
				myAState.set("parameters/StateMachine/concede/concedeSeek/seek_position", rand_range(0.0, 3.0))
			myAState.stop()
			myAState.travel(astate)
			
		var vl = vel.length() / pSpeed
		
		myATree["parameters/StateMachine/sprint/RunSpeed/scale"] = vl * 1.33
		myATree["parameters/StateMachine/sprinthard/sprintspeed/scale"] = vl * 1.33
		if myTeam.wescored:
					
		
			if Global.sfBeforeGf:
				if myTeam.Game.frame > myTeam.Game.startframe and myTeam.Game.frame < Global.goalframe:
					myATree["parameters/BlendCelebrate/blend_amount"] = 0
				else:
					myATree["parameters/BlendCelebrate/blend_amount"] = 1
			else:
				if myTeam.Game.frame < myTeam.Game.startframe and myTeam.Game.frame > Global.goalframe:
					myATree["parameters/BlendCelebrate/blend_amount"] = 1
				else:
					myATree["parameters/BlendCelebrate/blend_amount"] = 0


func _mp_apply_visual_state(animation):
	if animation == "" or myAState == null:
		return
	myATree.active = true
	if myAState.get_current_node() != animation:
		myAState.travel(animation)


func _update_movement_animation():
	if replay or myAState == null or not AI._moving():
		return
	if not ["idle", "walk", "sprint", "sprinthard"].has(AI.astate):
		return
	myATree.active = true
	var speed = velocity.length()
	var animation = "idle"
	if speed > 18:
		animation = "sprinthard" if pSpeed > pOSpeed else "sprint"
	elif speed > 1.5:
		animation = "walk"
	if myAState.get_current_node() != animation:
		myAState.travel(animation)
	AI.astate = animation

func _on_TrapArea_body_entered(body):
	if not (Global.gameOn):
		return
	if (ball._isCaught()) or not canControl or not AI._canControl() or AI._hasBall():
		
		return
	if Global.ballvel.length_squared() > 22000:
		
		return
	if (body == ball):
		if AI.state == AI.pstate.KICKER or AI.prevstate == AI.pstate.KICKER:
			
			return
		elif ball._slipsPast(self):
			return
		elif ball._canHead():
			if myTeam._ballInBox():
				if myTeam.zone == 3:
			
					if not AI._firstTimeShot():
						ball._ballTrapped(self)
						AI._posession()
						emit_signal("posession", myID)
				elif myTeam.zone == 1 and ball._isCrossing():
					if not AI._firstTimeClearance():
						ball._ballTrapped(self)
						AI._posession()
						emit_signal("posession", myID)
				else:
						ball._ballTrapped(self)
						AI._posession()
						emit_signal("posession", myID)
				
			else:
				ball._ballTrapped(self)
				AI._posession()
				emit_signal("posession", myID)
		elif ball._isTrapped() and myTeam.opponent.posession:
			
			if rand_range(0.0, TACKLE_ROLL) > _holdScore(ball.player):
				if ball.player.has_method("_push"):
					ball.player._push(velocity)
				ball._tapBall((Vector3(0, 0.5, 0) + ( - transform.basis.z + rand_range( - 0.5, 0.5) * transform.basis.x)) * 30, self)
			
			
				myTeam.opponent._lostPosession(myTeam.opponent.zone > 2)
			
				canControl = false
				
			
			
			
			
				tackledBall = true
				yield(get_tree().create_timer(0.1), "timeout")
				canControl = true
			else:
				if ball.player.has_method("_push"):
					ball.player._push(velocity)
	else:
		
		
		if AI.state == AI.pstate.SLIDE:
			var bods = myTrapArea.get_overlapping_bodies()
			var fouled = false
			if not tackledBall:
				for b in bods:
					if b == ball:
						fouled = false
						break
					# Only other footballers can be fouled (anything else would crash the engine).
					if b == myCollider or b.get_parent() == null or b.get_parent().get("myTeam") == null or b.get_parent().get("AI") == null:
						continue
					if b.get_parent().myTeam.teamID != myTeam.teamID and not ball._isShooting() and randf() >= clamp(pBallWin * 0.7 + (pTackle - 0.6) * 0.6, 0.0, 1.0):
						fouled = true
						hardFoul = false
						b.get_parent().AI._fouled()
			
				
			
			if not (fouled):
				for b in bods:
					if b != ball:
						if b != myCollider and b.get_parent() != null and b.get_parent().get("AI") != null and b.get_parent().AI._hasBall():
							if _slideRidden(b.get_parent()):
								continue
							b.get_parent().AI._tackled()
							
				
				
			else:
				myTeam._foul(translation, self)
		else:
			var pp = body.get_parent()
			if pp.myTeam.teamID != myTeam.teamID:
				if _contactChallenge(pp):
					return
				_push(body.get_parent().velocity)
				
				


# How well the man on the ball keeps it from this challenge, out of TACKLE_ROLL.
const TACKLE_ROLL = 9.0
const BALL_WIN_BONUS = 2.0

func _holdScore(holder):
	var hold = holder.pAgility
	if holder.get("skillUntil") != null and holder.skillUntil > OS.get_ticks_msec():
		hold += 3.0
	if not Global.elevenMode:
		# Even the best dribblers lose about one challenge in eight; possession sides are
		# press-resistant and lose fewer (see Team.POSS_PRESS_RESIST).
		var poss = holder.myTeam.tdata.possession if holder.get("myTeam") != null and holder.myTeam.tdata != null else 0.0
		return min(hold + poss * holder.myTeam.POSS_PRESS_RESIST if poss > 0.0 else hold, TACKLE_ROLL * (0.88 + 0.09 * poss))
	var res = holder.get("pPressRes")
	res = res if res else 0.0
	var holderStr = holder.get("pStrength")
	hold += res * 2.0
	if holderStr != null:
		hold += (holderStr - pStrength) * 4.0
	# Nobody is untackleable: press resistance only lowers the chance to about one in eight.
	var chance = lerp(0.25, 0.12, res)
	return min(hold, TACKLE_ROLL * (1.0 - chance)) - pBallWin * BALL_WIN_BONUS

# Any challenge with contact can win the ball, not just slides and toe-pokes: bumping into the
# man on the ball rolls the same tackle, scaled by how aggressive the challenger is. Good
# dribblers (high agility) still ride most of them.
const CONTACT_COOLDOWN = 450    # ms between contact challenges by the same player
const CONTACT_AGG_MIN = 0.6     # least aggressive challenger: 60% of the normal tackle chance
const CONTACT_AGG_MAX = 1.2     # most aggressive: 120%
var lastContact = 0

func _contactChallenge(holder):
	if holder.get("AI") == null or not holder.AI._hasBall() or ball.player != holder or not ball._isTrapped():
		return false
	# A human on the ball keeps the original agility-based dribbling: bumping into him won't take it.
	if not holder.isAI:
		return false
	if AI.state == AI.pstate.SLIDE or OS.get_ticks_msec() - lastContact < CONTACT_COOLDOWN:
		return false
	lastContact = OS.get_ticks_msec()
	var keep = clamp(_holdScore(holder) / TACKLE_ROLL, 0.0, 1.0)
	var win = (1.0 - keep) * lerp(CONTACT_AGG_MIN, CONTACT_AGG_MAX, clamp(pAggression, 0.0, 1.0)) * lerp(0.85, 1.2, clamp(pTackle, 0.0, 1.0))
	if randf() >= win:
		return false
	if holder.has_method("_push"):
		holder._push(velocity)
	ball._tapBall((Vector3(0, 0.5, 0) + (- transform.basis.z + rand_range(- 0.5, 0.5) * transform.basis.x)) * 30, self)
	myTeam.opponent._lostPosession(myTeam.opponent.zone > 2)
	tackledBall = true
	_briefNoControl()
	return true

func _briefNoControl():
	canControl = false
	yield(get_tree().create_timer(0.1), "timeout")
	canControl = true

# A slide wins the ball off almost anyone; only agile dribblers sometimes ride it
# (agility 10 keeps it about 30% of the time, 9 about 25%, 7.5 about 15%, 6.5 and below never).
const SLIDE_RIDE_FROM = 4.0
const SLIDE_RIDE_SCALE = 0.7

func _slideRidden(holder):
	var hold = _holdScore(holder)
	return randf() < clamp((hold - SLIDE_RIDE_FROM) / TACKLE_ROLL * SLIDE_RIDE_SCALE, 0.0, 0.35)

const ONSIDE_HARD_MARGIN = 1.0
const ONSIDE_RETREAT_PACE = 0.6
const HEADER_AIM_WIDTH = 0.75
const HEADER_OPEN_NET = 12.0    # keeper this far from the middle of his goal: an open net
const HEADER_OPEN_AIM = 0.4
func _on_HeadArea_body_entered(_body):
	if (_body != ball) or ( not Global.gameOn) or not ball._isFree() or not canHead:
		return
	if (AI.state == AI.pstate.HEAD) or (AI.state == AI.pstate.DIVINGH):
		if (myTeam.zone == 3):
			var shotV = myGoal
			var aim = 0.0
			if not isAI:
				
				aim = Input.get_joy_axis(myC, cud) * jflip
				if Global.touchPad.isActive():
					var mov = Global.touchPad.get_force()
					aim += mov.y * jflip * - 1.0
				aim *= myTeam.playDir
			if isAI or abs(aim) < 0.2:
				# Head it towards the side the keeper isn't covering; better headers of the ball
				# get closer to that spot, weaker ones stray towards the middle.
				var k = myTeam.opponent.players[0].translation
				var gmid = (myGoalL + myGoalR) * 0.5
				var awayL = (myGoalL - gmid).dot(k - gmid) < 0.0
				var skill = pAerial if aerialRated else 0.6
				aim = (- 1.0 if awayL else 1.0) * clamp(lerp(0.35, 0.9, skill) + rand_range( - 0.25, 0.25) * (1.2 - skill), 0.1, 1.0)
				# Open net (keeper stranded away from the middle of his goal): just put it into the
				# empty half, well inside the post.
				var kOff = Vector2(k.x - gmid.x, k.z - gmid.z).length()
				if kOff > HEADER_OPEN_NET:
					aim = (- 1.0 if awayL else 1.0) * HEADER_OPEN_AIM
			
			
			shotV = lerp(myGoalL, myGoalR, smoothstep( - 1, 1, aim))
			# Aim inside the posts (the middle 75% of the goal), not right at them.
			var mid = (myGoalL + myGoalR) * 0.5
			shotV = mid + (shotV - mid) * HEADER_AIM_WIDTH
			# Aim from the ball (it's struck at head height) at a point low in the goal. Measuring
			# from his feet tilted every header up and over the bar.
			shotV.y = rand_range(1.5, 4.5)
			shotV = shotV - ball.translation
			
			var headPower = (lerp(82.0, 105.0, pAerial) if aerialRated else 92.0) * Global.HEADER_SPEED
			var headdir = shotV.normalized() * headPower
			# The ball keeps a quarter of its pace when it's struck (SmartBall._shootBall); take the
			# cross's leftover speed off so the header goes where he aims, not on towards the far post.
			headdir -= ball.linear_velocity * 0.25
			if sign(transform.basis.z.x) == sign(myTeam.playDir):
				headdir = (myGoal - translation).normalized()
				ball._tapBall(headdir * 60.0 + Vector3(0, rand_range(20, 25), 0), self)
				print("!!!!!looping header!!1")
			
			else:
				ball._shootBall(self, headdir, Vector3(0, 0, 0))
			var stype = 3
			if AI.state == AI.pstate.DIVINGH:
				stype = 4
			myTeam._shot(myID, headdir, Vector3.ZERO, stype)
			myTeam.posession = false
	
		else:
			
			var todir = (myGoal - translation).normalized()
			
			
			ball._tapBall(todir * 50.0 + Vector3(0, rand_range(23, 30), 0), self)
			myTeam.momentum = (myTeam.zone > 2)
			myTeam.opponent.momentum = (myTeam.opponent.zone > 2)
		



		
	
	
	
	
	
	
func _ballHit():
	myTeam._ballHit()
	myTeam.opponent._ballHit()
func _say( var saying):
	if not Global.doSayings:
		return
		
	var s = Global.ll.fouls
	match saying:
		1:
			s = Global.ll.fouled
		2:
			s = Global.ll.recovered
		3:
			s = Global.ll.remorse
	playersay.text = s[int(rand_range(0, 6))]
	playersay.visible = true
func _shush():
	playersay.visible = false
	

func _doNewShot():
	
	if AI.isSP:
		
		
		setPieceShoot(shotdir)
		AI.isSP = false
		return
	
	elif shooting:
		shooting = false
		# The kick animation strikes the ball while the key may still be held: read finesse here too.
		if not isAI and not finesse:
			finesse = (Input.is_action_pressed(cfinesse) or OS.get_ticks_msec() < finesseArm) and not lowshot
		finesseArm = 0
		
		var m = Vector2(Input.get_joy_axis(myC, clr), Input.get_joy_axis(myC, cud))
		if Global.touchPad.isActive():
			m += Global.touchPad.get_force()
			m.y *= - 0.5
		if (_inputAction("p1_left")):
			m.x += - 0.5
		elif (_inputAction("p1_right")):
			m.x += 0.5
		if (_inputAction("p1_up")):
			m.y += - 0.5
		elif (_inputAction("p1_down")):
			m.y += 0.5
		shotcurl.y = range_lerp(m.x, - 1, 1, 1, - 1) * pCurl
	
		shotcurl.y *= myTeam.playDir
		shotcurl.z = - m.y * 3.25 * pCurl * jflip
		if shotcharge < 0.0:
			shotcharge = shotTimer.time_left * 2.0
	posI.visible = false
	sp.visible = false
	
	if Global.gameOn or Global.penOn:
		placed = isAI and AI.finishing
		if placed:
			shotdir = AI._finishSpot()
			var chip = AI._chipFinish()
			if chip != null and ball._canSave():
				AI.finishing = false
				canControl = false
				myTeam.posession = false
				ball._shootBall(self, chip, Vector3.ZERO)
				_flashMove("CHIP")
				myTeam._shot(myID, chip, Vector3.ZERO, 0)
				yield(get_tree().create_timer(0.1), "timeout")
				canControl = true
				return
		AI.finishing = false
		shoot(shotdir)

func _push( var v):
	
	if pushforce.length_squared() < 0.1:
		var knock = lerp(1.35, 0.55, pStrength) if Global.elevenMode else 1.0
		pushforce += sign(v.dot(transform.basis.x)) * transform.basis.x * rand_range(350, 450) * knock
		Global.game._oof()

# --- 11v11 long passing ---------------------------------------------------------------
# Lofts the ball on the flight that lands it at the target, with error set by the passer.
func _loftFlightTime(distance):
	# Short and medium lobs fly lower and quicker; long ones keep their full flight.
	var quicker = lerp(0.93, 1.0, smoothstep(130.0, 200.0, distance))
	var flight = clamp((0.95 + distance / 95.0) / 1.07 * quicker, 0.95, 3.0)
	# The longest balls hang a little longer rather than leaving the boot too fast.
	return clamp(max(flight, distance / 80.0), 0.95, 3.9)

func _loftAt(target, mate = null):
	var skill = clamp(pCurl * 0.6 + pShoot * 0.4, 0.0, 1.0)
	var miss = lerp(8.0, 1.2, skill)
	var offset = _capLob(target - translation)
	offset.y = 0.0
	offset += Vector3(rand_range( - miss, miss), 0.0, rand_range( - miss, miss))
	offset = myTeam._safePassSpot(translation + offset, mate) - translation
	offset.y = 0.0
	var hang = _loftFlightTime(offset.length())
	ball._loftBall(ball._lobVelocity(offset, hang), self)
	return offset

# Where a lob should come down: at a stationary receiver's feet, or short of a runner so it
# bounces into his path. Always inside the pitch so it can't run out of play.
const LOB_BOUNCE_SHARE = 0.05
# How far a lob carries on after landing, measured from the ball's own bounce and roll.
const LOB_DIRECT_GAP = 12.0
const LOB_BOUNCE_RUN = 34.0
const LOB_BOUNCE_PER_UNIT = 0.085
# The ball comes down a little before its nominal flight time.
const LOB_LEAD_TIME = 0.92

func _lobLanding(mate):
	var hang = _loftFlightTime((mate.translation - translation).length())
	var spot = mate.translation + mate.velocity * hang * LOB_LEAD_TIME
	hang = _loftFlightTime((spot - translation).length())
	spot = mate.translation + mate.velocity * hang * LOB_LEAD_TIME
	spot = myTeam._safePassSpot(spot, mate)
	spot = translation + _capLob(spot - translation)
	var flat = spot - translation
	flat.y = 0.0
	var distance = max(flat.length(), 1.0)
	var heading = flat / distance
	var lineX = 140.0 * Global.ps
	var lineZ = 90.0 * Global.ps
	# A receiver already out on the line gets it direct.
	var mateGap = min(lineX - abs(mate.translation.x), lineZ - abs(mate.translation.z))
	if mateGap < LOB_DIRECT_GAP:
		return spot
	var running = smoothstep(6.0, 18.0, mate.velocity.length())
	var short = clamp(distance * LOB_BOUNCE_SHARE, 2.0, 12.0) * running
	# Heading for a line, it comes down early and bounces on to the target.
	var toX = 1.0 - smoothstep(30.0, 70.0, lineX - abs(spot.x)) if heading.x * spot.x > 0.0 else 0.0
	var toZ = 1.0 - smoothstep(30.0, 70.0, lineZ - abs(spot.z)) if heading.z * spot.z > 0.0 else 0.0
	var towardLine = max(toX * smoothstep(0.25, 0.7, abs(heading.x)), toZ * smoothstep(0.25, 0.7, abs(heading.z)))
	short = max(short, towardLine * min(LOB_BOUNCE_RUN + distance * LOB_BOUNCE_PER_UNIT, distance * 0.6))
	return spot - heading * short

func _lobTo(mate):
	return _loftAt(_lobLanding(mate), mate)

# Long ball to a teammate, sent wherever he can actually reach it.
func chipTo(mate):
	var offset = _lobTo(mate)
	myTeam._cross(self)
	myTeam.posession = false
	AI._losePosession()
	return offset
