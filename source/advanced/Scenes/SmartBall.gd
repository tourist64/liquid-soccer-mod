extends RigidBody


var player = null
var shooter = null
var isShot = false

var curl = Vector3.ZERO
var aimedCorner = false
var pinAt = null
# The ball in the air is a corner delivery (nobody has touched it since).
var cornerBall = false
var drag = Vector3.ZERO
var Game = null
var oob = false
var oobpos = Vector3.ZERO
# 11v11: a pass nobody has touched yet dies on the grass instead of running out of play.
var passGuard = false
const LINE_BRAKE_LOOK = 0.6
const LINE_STOP_GAP = 3.0
# Lobs keep more pace in the air, so long ones needn't be struck absurdly hard.
var loftFlight = false
var lobbed = false
const LOB_AIR_DAMP = 0.1
const LOB_DRAG_CANCEL = 0.2
const LOB_LANDS_AT = 0.87
# A lob is only ever eased to a stop while rolling, and gently.
const LOB_ROLL_HEIGHT = 1.2
const LOB_MAX_BRAKE = 60.0
var trail = null
var minPassSpeed = 80
var maxPassSpeed = 100


var doHit = false
var rayC = null

var shotV = Vector3.ZERO
var dirHit = Vector3.ZERO
var isUp = false
var Nn = Vector3(1, 0, 0)
var lastPlayer = null
var hitCount = 0
var canSave = true
enum bstate{OPEN, SHOOTING, TRAPPED, CAUGHT, CROSSING}
var state
var hitK = null
var offsideFlags = {}
var offsideExempt = false
var sa = null
var sas = null

func _ready():
	if Global.elevenMode and Global.ELEVEN_CUSTOM_PRESENTATION:
		# Closer to a real ball at the 11v11 pitch scale (still a touch big so it reads on screen).
		$MeshInstance.scale *= 0.9
	
	
	state = bstate.OPEN
	sa = $SaveArea / CollisionShape
	sas = $SaveArea / CollisionShape.shape
	
func _initialize():
	player = null
	shooter = null
	linear_velocity = Vector3.ZERO
	
	state = bstate.OPEN
	Game = Global.game
	
	
func _physics_process(delta):
	# Safety net: whoever ends up with the ball, by any route (trap, first touch, pickup), is
	# pulled up if he was flagged offside when it was played.
	if slips.size() > 0 and (state != bstate.OPEN or not Global.gameOn or _sincePass() > KEEP_FLIGHT):
		_endSlips()
	if Global.gameOn and offsideFlags.size() > 0 and player != null and offsideFlags.has(player):
		_callOffside(player)
	
	
	sa.global_transform.origin = global_transform.origin + linear_velocity * delta * 1.2
	sa.global_transform.origin.y = max(2.0, sa.global_transform.origin.y)
	
	if state == bstate.SHOOTING:
		
		var left = linear_velocity.normalized().cross(Vector3.UP)
		if (linear_velocity.x < 0.0):
			left = - left
		
		apply_central_impulse(((curl.z * left) + (curl.y * Vector3.UP)) * delta * 50.0)
		curl.z *= 0.98
		
		
		
	
	elif state == bstate.CROSSING:
		apply_central_impulse(curl * delta * 50.0)
		
		curl *= 0.98
		
		
	else:
		curl *= 0.995







			
		
		

		
		
















		
		
		
	if (Global.gameOn) and ( not oob):
		if (abs(translation.x) > 140.0 * Global.ps) or (abs(translation.z) > 90.0 * Global.ps):
			oobpos = translation
			var lst = player
			if not lst:
				lst = lastPlayer
			if not lst:
				lst = shooter
			oob = true
			yield(get_tree().create_timer(0.16), "timeout")
			Game._oob(lst)
	elif (Global.penShoot) and Global.penOn:
		if (abs(translation.x) > 140.0 * Global.ps) or (abs(translation.z) > 90.0 * Global.ps):
			yield(get_tree().create_timer(0.06), "timeout")
			Game._shootoutMissed()
	
func _integrate_forces(pstate):
	# A throw-in waiting to be taken: the ball stays on the touchline where it went out, so the
	# players line up there (they used to follow it as it rolled back into the middle).
	if pinAt != null:
		if Global.gameOn or state != bstate.OPEN:
			pinAt = null
		else:
			pstate.linear_velocity = Vector3.ZERO
			pstate.angular_velocity = Vector3.ZERO
			pstate.transform.origin = pinAt
			return
	if state == bstate.TRAPPED:
		var diff = translation - (player.myArea.get_global_transform().origin)
		diff.y = 0
		if (diff.length() > 0.01):
			
			pstate.linear_velocity = - diff * 20 + Vector3(0, - 1, 0)
		
		
		
	elif state == bstate.CAUGHT:
		var pos = (player.myCaught.get_global_transform().origin)
		
		pos.y = max(0.0, pos.y)
		pstate.linear_velocity = Vector3.ZERO
		pstate.transform.origin = pos
		
		
			
		
	elif state == bstate.SHOOTING:
		pstate.linear_velocity *= drag
	elif passGuard and state == bstate.OPEN and Global.gameOn:
		if loftFlight:
			_carryLob(pstate)
		_brakeAtLines(pstate)
		
	pstate.transform.origin.y = max(0.0, pstate.transform.origin.y)
func _lineBrake(along, speed, line, step):
	var outward = speed * sign(along)
	var gap = line - abs(along) - LINE_STOP_GAP
	if outward <= 0.0 or gap > outward * LINE_BRAKE_LOOK:
		return speed
	if lobbed:
		var eased = max(0.0, outward - LOB_MAX_BRAKE * step)
		return eased * sign(along)
	if gap <= 0.0:
		return 0.0
	return speed * max(0.0, 1.0 - outward / (2.0 * gap) * step)

func _carryLob(pstate):
	var v = pstate.linear_velocity
	if translation.y < 1.0 and v.y < 0.0:
		loftFlight = false
		return
	var keep = exp(LOB_DRAG_CANCEL * pstate.step)
	pstate.linear_velocity = Vector3(v.x * keep, v.y, v.z * keep)

func _brakeAtLines(pstate):
	if loftFlight or (lobbed and translation.y > LOB_ROLL_HEIGHT):
		return
	var v = pstate.linear_velocity
	var before = Vector2(v.x, v.z).length()
	# Leave the goal mouth alone so a pass can still roll into an empty net.
	if abs(translation.z) > abs(Game.team1.goalL.z) + 3.0:
		v.x = _lineBrake(translation.x, v.x, 140.0 * Global.ps, pstate.step)
	v.z = _lineBrake(translation.z, v.z, 90.0 * Global.ps, pstate.step)
	var after = Vector2(v.x, v.z).length()
	if after < before:
		pstate.linear_velocity = v
		pstate.angular_velocity *= after / before

func _ballTrapped( var cplayer):
	_endSlips()
	cornerBall = false
	# A restart's offside exemption covers only its own delivery: once anyone has the ball in
	# live play it's gone, so it can never leak into the next pass in open play.
	if Global.gameOn:
		offsideExempt = false
	passGuard = false
	if _callOffside(cplayer):
		return
	offsideFlags.clear()
	if (Global.gameOn):
		Global.ms.gainedBy(cplayer, player)
		trail.render = false
		state = bstate.TRAPPED
		if player:
			player.AI._losePosession()
		player = cplayer
		isShot = false
		linear_velocity = player.velocity * 2.0
		
func _ballFree():
	passGuard = false
	
	
	
	state = bstate.OPEN
	player = null
	isShot = false
		
func _ballCaught( var cplayer):
	pinAt = null
	cornerBall = false
	passGuard = false
	
	if not canSave:
		return false
	if isShot:
		Global.ms.saved(cplayer)
	else:
		Global.ms.gainedBy(cplayer, null)
	offsideFlags.clear()
	# A keeper's catch in live play also ends any restart's exemption, so his long kick or throw
	# afterwards is judged for offside like any other pass.
	if Global.gameOn:
		offsideExempt = false
	trail.render = false
	linear_velocity = Vector3.ZERO
		
		
	state = bstate.CAUGHT
	player = cplayer
	isShot = false
	return true
		
		
	

func _shootBall( var shootr, var direction, var curldirection):
	cornerBall = false
	passGuard = false
	if state == bstate.CAUGHT or _callOffside(shootr):
		return
	_recordOffside(shootr, direction)
	if shootr != null and shootr.get("myGoal") != null:
		Global.ms.shot(shootr, translation, shootr.myGoal)
	state = bstate.SHOOTING
	linear_velocity *= 0.25
	linear_velocity.y = 0.01
	lastPlayer = null
	shooter = shootr
	isShot = true
	player = null
	doHit = false
	curl = curldirection * 1.5
	if abs(curl.z) > 0.25:
		drag = Vector3(0.995, 1.0, 0.995)
	else:
		drag = Vector3.ONE
	
	trail.render = true
	apply_central_impulse(direction)
	shotV = linear_velocity
	$BallKicked.play()
	hitCount = 0
	
	
	
# maxSpeed: through balls may be hit up to this hard to reach a far runner (0 = the normal cap).
# The ball's own physics do the rest, so a harder ball simply rolls on further.
# Remember who played it, for assists.
func _noteTouch(passer):
	if passer.get("myPlayer") != null:
		passer = passer.myPlayer
	if passer.get("myTeam") != null:
		passer.myTeam._touched(passer.myID)

# Pass accuracy by rating: elite passers (vision/passing ~90) put it on the money; weaker ones
# are a few degrees off and sometimes mishit it, more so with an opponent close by.
const PASS_ERR_POOR = 0.11      # radians of spread for a ~55 rated passer
# A possession side's pass (tdata.possession): a presser on the passer's toes can't take it as it
# leaves the foot, and computer players stick a leg out at it in vain more often. A person who
# reads the pass always gets it.
const KEEP_RELEASE = 0.2          # seconds
const KEEP_PAST_LEG = 0.6         # x possession: chance it runs past a computer player
const KEEP_FLIGHT = 1.5           # seconds: after that a stray pass is anyone's
var passFrame = - 1000
var slips = []
const PASS_ERR_KEEPS = 0.7       # a full possession side cuts the spread by this much
const PASS_MISHIT = 0.28        # a proper mishit
const KEEP_AI = 0.6              # every AI side gets at least this much of it...
const PASS_ERR_AI = 0.035        # ...and never spreads its passes more than this (radians), or scuffs one

func _keepShare(tm):
	return max(tm.tdata.possession, KEEP_AI) if tm.AIteam else tm.tdata.possession

func _slipsPast(p):
	if state != bstate.OPEN or isShot or not Global.gameOn or shooter == null or not is_instance_valid(shooter):
		return false
	var tm = shooter.get("myTeam")
	if tm == null or tm == p.myTeam or tm.tdata == null or _keepShare(tm) <= 0.0:
		return false
	return slips.has(p) or _sincePass() < KEEP_RELEASE

func _sincePass():
	return float(Engine.get_physics_frames() - passFrame) / max(Engine.iterations_per_second, 1)

# As the pass leaves: which computer players it will run past (their bodies don't block it either).
func _startSlips(passer):
	_endSlips()
	var tm = passer.get("myTeam")
	if not Global.gameOn or tm == null or tm.tdata == null or _keepShare(tm) <= 0.0:
		return
	for i in range(1, tm.opponent.players.size()):
		var o = tm.opponent.players[i]
		if o != null and is_instance_valid(o) and o.isAI and randf() < KEEP_PAST_LEG * _keepShare(tm):
			slips.append(o)
			_slipBodies(o, true)

func _slipBodies(o, on):
	for b in [o] + o.get_children():
		if b is PhysicsBody:
			if on:
				add_collision_exception_with(b)
			else:
				remove_collision_exception_with(b)

func _endSlips():
	for o in slips:
		if is_instance_valid(o):
			_slipBodies(o, false)
	slips = []

func _passError(direction, passer):
	if not Global.gameOn or passer == null or passer.get("pPass") == null:
		return direction
	var q = clamp((float(passer.pPass) - 0.6) / 0.35, 0.0, 1.0)
	var spread = lerp(PASS_ERR_POOR, 0.008, q)
	var pressure = 1.0
	if passer.get("myTeam") != null and passer.myTeam.opponent != null:
		for o in passer.myTeam.opponent.players:
			if o != null and is_instance_valid(o) and o.translation.distance_to(passer.translation) < 7.0 * Global.ps:
				pressure = 1.6
				break
	spread *= pressure
	# Possession sides hardly misplace a pass, and never scuff one.
	var keeps = 0.0
	if passer.get("myTeam") != null and passer.myTeam.tdata != null:
		keeps = passer.myTeam.tdata.possession
	spread *= 1.0 - PASS_ERR_KEEPS * keeps
	var ai = passer.get("myTeam") != null and passer.myTeam.AIteam
	if ai:
		spread = min(spread, PASS_ERR_AI)
	var ang = rand_range(- spread, spread)
	var weight = 1.0 + rand_range(- spread, spread) * 0.8
	if keeps <= 0.0 and not ai and rand_range(0, 1) < lerp(0.10, 0.0, q) * pressure:
		ang += PASS_MISHIT * (1 if randf() < 0.5 else -1)
		weight *= rand_range(0.7, 1.25)
	# A lob keeps the original game's flight; a poor pass only sends it off line.
	if Global.originalPasses() and direction.y > 6.0:
		weight = 1.0
	var flat = Vector3(direction.x, 0.0, direction.z).rotated(Vector3.UP, ang) * weight
	return Vector3(flat.x, direction.y * weight, flat.z)

func _passBall( var direction, var passer, var maxSpeed = 0.0, var keepPace = false):
	# Keepers pass themselves as their AI node; the rest of the game expects the player.
	if passer.get("myPlayer") != null:
		passer = passer.myPlayer
	if _callOffside(passer):
		return
	_recordOffside(passer, direction)
	_noteTouch(passer)
	Global.ms.passMade(passer)
	passFrame = Engine.get_physics_frames()
	_startSlips(passer)
	
	oob = false
	linear_velocity *= 0.1
	state = bstate.OPEN
	shooter = passer
	lastPlayer = null
	player = null
	
	var dl = direction.length()
	if Global.originalPasses() and not keepPace:
		maxSpeed = 0.0
	var dr = _passError(direction, passer)
	var ddl = dl if keepPace else max(minPassSpeed, min(dl, max(maxPassSpeed, maxSpeed)))
	
	isShot = false
	$BallPassed.play()
	apply_central_impulse(dr * (ddl / dl) + Vector3(0, 5, 0))
	passGuard = Global.elevenMode
	loftFlight = false
	lobbed = false
	
	
func _crossBall( var direction, var passer, var curld, var islow, var exact = false):
	passGuard = false
	if _callOffside(passer):
		return
	_recordOffside(passer)
	_noteTouch(passer)
	Global.ms.passMade(passer)
	cornerBall = abs(translation.x) > 130.0 * Global.ps and abs(translation.z) > 75.0 * Global.ps
	
	linear_velocity *= 0.25
	var d = direction
	
	shooter = passer
	lastPlayer = null
	player = null
	curl = curld
	
	var dl = direction.length()
	d = d / dl
	dl *= 1.1
	
	
	state = bstate.CROSSING
	$BallPassed.play()
	var high = 30
	if islow:
		high = 10
		dl *= 1.1
	isShot = false
	
	# A corner aimed with the marker (Game.cornerAim) lands where it was aimed, like the other exact crosses.
	var aimed = aimedCorner
	aimedCorner = false
	# Corners too: the old corner kick flew far too fast and carried past everyone.
	if Global.elevenMode or exact:
		# Crosses land where they are aimed, flying at a realistic pace (about 20 m/s lofted, a bit
		# more along the ground) instead of the old rockets that carried a third past their aim.
		linear_velocity = Vector3.ZERO
		curl = curld * CROSS_CURL
		curl.y = 0.0
		var off = direction
		if not Global.elevenMode:
			var cside = passer.get("myTeam") if passer != null else null
			if cside != null and cside.tdata.get("crossPace") != null and cside.tdata.crossPace < 1.0:
				off *= cside.tdata.crossPace
		# The ball bends in flight (the curl pushes it sideways the whole way), so it is aimed off by
		# however far the curl will carry it and still arrives where the cross was meant to go.
		var arcadeX = not Global.elevenMode
		var frames = _crossFlightTime(off, islow, arcadeX) * 60.0
		var drift = Vector3(curl.x, 0.0, curl.z) * CROSS_DRIFT_PER_CURL * (frames - 49.0 * (1.0 - pow(0.98, frames)))
		if aimed:
			drift *= AIMED_CORNER_DRIFT
		apply_central_impulse(_crossVelocity(off - drift, islow, arcadeX))
	else:
		var lift = high
		# Open-play crosses carry past their aim in this game; some sides play them shorter.
		var side = passer.get("myTeam") if passer != null else null
		if side != null and side.tdata.get("crossPace") != null and side.tdata.crossPace < 1.0:
			if not (abs(translation.x) > 130.0 * Global.ps and abs(translation.z) > 75.0 * Global.ps):
				dl *= side.tdata.crossPace
		# Corners come in a little slower and flatter, so there is more time to react and they still arrive at head height.
		if abs(translation.x) > 130.0 * Global.ps and abs(translation.z) > 75.0 * Global.ps:
			dl *= CORNER_PACE
		apply_central_impulse(d * dl + Vector3(0, lift, 0))


func _tapBall( var direction, var passer):
	cornerBall = false
	passGuard = false
	if _callOffside(passer):
		return
	_recordOffside(passer, direction)
	
	
	oob = false
	linear_velocity *= 0.4
	state = bstate.OPEN
	
	
	shooter = passer
	lastPlayer = null
	if player:
		player.AI._losePosession()
	$BallPassed.play()
	player = null
	isShot = false
	
	apply_central_impulse(direction)
	
func _loftBall( var flight, var passer):
	if _callOffside(passer):
		return
	_recordOffside(passer)
	_noteTouch(passer)
	Global.ms.passMade(passer)
	oob = false
	linear_velocity = Vector3.ZERO
	state = bstate.OPEN
	shooter = passer
	lastPlayer = null
	player = null
	isShot = false
	$BallPassed.play()
	apply_central_impulse(flight)
	passGuard = Global.elevenMode
	loftFlight = Global.elevenMode
	lobbed = Global.elevenMode

func _reset():
	
	visible = true
func _replay():
	visible = false

func resetSave():
	canSave = true
# Share of parried shots the keeper pushes round the post or over the bar for a corner, instead
# of back into play (good keepers do it a little more often).
const PARRY_CORNER_CHANCE = 0.5
const PARRY_POST_CLEAR = 7.0

# Where a parried ball goes: the way it would really come off his gloves. It bounces off the side of
# him it hit, keeps going the way it was already travelling sideways, and a harder shot comes off
# harder. Never back towards the goal unless it is tipped over the bar or round the post.
const PARRY_KEEP = 0.38            # share of the shot's pace it keeps
const PARRY_MIN = 24.0
const PARRY_MAX = 56.0
const PARRY_REACH = 6.0            # this far from his middle it is a fingertip, turned well wide
const PARRY_OPEN = 0.55            # how far a fingertip turns the bounce
const PARRY_CENTRE = 1.0           # hit him this close to his middle: the shot's own angle decides

func _parryVelocity(N, ddir, iUp, handling, postL, postR):
	# Away from the goal he is guarding, whichever way his body has twisted. postL and postR are
	# his team's goalL and goalR: the posts of the goal they attack, at the other end of the pitch
	# (the minus sign here used to send nearly every parry back towards his own net).
	var out = sign(postL.x) if postL != null else sign(N.x)
	if out == 0:
		out = 1.0
	# The shot as it came in. If the ball has already bounced off his body, use the shot as struck.
	var v = Vector3(linear_velocity.x, 0.0, linear_velocity.z)
	if v.x * out > 0.0 or v.length() < 10.0:
		var struck = Vector3(shotV.x, 0.0, shotV.z)
		if struck.x * out < 0.0:
			v = struck
	if v.length() < 10.0 or v.x * out > 0.0:
		v = Vector3( - out * max(v.length(), 30.0), 0.0, v.z * 0.5)
	# Which side of him it hit.
	var off = 0.0
	if lastPlayer != null and is_instance_valid(lastPlayer):
		off = translation.z - lastPlayer.translation.z
	var side = sign(off)
	if abs(off) < PARRY_CENTRE:
		side = sign(v.z) if abs(v.z) > 2.0 else (sign(translation.z) if translation.z != 0.0 else 1.0)
	var pace = clamp(v.length() * PARRY_KEEP, PARRY_MIN, PARRY_MAX)
	var edge = clamp(abs(off) / PARRY_REACH, 0.0, 1.0)
	if iUp and translation.y > 7.5 and not Global.isPenalties:
		# Tipped over: carries on over the bar.
		return Vector3( - out * 28.0, rand_range(30.0, 44.0), clamp(v.z * 0.3, - 14.0, 14.0) + side * edge * 10.0)
	if isShot and postL != null and not Global.isPenalties and edge > 0.25 and v.z * side > - 0.2 * abs(v.x) and randf() < PARRY_CORNER_CHANCE + 0.15 * (clamp(handling, 0.0, 1.0) - 0.5):
		# Fingertips round the post on the side it was heading: mostly on towards the goal line,
		# pushed just wide enough of the post.
		var gHalf = abs(postL.z - postR.z) * 0.5
		var lineDist = abs(abs(postL.x) - abs(translation.x))
		var a = rand_range(0.8, 1.1)
		var b = rand_range(0.6, 1.0)
		var need = gHalf + PARRY_POST_CLEAR - side * translation.z
		if need > 0.0 and b * lineDist / a < need:
			b = need * a / max(lineDist, 0.5)
		if b <= 1.6:
			return Vector3( - out * a, rand_range(0.2, 0.6), side * b) * rand_range(25.0, 30.0)
	# Bounce: his gloves face the shot head on in the middle and turn outwards towards the edge.
	var normal = Vector3(out, 0.0, side * edge * PARRY_OPEN).normalized()
	var dir = v.normalized().bounce(normal)
	# Good hands push it further out to that side; a poor keeper sometimes spills it in front of him.
	if randf() < lerp(0.55, 0.95, clamp(handling, 0.0, 1.0)):
		dir.z += side * rand_range(0.25, 0.6)
	# Always back out, and never across him against both the shot and the side it hit.
	dir.x = out * max(abs(dir.x), 0.3)
	if edge > 0.25 and sign(dir.z) != side:
		dir.z = side * rand_range(0.1, 0.3)
	dir.y = 0.0
	dir = dir.normalized() * pace
	dir.y = rand_range(0.0, 12.0)
	return dir

func _reflectSaved( var N, var ddir, var iUp: bool, var handling = 0.6, var postL = null, var postR = null):
	if state == bstate.CAUGHT:
		canSave = true
		return
	
	if canSave:
		canSave = false
		# only a shot counts as a save (a punched cross does not)
		if isShot:
			Global.ms.saved(null)
		
	
	
	
		var bv = _parryVelocity(N, ddir, iUp, handling, postL, postR)
		linear_velocity = Vector3.ZERO
		apply_central_impulse(bv)
		Game._hitP()
		trail.render = false
		state = bstate.OPEN
		isShot = false
		
		if player:
			player.AI._losePosession()
			player = null

		$BallBounce.play()
		
		yield(get_tree().create_timer(0.2), "timeout")
		canSave = true
		
func _canSave():
	return canSave and (Global.gameOn or Global.penOn)
func _isOpen():
	return state == bstate.OPEN
func _isFree():
	return state == bstate.OPEN or state == bstate.CROSSING or state == bstate.SHOOTING
func _isTrapped():
	return state == bstate.TRAPPED
func _isShooting():
	return state == bstate.SHOOTING or isShot
func _isCaught():
	return state == bstate.CAUGHT
func _isCrossing():
	return state == bstate.CROSSING
func _canHead():
	return state == bstate.OPEN or state == bstate.CROSSING
	
func _on_Ball_body_entered(body):
	# A deflection off anyone but the passer is a new ball: it can go out like any other.
	if passGuard and body.get_collision_layer_bit(7) and body.get_parent() != shooter:
		passGuard = false
	# The woodwork rings whenever the ball hits it, not only on shots (passes, crosses, rebounds).
	if body.get_collision_layer_bit(22) and state != bstate.SHOOTING and linear_velocity.length() > 2.0:
		$PostSounds.play()
	if (state == bstate.SHOOTING):
		
		
		
		
		hitCount += 1
		curl *= 0.2
		if body.get_collision_layer_bit(7):
			
			
			if linear_velocity.normalized().dot(shotV.normalized()) < 0.1:
				trail.render = false
				$BallBounce.play()
				
				state = bstate.OPEN
				
				
				
				Game._hitP()
			
			lastPlayer = body.get_parent()
			if offsideFlags.has(lastPlayer) and _callOffside(lastPlayer):
				return
		elif body.get_collision_layer_bit(22):
			$PostSounds.play()
			trail.render = false
			
			state = bstate.OPEN
			Game._catch()
			Game._hitP()
			
		elif not (body.get_collision_layer_bit(14)) or hitCount > 1:
			trail.render = false
			$BallBounce.play()
			
			state = bstate.OPEN
			Game._hitP()
	elif (state == bstate.CROSSING):
		
		
		if body.get_collision_layer_bit(7):
			lastPlayer = body.get_parent()
			if offsideFlags.has(lastPlayer) and _callOffside(lastPlayer):
				return
			
				
			linear_velocity *= 0.85
		state = bstate.OPEN
		Game._hitP()
	elif (state == bstate.OPEN) and body.get_collision_layer_bit(7):
		lastPlayer = body.get_parent()
		if offsideFlags.has(lastPlayer) and _callOffside(lastPlayer):
			return
		
		lastPlayer._ballHit()
		
		linear_velocity *= 0.75
		
		apply_central_impulse(Vector3(0, - 5, 0))
			
		
		Game._hitP()


func _on_Ball_input_event(_camera, _event, _click_position, _click_normal, _shape_idx):
	pass

# --- 11v11 offside --------------------------------------------------------------------
# Offside is judged the moment the ball is played and called if a flagged player touches it.
# Corners, throw-ins and goal kicks set offsideExempt so their first kick cannot be offside.
const OFFSIDE_KICK_REACH = 10.0
# A defender's header that only flicks a ball on towards his own goal (a lob over the line,
# say) is a deflection: the attackers' offside snapshot stands. A real clearance back upfield
# is a deliberate play and resets it.
const DEFLECT_HEIGHT = 4.0
func _isDeflection(kicker, direction):
	if offsideFlags.size() == 0 or kicker == null or kicker.get("myTeam") == null or translation.y < DEFLECT_HEIGHT:
		return false
	var attackers = offsideFlags.keys()[0].myTeam
	if kicker.myTeam == attackers:
		return false
	return direction.x * attackers.playDir > 0.0

func _recordOffside(kicker, direction = null):
	var kp = kicker.get("myPlayer") if kicker != null and kicker.get("myPlayer") != null else kicker
	if direction != null and _isDeflection(kp, direction):
		return
	# Only a player actually at the ball can play it: a stray call from someone far away (an AI
	# acting on a stale possession) must not wipe the snapshot taken when the ball was played.
	var kn = kicker.get("myPlayer") if kicker != null and kicker.get("myPlayer") != null else kicker
	# Measured along the ground: a header meets the ball well above his feet.
	if kn != null and kn is Spatial:
		var gap = kn.global_transform.origin - global_transform.origin
		if Vector2(gap.x, gap.z).length() > OFFSIDE_KICK_REACH:
			return
	offsideFlags.clear()
	if kicker == null or kicker.get("myTeam") == null:
		return
	if offsideExempt:
		offsideExempt = false
		return
	offsideFlags = kicker.myTeam._offsidePlayers(kicker)

func _callOffside(toucher):
	if not (Global.gameOn and offsideFlags.has(toucher)):
		return false
	offsideFlags.clear()
	toucher.myTeam._offsideCalled(toucher)
	return true

# --- 11v11 lofted balls ---------------------------------------------------------------
# Launch velocity that lands the ball at a horizontal offset after the given hang time.
# Air damping measured on the real ball is cancelled by a higher launch speed.
const CORNER_PACE = 0.9
const LOFT_DAMP = 0.39
const CROSS_CURL = 0.55
# Share of the computed curl drift allowed for on a marker-aimed corner (measured in play).
const AIMED_CORNER_DRIFT = 0.5
# Sideways distance a unit of curl carries the ball over a flight of N frames is this times
# (N - 49 * (1 - 0.98^N)): the curl force fades by 2% a frame; 0.82 allows for air drag.
const CROSS_DRIFT_PER_CURL = 0.694 * 0.82
const LOW_CROSS_MIN = 90.0
const LOW_CROSS_MAX = 112.0

func _lobVelocity(offset, hang):
	var airborne = hang * LOB_LANDS_AT
	var damped = LOB_AIR_DAMP * airborne
	var flight = Vector3(offset.x, 0.0, offset.z) / airborne * (damped / (1.0 - exp( - damped)))
	flight.y = 0.5 * 20.0 * gravity_scale * hang
	return flight

func _loftVelocity(offset, hang):
	var damped = LOFT_DAMP * hang
	var flight = Vector3(offset.x, 0.0, offset.z) / hang * (damped / (1.0 - exp( - damped)))
	flight.y = 0.5 * 20.0 * gravity_scale * hang
	return flight

func _crossFlightTime(direction, islow, arcade = false):
	var dist = Vector3(direction.x, 0.0, direction.z).length()
	if islow and arcade:
		var v0 = _lowCrossPace(dist)
		var under = max(v0 * v0 - 2.0 * LOW_CROSS_DECEL * dist, 0.0)
		return (v0 - sqrt(under)) / LOW_CROSS_DECEL
	if islow:
		return dist / clamp(dist * 1.2, LOW_CROSS_MIN, LOW_CROSS_MAX)
	return clamp(0.95 + dist / 95.0, 1.4, 2.9)

const LOW_CROSS_MIN_8 = 40.0
const LOW_CROSS_MAX_8 = 86.0
# A ground cross slows down about this much per second along the grass, so it is struck just hard
# enough to get to its target and run on a few yards (a fixed minimum pace sent short ones rolling
# right through the box and out the other side).
const LOW_CROSS_DECEL = 36.0
const LOW_CROSS_RUN_ON = 10.0
func _lowCrossPace(dist):
	return clamp(sqrt(2.0 * LOW_CROSS_DECEL * (dist + LOW_CROSS_RUN_ON)), LOW_CROSS_MIN_8, LOW_CROSS_MAX_8)
func _crossVelocity(direction, islow, arcade = false):
	var flat = Vector3(direction.x, 0.0, direction.z)
	if islow and arcade:
		return flat.normalized() * _lowCrossPace(flat.length()) + Vector3(0, 6.0, 0)
	# A little quicker than a lob over the same distance.
	var hang = clamp(0.95 + flat.length() / 95.0, 1.4, 2.9)
	if islow:
		# Driven along the ground: quicker than a through ball, well below shot pace.
		return flat.normalized() * clamp(flat.length() * 1.2, LOW_CROSS_MIN, LOW_CROSS_MAX) + Vector3(0, 6.0, 0)
	return _loftVelocity(flat, hang)
