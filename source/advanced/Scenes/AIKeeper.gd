extends Spatial


var myPlayer
var myGoal
var myGoalR
var myGoalL
var dGoal
var myTeam
var pos
var vel
var view
var shotview
var target = Vector3.ZERO
var atarget = null
var AIKeeper = true
var isHuman = false
var shooter
var shotDir = Vector3.UP
var shottype = 0
var diveframe
var diveUp = Vector3.UP
var isUp = false
var divedir = 1
var diving = false
var divevel = Vector3.ZERO
var dcount = 0
var flip = 1
var pen = false
var fk = false
var dview = Vector3.ZERO
var ball = null
var DZ = false
var fkdir = Vector3.ZERO
var fkcurl = Vector3.ZERO
var isFK = false
var doKick = true
var lineupcount = 0
var longTarget = Vector3.ZERO

enum pstate{IDLE, PCONTROL, DEFEND, SUPPORT, PRESS, POSESSION, CELEBRATE, REPLAY, INCOMING, LONGSHOT, DIVE, CONCEDE, PENALTY, ACTIVE, CAUGHT, CLEARING, INCROSS, KICKER, SHOOTACTIVE, SHOOTOUT, LAP}
# Where the current dive should stop sliding sideways (see Keeper.gd); off for penalties.
var diveStopOn = false
var diveStopZ = 0.0
var diveStopPoint = Vector3.ZERO
var diveStopDir = Vector3.ZERO
# Share of his dive speed he has for this shot: lower in a clean one-on-one (_isOneOnOne).
var diveCap = 1.0
# Shot dives keep reading the ball and steer onto it (Keeper.gd); how far short his feet aim.
var diveTrack = false
var diveReach = 0.0
var stateFunc = {}
var state
var tostate
var cCelebTarget = 0


var debugtarget = null


func _ready():
	
	state = pstate.IDLE
	tostate = pstate.DEFEND
	stateFunc[pstate.IDLE] = funcref(self, "idleState")
	stateFunc[pstate.SUPPORT] = funcref(self, "supportState")
	stateFunc[pstate.DEFEND] = funcref(self, "defendState")
	stateFunc[pstate.PRESS] = funcref(self, "pressState")
	stateFunc[pstate.POSESSION] = funcref(self, "posessionState")
	stateFunc[pstate.CELEBRATE] = funcref(self, "celebrateState")
	stateFunc[pstate.REPLAY] = funcref(self, "replayState")
	stateFunc[pstate.DIVE] = funcref(self, "diveState")
	stateFunc[pstate.INCOMING] = funcref(self, "incomingState")
	stateFunc[pstate.INCROSS] = funcref(self, "inCrossState")
	stateFunc[pstate.LONGSHOT] = funcref(self, "longShotState")
	stateFunc[pstate.CONCEDE] = funcref(self, "replayState")
	stateFunc[pstate.PENALTY] = funcref(self, "penaltyState")
	
	stateFunc[pstate.PCONTROL] = funcref(self, "checkInput")
	stateFunc[pstate.ACTIVE] = funcref(self, "activeState")
	stateFunc[pstate.CAUGHT] = funcref(self, "caughtState")
	stateFunc[pstate.CLEARING] = funcref(self, "clearingState")
	stateFunc[pstate.KICKER] = funcref(self, "kickerState")
	stateFunc[pstate.SHOOTACTIVE] = funcref(self, "activeState")
	stateFunc[pstate.SHOOTOUT] = funcref(self, "shootoutState")
	stateFunc[pstate.LAP] = funcref(self, "lapState")
	
	
func _initialize( var team, var goal, var _goall, var _goalr, var dgoal):
	myPlayer = get_parent()
	myTeam = team
	myGoal = goal
	dGoal = dgoal
	ball = myPlayer.ball
	myPlayer.pTSmart = lerp(0.02, 0.2, myPlayer.pTSmart * 0.1)
	debugtarget = myPlayer.get_parent().get_node("DebugTarget")
	
	
	if not myTeam.AIteam:
		myPlayer.catchDistance = 13000

func _quadratic_bezier(p0: Vector3, p1: Vector3, p2: Vector3, t: float):
	var q0 = p0.linear_interpolate(p1, t)
	var q1 = p1.linear_interpolate(p2, t)
	var r = q0.linear_interpolate(q1, t)
	return r

func seek():
	
	
	var diff = (target - pos)

	var dl = diff.length()
	var speed = smoothstep(0, 4, dl * 1.0)
	var quick = 1.0
	# Sharp keepers (rated above 8.5) keep level with the ball: quicker feet, and they only
	# ease off right on their spot.
	if myPlayer.get_meta("sharpKeeper") if myPlayer.has_meta("sharpKeeper") else false:
		speed = smoothstep(0, 1.5, dl)
		quick = SHARP_FOOTWORK
	if dl > 0.1:
		vel = (diff / dl) * myPlayer.pAgility * speed * quick
	
	view = Global.ballpos
	return dl
	
	
func setTarget(tgt):
	target = tgt

func moveKeeperIntersect():
	if ball._isShooting():
		var hitp = intersectShot(Global.ballvel.normalized())
		hitp.y = 0.1
		hitp += ball.curl.z * Vector3(0.0, 0.0, 1.0) * - 1.75 * flip
		
		target = hitp
		view = Global.ballpos
	else:
		moveKeeper()
# Top keepers (rushClass, set in Team.setPlayerParams) come out up to 40% further and close the
# shooter down to 65% of the way instead of halfway, leaving a smaller angle.
const RUSH_EXTRA = 0.4
const BLOCK_KEEPER_OUT = 10.0
const RUSH_CLOSE = 0.65
const NEAR_POST_SHADE = 0.12
const NEAR_POST_MAX = 5.0
const LONG_DIVE_DIST = 45.0
const LONG_DIVE_MIN = 30.0
const HEADER_DIVE = 0.85
const SHARP_FOOTWORK = 1.35
func moveKeeper():
	
	if (AIKeeper == false) and Input.is_action_pressed(myPlayer.cthru) and not myTeam.posession:
		myPlayer.pAggression = min(abs(Global.ballpos.x + 5), myPlayer.pAggression + 0.5)
		myPlayer.pAggression = min(abs(dGoal.x - Global.ballpos.x), min(48, myPlayer.pAggression))
	elif DZ:
		var rush = myPlayer.get_meta("rushClass") if myPlayer.has_meta("rushClass") else 0.0
		myPlayer.pAggression += myPlayer.pAgg * 0.6 * (1.0 + rush)
		var toball = dGoal - (Global.ballpos + Global.ballvel * 0.02)
		myPlayer.pAggression = min(toball.length(), min(lerp(36.0, 20.0, abs(toball.normalized().z)) * (1.0 + RUSH_EXTRA * rush), myPlayer.pAggression))
		if sign(Global.ballvel.x) == sign(myTeam.playDir):
			myPlayer.pAggression -= 0.25
	elif (myPlayer.pAggression > myPlayer.pDAggression):
			myPlayer.pAggression -= 0.5
	elif myPlayer.pAggression < myPlayer.pDAggression:
			myPlayer.pAggression += 0.5
			
	
	
	
	
	var look = myPlayer.pTSmart
	if Global.ballpos.y > 3:
		look = 0.3
	
	var atme = abs((Global.ballpos - pos).normalized().dot(Global.ballvel.normalized()))
	
	
	look = lerp(look, 0.0, atme)
	
	var bpos = Global.ballpos + Global.ballvel * look
	
	if (bpos - dGoal).length_squared() < (myPlayer.pAggression * myPlayer.pAggression):
		# Close in on the ball: halfway for an ordinary keeper, closer for a top one.
		var rushIn = myPlayer.get_meta("rushClass") if myPlayer.has_meta("rushClass") else 0.0
		myPlayer.pAggression = max((bpos - dGoal).length() * lerp(0.5, RUSH_CLOSE, rushIn), 1.0)
	myPlayer.pAggression = max(1.0, myPlayer.pAggression)
	
	# Behind a low block he stays home and lets the wall do its job, unless a man is clean through.
	if AIKeeper and myTeam._parkedBus() and not _isOneOnOne(Global.ballpos):
		myPlayer.pAggression = min(myPlayer.pAggression, BLOCK_KEEPER_OUT)
	target = dGoal + (bpos - dGoal).normalized() * myPlayer.pAggression
	if (Global.elevenMode or myTeam.tdata.sweeperKeeper > 0.0) and _shouldSweep():
		target = Global.ballpos + Global.ballvel * 0.3
	
	# Shade towards the near post when the ball is wide, more for top keepers, so a shot
	# squeezed in at the near post has less room.
	var side = Global.ballpos.z - dGoal.z
	target.z += sign(side) * min(abs(side) * NEAR_POST_SHADE, NEAR_POST_MAX) * (0.4 + 0.6 * min(_rushClass(), 1.0))
	target.y = 0
	target.x = sign(target.x) * min(135.0 * Global.ps, abs(target.x))
	
	view = Global.ballpos




func idleState():
	var close = seek()
	view = target
		
	if (close < 5):
		view = Global.ballpos
		
		var sc = close / 5.0
		vel *= sc
		myPlayer.velocity *= sc
	view.y = 0.25
func longShotState():
	
	
	
	# Keep reading the shot as it flies (it may be curling), allowing for the swing like the
	# close-range dive does.
	if ball._isShooting():
		var lt = _predictShot(pos.x)
		lt.y = 0
		lt.x = clamp(lt.x, - 135.0 * Global.ps, 135.0 * Global.ps)
		longTarget = lt
	# Every keeper goes into a full dive at a long shot once it's close enough (reading the curl
	# like any dive), not just a run: from 30 units for an ordinary keeper to 45 for the best.
	if ball._isShooting() and (Global.ballpos - pos).length() < lerp(LONG_DIVE_MIN, LONG_DIVE_DIST, min(_rushClass(), 1.0)) and not _diving():
		dcount = 1
		changeState(pstate.INCOMING)
		return
	target = longTarget
	var _close = seek()
	# Get across to a long shot quickly: 20% faster for every keeper, up to 80% for the best.
	vel *= 1.2 + 0.6 * _rushClass()
	
	view = Global.ballpos
	debugtarget.translation = longTarget
	
func penaltyState():
	var _close = seek()
	view = Global.ballpos
	view.y = 0.25


# --- Keeper with his feet ------------------------------------------------------------------
# Passes back to him: he reads them early and steps up to meet them, but no further than the
# edge of the six-yard box. Loose balls in the box he can reach first: he sweeps them, never
# leaving the penalty box. With the ball at his feet or in his hands he plays it short to a
# free team-mate, and only boots it long when everyone is marked or the lane is blocked.
const MEET_PASS_TIME = 3000     # ms he keeps tracking a pass to him
const MEET_PASS_LEAD = 0.35     # aims this far ahead along the ball's path
const MEET_PASS_PACE = 1.4      # moves this much quicker when meeting a pass or sweeping
const BACKPASS_PACE = 1.9       # ...and this much quicker for a pass back to him (auto-assist, like the players)
const NET_GUARD_HALF = 16.0     # a ball heading across the line within this much of the centre is covered
const NET_GUARD_DEPTH = 3.0     # ...he stands this far out on its path, never behind the line
const GOALBOX_DEPTH = 20.0      # meeting a pass: no further out than this from the line
const BOX_DEPTH_LIMIT = 46.0    # sweeping: always just inside the 49-deep penalty box
const BOX_HALF_LIMIT = 42.0     # ...and its 45-wide half
const SWEEP_EDGE = 1.0          # sweeps when he is no further from the ball than any attacker
const SWEEP_MAX_PACE = 120.0
const SHORT_OPTION_MAX = 75.0   # a team-mate this close...
const SHORT_OPTION_FREE = 12.0  # ...with no opponent this near him...
const SHORT_LANE_WIDTH = 4.0    # ...and nobody this close to the line of the pass
var meetUntil = 0
const RUSH_OUT_ATTACKER = 55.0   # an attacker this close to a pass back and he rushes out to the edge of the box
const NET_GUARD_RANGE = 22.0     # a ball this close to the line is blocked on it instead of met
const RUSH_COLLECT_DIST = 5.0    # close enough to the ball and he claims it every time

func _receivePass(_ppos, _dir, _ptype):
	meetUntil = OS.get_ticks_msec() + MEET_PASS_TIME

func _inOwnBox(p):
	return sign(p.x) == sign(dGoal.x) and abs(p.x) > 91 * Global.ps and abs(p.z) < 45 * Global.ps

func _clampToBox(p, depthLimit):
	var line = 140.0 * Global.ps
	var side = sign(dGoal.x)
	var depth = clamp(line - p.x * side, 1.0 * Global.ps, depthLimit * Global.ps)
	p.x = (line - depth) * side
	p.z = clamp(p.z, - BOX_HALF_LIMIT * Global.ps, BOX_HALF_LIMIT * Global.ps)
	p.y = 0
	return p

func _runAt(spot, depthLimit):
	target = _clampToBox(spot, depthLimit)
	var _close = seek()
	vel *= MEET_PASS_PACE
	view = Global.ballpos

# A free ball rolling at his own net (a mishit or a stray pass back) is his to stop whoever sent it.
func _ballAtOwnNet():
	if not ball._isFree() or myTeam.opponent.posession:
		return false
	# A shot is met by the save logic (incomingState), not run at and kicked.
	if ball._isShooting():
		return false
	var bp = Global.ballpos
	var bv = Global.ballvel
	var side = sign(dGoal.x)
	var vx = bv.x * side
	var toLine = 140.0 * Global.ps - bp.x * side
	# A loose ball in his third with an attacker running onto it: he goes for it first.
	if bp.x * side > 60.0 * Global.ps and bv.length() < 25.0 * Global.ps and _attackerChasing(bp) and (bp - pos).length() < 70.0 * Global.ps:
		return true
	if vx < 1.0 or toLine <= 0.0 or bp.x * side < 70.0 * Global.ps:
		return false
	return abs(bp.z + bv.z * (toLine / vx)) < (NET_GUARD_HALF + 6.0) * Global.ps

# An attacker running onto the ball he is meeting: he has to go and get it first, whatever the risk.
func _attackerChasing(bp):
	for i in range(1, Global.squad):
		if (myTeam.opponent.players[i].translation - bp).length() < RUSH_OUT_ATTACKER * Global.ps:
			return true
	return false

func _meetingPass():
	var guard = _ballAtOwnNet()
	if guard and OS.get_ticks_msec() >= meetUntil:
		meetUntil = OS.get_ticks_msec() + 1200
	if OS.get_ticks_msec() >= meetUntil:
		return false
	if not ball._isFree() or (myTeam.passto != myPlayer and not guard) or _diving():
		meetUntil = 0
		return false
	var bp = Global.ballpos
	var bv = Global.ballvel
	# Auto-assist: head straight for the ball at full pace, steering by where it will be.
	var spot = bp + bv * MEET_PASS_LEAD
	# A ball rolling towards his own net (a hard pass back, a miscontrol): get in its path just in
	# front of the line, so it can't carry on into the goal.
	var line = 140.0 * Global.ps
	var side = sign(dGoal.x)
	var toLine = line - bp.x * side
	var vx = bv.x * side
	# Only a ball already close to the line is blocked on it; further out he goes and gets it.
	if vx > 1.0 and toLine > 0.0 and toLine < NET_GUARD_RANGE * Global.ps:
		var cross = bp.z + bv.z * (toLine / vx)
		if abs(cross) < NET_GUARD_HALF * Global.ps:
			var gx = line - NET_GUARD_DEPTH * Global.ps
			var t = max((gx * side - bp.x * side) / vx, 0.0)
			spot = Vector3(gx * side, 0.0, bp.z + bv.z * t)
	# A pass that dies short still gets claimed, up to the edge of the box, when nobody is nearer.
	var depth = GOALBOX_DEPTH
	if _attackerChasing(bp) and bp.x * side > 70.0 * Global.ps:
		depth = BOX_DEPTH_LIMIT * 1.4
		spot = bp + bv * MEET_PASS_LEAD * 0.6
	elif _inOwnBox(bp):
		var mine = (bp - pos).length()
		var free = true
		for i in range(0, Global.squad):
			if (myTeam.opponent.players[i].translation - bp).length() < mine * SWEEP_EDGE:
				free = false
				break
		if free:
			depth = BOX_DEPTH_LIMIT
	target = _clampToBox(spot, depth)
	var _close = seek()
	vel *= BACKPASS_PACE * (1.3 if _attackerChasing(bp) else 1.0)
	view = Global.ballpos
	# Once he gets there he boots it clear first time: no trap, no standing on it.
	# Inside his box an opponent's ball is gathered in his hands (doSave) rather than kicked.
	if _fromOpponent() and _inOwnBox(Global.ballpos):
		return true
	if Global.gameOn and (Global.ballpos - pos).length() < RUSH_COLLECT_DIST * Global.ps * (1.6 if _attackerChasing(bp) else 1.0) and Global.ballpos.y < 4.0 and myPlayer.canControl:
		_bootFirstTouch()
	return true

# A team-mate only keeps a loose ball from him if he is clearly nearer to it.
const SWEEP_YIELD = 0.6

func _sweeping(db):
	if not ball._isFree() or myTeam.posession or Global.ballvel.length() > SWEEP_MAX_PACE:
		return false
	# A slow ball right by him is claimed by the dive-and-collect below; a ball rolling past him
	# faster than that used to fall through both and he stayed on his line.
	if db < BOX_CLAIM_DIST and Global.ballvel.length() < BOX_CLAIM_PACE:
		return false
	var spot = Global.ballpos + Global.ballvel * MEET_PASS_LEAD
	if not _inOwnBox(spot) or not _inOwnBox(Global.ballpos):
		return false
	var nearest = 1e9
	for i in range(0, Global.squad):
		nearest = min(nearest, (myTeam.opponent.players[i].translation - Global.ballpos).length())
	for i in range(1, Global.squad):
		if (myTeam.players[i].translation - Global.ballpos).length() < db * SWEEP_YIELD:
			return false     # a team-mate is clearly nearer: leave it to him
	if db > nearest * SWEEP_EDGE:
		return false
	_runAt(spot, BOX_DEPTH_LIMIT)
	return true

func _laneClear(from, to):
	var d = to - from
	d.y = 0
	var l = d.length()
	if l < 0.1:
		return true
	d /= l
	for j in range(0, Global.squad):
		var o = myTeam.opponent.players[j].translation - from
		o.y = 0
		var along = o.dot(d)
		if along > 0.0 and along < l and (o - d * along).length() < SHORT_LANE_WIDTH * Global.ps:
			return false
	return true

func _openShortOption():
	var best = null
	var bestd = 1e12
	for i in range(1, Global.squad):
		var p = myTeam.players[i]
		if p.carded > 1:
			continue
		var dl = (p.translation - Global.ballpos).length()
		if dl > SHORT_OPTION_MAX * Global.ps or dl < 5.0:
			continue
		var free = true
		for j in range(0, Global.squad):
			if (myTeam.opponent.players[j].translation - p.translation).length() < SHORT_OPTION_FREE * Global.ps:
				free = false
				break
		if free and _laneClear(Global.ballpos, p.translation) and dl < bestd:
			best = p
			bestd = dl
	return best

func _shortPass(mate):
	if _launchToStar():
		return
	var d = (mate.translation + mate.velocity * 0.3) - Global.ballpos
	d.y = 0
	myTeam._passTo(mate)
	myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	var dir = d
	d.y += 2
	myPlayer.ball._passBall(d, self)
	if mate.AI.has_method("_receivePass"):
		mate.AI._receivePass(Global.ballpos, dir, 0)
	myTeam.posession = false
	myTeam.momentum = true
	myTeam.opponent.momentum = false
	if Global.pswitch == 1:
		myTeam._switchPControl(mate)

func activeState():
	if _meetingPass():
		return
	
	if ( not Global.gameOn) or ( not myPlayer.canControl):
		view = Global.ballpos
		vel = Vector3.ZERO
		myPlayer.velocity *= 0.1
		
		return
	var db = (Global.ballpos + (Global.ballvel * 0.1) - pos).length()






	if not _diving() and _sweeping(db):
		return
	if not _diving():
		
		# Loose balls in the box: claim them from further away and at a higher pace than before.
		# With an attacker on the ball he stays patient (the old range), so he isn't sold diving
		# at a dribbler's feet and left on the floor for the shot.
		var loose = ball._isFree()
		var claimPace = BOX_CLAIM_PACE if loose else 30.0
		var claimDist = BOX_CLAIM_DIST if loose else (ONE_V_ONE_CLAIM * Global.ps if _isOneOnOne(Global.ballpos) else 12.0)
		if Global.ballvel.length() < claimPace and (db < claimDist) and (db > (3 if loose else 4)) and ( not myTeam.posession) and myTeam._ballInBox():
			
			state = pstate.DIVE
			tostate = pstate.ACTIVE
			shooter = Global.ballpos
		
			var look = 0.24
			myPlayer.canSave = true
			myPlayer.canControl = true
			if ball._isFree():
		
				look = 0.12
				target = Global.ballpos + Global.ballvel * look
			
				if sign(Global.ballvel.z) == sign(myTeam.playDir):
			
					myPlayer.myAState.travel("collectR")
				else:
			
					myPlayer.myAState.travel("collectL")
			else:
				look = 0.12
				target = Global.ballpos + Global.ballvel * look
			
				if sign(ball.player.transform.basis.z.z) == sign( - myTeam.playDir):
			
					myPlayer.myAState.travel("collectR")
				else:
			
					myPlayer.myAState.travel("collectL")
				
		
			divevel = (target - pos).normalized() * myPlayer.pDiveSpeed * 0.9
			diveTrack = false
			_setDiveStop(target)
			shotview = pos + divevel
			view = shotview
			
	
		elif Global.ballpos.y > 4 and db < 14.0 and ball._isCrossing():
		
			
			divevel = ((Global.ballpos + Global.ballvel * 0.25) - pos).normalized() * myPlayer.pDiveSpeed * 0.95
			divevel.y *= 2.0
			divevel.x *= 3.0
			diveTrack = false
			_setDiveStop(Global.ballpos + Global.ballvel * 0.25)
			diving = true
			myPlayer.canControl = true
			myPlayer.myAState.travel("diveUp")
			state = pstate.DIVE
			tostate = pstate.ACTIVE
			view = Global.ballpos
			view.y = 1.0
			shotview = view
		else:
			moveKeeperIntersect()
			var _close = seek()
			view = Global.ballpos
			view.y = 0.25

func supportState():
	if _meetingPass():
		return
	if not _diving() and _sweeping((Global.ballpos + (Global.ballvel * 0.1) - pos).length()):
		return
	
	moveKeeper()
	seek()
	view = Global.ballpos

func defendState():
	if _meetingPass():
		return
	if not _diving() and _sweeping((Global.ballpos + (Global.ballvel * 0.1) - pos).length()):
		return
	
	moveKeeper()
	seek()
	view = Global.ballpos
	
func pressState():
	
	target = Global.ballpos
	target.y = 0
	var _close = seek()
	if _close > 20:
		
		myTeam.setDefend()
func _launchToStar():
	if not myTeam._starOpen(0):
		return false
	myPlayer.canControl = false
	myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	return myTeam._keeperLob(myPlayer)

# An AI side's keeper always picks a man out: along the ground to a free one, or a lob that comes
# down on the one with the most room. False if there's nobody (or a person plays for this side).
func _pickOut():
	if not myTeam.AIteam:
		return false
	var from = Global.ballpos
	from.y = 0.0
	var mate = myTeam._keeperTarget(from, _goesLong())
	if mate == null:
		return false
	if not myTeam.keeperLob:
		_shortPass(mate)
		return true
	myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	var d = mate.translation + mate.velocity * 0.4 - from
	d.y = 0.0
	ball._loftBall(ball._lobVelocity(d, clamp(0.9 + d.length() / 95.0, 1.2, 2.9)), myPlayer)
	ball.passGuard = true
	ball.loftFlight = true
	ball.lobbed = true
	myTeam._passTo(mate)
	mate.AI._receivePass(from, d, 1)
	myTeam.posession = false
	myTeam.momentum = true
	myTeam.opponent.momentum = false
	return true

func tryPass( var isThrow):
	if not isThrow and _launchToStar():
		return
	if _pickOut():
		return
	
	
	
	var passTo = myTeam._findPass(pos, myPlayer.transform.basis.z, 0)
	if (passTo):
		myPlayer.canControl = false
		myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
		
		var mul = 1.0
		
		if not isThrow:
			myTeam.passDir.y += 2
		else:
			myTeam.passDir.y -= 2
			mul = 0.25
		myPlayer.ball._passBall(myTeam.passDir * mul, self)
		myTeam.posession = false
		myTeam.momentum = true
		myTeam.opponent.momentum = false
		if Global.pswitch == 1:
			myTeam._switchPControl(myTeam.passto)
		
		
func _goesLong():
	return myPlayer.has_meta("longKeeper") and myPlayer.get_meta("longKeeper")

func tryLongPass(lookD = null):
	if _launchToStar():
		return
	if _pickOut():
		return
	if lookD == null:
		lookD = myPlayer.transform.basis.z
	if not myTeam._findLongPass(pos, lookD, myPlayer.myID):
		# Nobody that way: straight up the pitch. (passDir was left over from the last pass,
		# which after a pass back pointed at his own net.)
		myTeam.passDir = Vector3( - sign(dGoal.x) * BOOT_LENGTH * Global.ps, 0.0, - pos.z * 0.5)
	
	myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	myTeam.passDir.y += rand_range(80, 100)
	myPlayer.ball._passBall(myTeam.passDir * rand_range(0.5, 0.7), self)
	
	myTeam.posession = false
	myTeam.momentum = true
	myTeam.opponent.momentum = false
	
	myTeam.opponent.setDefend()
	
	myTeam._switchPControl(myTeam.passto)
func posessionState():
	
	target = myTeam._getSupportPos(0)
	target.y = 0
	if _diving():
		return
	# The ball has come to his feet (a pass back): boot it straight away.
	if _ballAtFeet():
		_bootFirstTouch()
	
		
	
			
# With it in his hands and nobody free, an AI side's keeper gives them a moment to find room.
const HOLD_FRAMES = 150
var holdFrom = 0
var holdSeen = 0

func _waitForOption():
	if not myTeam.AIteam or _goesLong():
		return false
	var now = Engine.get_physics_frames()
	if now - holdSeen > 30:
		holdFrom = now
	holdSeen = now
	return now - holdFrom < HOLD_FRAMES

func caughtState():
	
	
	
	if not _diving() and ball._isCaught():
		var close = seek()
		if (close < 8):
			if _openShortOption() != null and not _goesLong():
				
				_throwOut()
			elif _waitForOption():
				view = divevel
			else:
				_clearBall()
				view = divevel
		else:
			view = target
			divevel *= 0.5
	else:
		divevel *= 0.93
		view = divevel
		
func diveState():
	
	vel = divevel
	
	view = shotview
	
	
	
	
		
func celebrateState():
	if myTeam.Game.goalscorer:
		target = myTeam.Game.goalscorer.translation - Vector3(4, 0, 4)
		
	
	
	var _close = seek()
	view = target
	
	if _close < 8:
		view = myTeam.Game.goalscorer.translation



func shootoutState():
	var close = seek()
	view = target
		
	if (close < 5):
		view = Global.ballpos
		
		var sc = close / 5.0
		vel *= sc
		myPlayer.velocity *= sc
	view.y = 0.25
func inCrossState():
	
	var v = (Global.ballpos) - (myPlayer.translation)
	var R = (Global.ballvel).normalized()
	var t0 = R.dot(v)
	var intP = Global.ballpos - t0 * R
	if intP.y < 8:
		intP.y = 1
		target = intP
	else:
		target = dGoal * 0.95
	
	seek()
	view = target
func kickerState():
	var close = seek()
	
	if (close < 2.0) and myPlayer.canControl:
		myPlayer.canControl = false
		# Swing first; the ball goes when his foot meets it.
		doKick = false
		state = pstate.CLEARING
		tostate = pstate.ACTIVE
		divevel = Vector3( - sign(dGoal.x) * 0.8, 0.0, 0.0)
		view = divevel
		_kickSpeed(KICK_PACE)
		myPlayer.myAState.start("kick")
		yield(get_tree().create_timer(KICK_CONTACT / KICK_PACE), "timeout")
		if state != pstate.CLEARING:
			myPlayer.canControl = true
			return
		
		var r = rand_range(0, 1)
		if r > myTeam.tictacs and not _goesLong():
			tryPass(false)
		else:
			tryLongPass()
		
		yield(get_tree().create_timer(0.4), "timeout")
		myPlayer.canControl = true
		if state == pstate.CLEARING:
			forceChangeState(pstate.ACTIVE)
		
		
	
# Where a shot will actually cross the plane x = planeX, simulating the ball's own flight: the
# curl push SmartBall applies every frame (curl.z sideways, fading 2% a frame; curl.y up/down),
# gravity (20 x gravity_scale 2), air damping 0.2 and a soft bounce. Curl that bends a shot back
# inside the post is read correctly, not just offset.
func _predictShot(planeX):
	var p = ball.translation
	var v = ball.linear_velocity
	# Right as a shot is struck the kick hasn't reached the ball's velocity yet (it lands next
	# physics step), so read the shot from the kick itself; otherwise the keeper "predicted" the
	# ball where it stood and dived towards the shooter.
	if shotDir != null and typeof(shotDir) == TYPE_VECTOR3 and v.length() < shotDir.length() * 0.5:
		v = shotDir
	var cz = ball.curl.z
	var cy = ball.curl.y
	var dt = 1.0 / 60.0
	if abs(v.x) < 1.0:
		return intersectShot(Global.ballvel)
	# Already past this plane (a close-range shot that beat his reaction): the ball is where it
	# is, not somewhere down its path. Running the flight on never crosses the plane and used to
	# hand back a far-off point, so he dived away from a ball struck near him.
	if (planeX - p.x) * v.x <= 0.0:
		return Vector3(planeX, p.y, p.z)
	for _i in range(240):
		var left = v.normalized().cross(Vector3.UP)
		if v.x < 0.0:
			left = - left
		v += (cz * left + cy * Vector3.UP) * dt * 50.0
		cz *= 0.98
		v.y -= 40.0 * dt
		v *= 1.0 - 0.2 * dt
		var np = p + v * dt
		if np.y < 0.1:
			np.y = 0.1
			v.y = abs(v.y) * 0.5
		if sign(np.x - planeX) != sign(p.x - planeX):
			var k = (planeX - p.x) / (np.x - p.x)
			return p + (np - p) * k
		p = np
	return p

func intersectShot(shdir):
	var nvel = shdir.normalized()
	
	if abs((Global.ballpos + shdir * 0.02).x) > abs(pos.x):
		
		return Global.ballpos + shdir * 0.1
		
	
	
	
	
	var a = myPlayer.translation - Global.ballpos
	var al = a.length()
	var ca = (a / al).dot(nvel)
	
	var t = 1.0
	if ca > 0.001:
		t = al / ca
	
	
	return Global.ballpos + abs(t) * nvel
	
func incomingState():
	
	
	var velval = myPlayer.pDiveAgile * 0.6 * (myPlayer.get_meta("diveFast") if myPlayer.has_meta("diveFast") else 1.0)
	# Headers (shot types 3 and 4) are close and sudden: every keeper is a step slower to them,
	# so a good corner header is a real chance even against Neuer.
	if shottype == 3 or shottype == 4:
		velval *= HEADER_DIVE
	velval *= diveCap
	
	isUp = false
	dview = Global.ballpos
	myPlayer.canSave = true
	
	
	
	var R = Global.ballvel
	if pen:
		R = shotDir
		
	
	
	
	
	var shotvel = R.length()
	if shotvel < 90 * Global.SHOT_SPEED and (dcount > 0):
		changeState(pstate.ACTIVE)
		return
	
	var intP = intersectShot(R)
	var left = myPlayer.transform.basis.x
	
	if pen:
		if dcount > 0:
			intP += ball.curl.z * left * - 1.75 * flip
			intP += ball.curl.y * Vector3.UP
		else:
			intP += ball.curl.z * left * - 1.85 * flip
	else:
		# Read the real flight, curl and dip included.
		intP = _predictShot(pos.x)
	intP.y = max(intP.y, 0.1)
	
	divedir = 0
	
	if (pen):
		if rand_range(0.0, 18.0) > myPlayer.pAgility:
			intP.z *= rand_range( - 1, 1)
	
	if pen:
		intP.y *= 0.5 + 0.5 * smoothstep(90 * Global.FK_SHOT_SPEED, 180 * Global.FK_SHOT_SPEED, shotDir.length())
	
	intP.x = clamp(intP.x, - 135.0 * Global.ps, 135.0 * Global.ps)
	var zLim = 20.0 if pen else max(20.0, _shotReachZ())
	intP.z = clamp(intP.z, dGoal.z - zLim, dGoal.z + zLim)
	
	
	
	
		
	
	var dif = intP - myPlayer.translation
	var test = (myPlayer.translation - Global.ballpos).normalized().cross(Vector3.UP)
	
	var dp = test.dot(dif.normalized())
	
	
	dif.y = 0
	var noYdif = intP * Vector3(1.0, 0.0, 1.0) - myPlayer.translation
	var dz = noYdif.length()
	if intP.y > 3.0:
		isUp = true
	
	
	
	
	
	
	# A low ball a couple of steps away gets a proper low dive: the short "close" lean barely
	# moves his body and keeps it at waist height, so low shots into the corner slipped by.
	if dz > 5.0 or (not pen and dz > LOW_FULL_DIVE and intP.y < LOW_DIVE_HEIGHT):
		divedir = sign(dp)
		
		if (divedir > 0):
			if (intP.y > 5):
				myPlayer.myAState.travel("diveHF")
				
			elif (intP.y > 3):
				myPlayer.myAState.travel("diveMF")
				
			else:
				
				myPlayer.myAState.travel("diveLF")
		else:
			if (intP.y > 5):
				myPlayer.myAState.travel("diveHFR")
			
			elif (intP.y > 3):
				myPlayer.myAState.travel("diveMFR")
			
			else:
				
				myPlayer.myAState.travel("diveLFR")
		diving = true
		state = pstate.DIVE
		
		tostate = pstate.ACTIVE
		
		# His dive to the left (diveLF*) stretches out later than the one to the right, so his
		# body has to slide nearly all the way to the ball's line on that side.
		var reachF = LEFT_DIVE_REACH if divedir > 0 else DIVE_HAND_REACH
		# Low balls: his body stretches along the ground more slowly, so he slides most of the way.
		if intP.y < LOW_DIVE_HEIGHT:
			reachF = min(reachF, LOW_DIVE_REACH)
		var aimF = intP if pen else _handAim(intP, reachF)
		diveTrack = not pen
		diveReach = reachF
		vel = (aimF - pos) * Vector3(velval, velval * 3.0, velval)
		vel.y = (intP - pos).y * velval * 3.0
		
		
		
		
		
		vel *= rand_range(0.95, 1.0)
		
		
		
			
		if not pen:
			_quickDive(aimF)
		# Stop the slide once his head and hands are on the ball's line (Keeper.gd), not his feet.
		diveStopOn = false
		if not pen:
			_setDiveStop(aimF)
		divevel = vel
	else:
		var aimC = intP if pen else _handAim(intP, CLOSE_HAND_REACH)
		diveTrack = not pen
		diveReach = CLOSE_HAND_REACH
		vel = (aimC - pos) * Vector3(1.5, 4.5, 4.5)
		vel.y = (intP - pos).y * 4.5
		divedir = 0
		if (fk):
			vel *= rand_range(0.9, 1.0)
			fk = false
		if not pen:
			_quickDive(aimC)
		# Stop the slide once his head and hands are on the ball's line (Keeper.gd), not his feet.
		diveStopOn = false
		if not pen:
			_setDiveStop(aimC)
		divevel = vel
		# A shot straight at him: stand his ground and take it (jumping only for one over his
		# head) rather than lean off to one side and let it in where he was standing.
		if not pen and dz < BLOCK_GAP and intP.y <= 5.0:
			vel = Vector3.ZERO
			divevel = vel
			diveStopOn = false
			divedir = 0.0
			diving = true
			isUp = intP.y > 3.0
			if isUp:
				myPlayer.myAState.travel("diveUp")
			elif sign(Global.ballvel.z) == sign(myTeam.playDir):
				myPlayer.myAState.travel("collectR")
			else:
				myPlayer.myAState.travel("collectL")
			state = pstate.DIVE
			tostate = pstate.ACTIVE
			view = dview
			shotview = view
			return
		if (intP.y > 5.0):
			divedir = 0.0
			diving = true
			isUp = true
			myPlayer.myAState.travel("diveUp")
			state = pstate.DIVE
			
			divevel.x *= 0.5
			tostate = pstate.ACTIVE
			
			
		else:
			divedir = sign(dp)
			
			
			
			
			
			
				
			
			
			if divedir > 0:
				
				myPlayer.myAState.travel("closeleft")
			else:
				myPlayer.myAState.travel("closeright")
			state = pstate.DIVE
			
			tostate = pstate.ACTIVE
			
			
			
			
				
	view = dview
	shotview = view
	
	
# A dive's push was set in proportion to the gap, so a short dive to the near post was slow
# exactly when the ball arrives soonest, and long shots squeezed in there. Each dive is now at
# least quick enough to reach the ball's line as it gets there (Keeper.gd still caps it at the
# keeper's dive speed, so lesser keepers can be beaten, and stops it just past the line).
const DIVE_DECAY = 0.02
# In a full dive his body stretches out ahead of his feet: spine about 3.5, neck 6.7, hands 8.5.
# Saves happen when the ball meets the save box on his spine, so the feet are aimed this far short
# of the ball's line and the middle of his body (with his arms beyond it) arrives on it.
const DIVE_HAND_REACH = 3.5
const CLOSE_HAND_REACH = 1.5
# The left and low dives used to aim his feet nearly at the ball, so the full stretch carried his
# body and arms well past it (overcommitting on fairly central shots). Every full dive now puts
# the middle of his body on the ball's line, his hands just beyond it.
const LEFT_DIVE_REACH = 3.2
const LOW_DIVE_REACH = 3.0
# A low ball closer than this is taken with a short lean or step, not a full stretch along the grass.
const LOW_FULL_DIVE = 4.5
# Shots coming within this of his body are stood up to and taken, never dived away from.
const BLOCK_GAP = 2.0
const LOW_DIVE_HEIGHT = 2.5
const BOX_CLAIM_PACE = 50.0
const BOX_CLAIM_DIST = 18.0
# How far across his own line (from the middle of the goal) a shot's crossing point may be
# taken. Off his line at an angle, a shot inside the near post crosses his line wider than the
# post, so capping it at the goal's width made him pull back inside, away from the ball.
const ON_TARGET_MARGIN = 2.0
const ON_TARGET_REACH = 45.0
func _shotReachZ():
	var half = abs(myTeam.goalL.z - myTeam.goalR.z) * 0.5
	var atGoal = _predictShot(dGoal.x)
	if abs(atGoal.z - dGoal.z) < half + ON_TARGET_MARGIN:
		return ON_TARGET_REACH
	return half + 1.5

func _handAim(intP, reach):
	var d = intP - pos
	d.y = 0.0
	var l = d.length()
	if l < 0.01:
		return Vector3(pos.x, intP.y, pos.z)
	var go = max(l - reach, 0.0)
	var aim = pos + d / l * go
	aim.y = intP.y
	return aim

# Every dive (shots, smothering a loose ball, claiming a cross) stops once the keeper is
# just past the point he dived for (Keeper.gd), so nobody flies by the ball.
func _setDiveStop(pt):
	var d = pt - pos
	d.y = 0.0
	diveStopOn = d.length() > 0.3
	diveStopPoint = pt
	diveStopZ = pt.z
	diveStopDir = d.normalized() if diveStopOn else Vector3.ZERO

func _quickDive(intP):
	var fast = myPlayer.get_meta("diveFast") if myPlayer.has_meta("diveFast") else 1.0
	var k = DIVE_DECAY * fast
	var t = abs(pos.x - Global.ballpos.x) / max(abs(Global.ballvel.x), 20.0)
	var n = max(t * 60.0, 1.0)
	var covered = (1.0 - pow(1.0 - k, n)) / k / 60.0
	var need = (intP.z - pos.z) / covered
	# Never ask for more than the keeper's dive speed: Keeper.gd caps the speed each frame but
	# not the push itself, so an oversized push kept him sliding flat out past the ball.
	need = clamp(need, - myPlayer.pDiveSpeed * diveCap, myPlayer.pDiveSpeed * diveCap)
	if abs(need) > abs(vel.z):
		vel.z = need

func _penaltyDive( var ddir):
	diveStopOn = false
	diveTrack = false
	
	var velval = myPlayer.pDiveAgile * 0.6
	
	var intP = Vector3(myTeam.dGoal.x * 0.98, ddir.y * 13, ddir.x * myTeam.goalL.z)
	debugtarget.translation = intP
	
	divedir = 0
	var dif = intP - pos
	var test = (pos - Global.ballpos).normalized().cross(Vector3.UP)
	
	var dp = test.dot(dif.normalized())
	
	dif.y = 0
	var noYdif = intP * Vector3(1.0, 0.0, 1.0) - pos
	var dz = noYdif.length()

	
	if (abs(dp) > 0.4) and dz > 4.0:
		if (dp > 0):
			divedir = 1
		else:
			divedir = - 1
	
		if (divedir > 0):
			if (intP.y > 5):
				myPlayer.myAState.travel("diveHF")
				
			elif (intP.y > 3):
				myPlayer.myAState.travel("diveMF")
				
			else:
				
				myPlayer.myAState.travel("diveLF")
		else:
			if (intP.y > 5):
				myPlayer.myAState.travel("diveHFR")
				
			elif (intP.y > 3):
				myPlayer.myAState.travel("diveMFR")
			
			else:
			
				myPlayer.myAState.travel("diveLFR")
		diving = true
		state = pstate.DIVE
		
		tostate = pstate.ACTIVE
		vel = (intP - pos) * Vector3(velval, velval * 1.75, velval)
		vel *= rand_range(0.95, 1.0)
		divevel = vel
	else:
		vel = (intP - pos) * Vector3(1.5, 4.5, 4.5)
		divedir = 0
		if (fk):
			vel *= rand_range(0.9, 1.0)
			fk = false
		divevel = vel
		if (intP.y > 5):
			divedir = 0
			diving = true
			isUp = true
			myPlayer.myAState.travel("diveUp")
			state = pstate.DIVE
			
			divevel.x *= 0.1
			tostate = pstate.ACTIVE
		else:
			divedir = sign(dp)
			if abs(dp) > 0.4:
				if divedir > 0:
					myPlayer.myAState.travel("collectL")
				
				else:
					myPlayer.myAState.travel("collectR")
				
				diving = true
			else:
				myPlayer.myAState.travel("closeright")
			state = pstate.DIVE
			tostate = pstate.ACTIVE
	view = dview
	shotview = view
	
func clearingState():
	
	vel = divevel
	divevel *= 0.991
	view = divevel
	
func _diving():
	return state == pstate.DIVE or state == pstate.CLEARING
func replayState():
	vel = divevel
	divevel *= 0.05
	
	

func canChange():
	return ( not _diving()) and (state != pstate.CAUGHT) and (Global.gameOn or Global.penShoot)
func _attack():
	
	
	
	pass
	
	
	
	
	
func _defend():
	
	changeState(pstate.DEFEND)
func _checkLineup():
	if state == pstate.KICKER or state == pstate.SHOOTOUT or Global.isPenalties:
		return
	if state != pstate.IDLE:
		fChangeState(pstate.IDLE)
	lineupcount += 1
	if lineupcount > 5 and state != pstate.IDLE:
		lineupcount = 0
		forceChangeState(pstate.IDLE)
func _press():
	
	if not _diving():
		state = pstate.PRESS
		myPlayer.myAState.travel("sprint")
	else:
		tostate = pstate.PRESS
func _pause():
	
	changeState(pstate.IDLE)
	myPlayer.isAI = true
	myPlayer.replay = false
	
func _posession():
	
	print("keeper Posession???!??!?!?!")
	changeState(pstate.POSESSION)
func _losePosession():
	changeState(pstate.DEFEND)
func _caught():
	
	changeState(pstate.CAUGHT)
	target = Vector3(rand_range(90, 105) * Global.ps * - myTeam.playDir, 0, rand_range( - 30, 30))
	
func _celebrate(_goalscorer):
	forceChangeState(pstate.CELEBRATE)
	
func _conceded():
	forceChangeState(pstate.CONCEDE)
func _kickoff():
	if not _diving():
		state = pstate.IDLE
		tostate = pstate.IDLE
	else:
		tostate = pstate.IDLE
	myPlayer.replay = false
	
func _replay():
	state = pstate.REPLAY
	myPlayer.isAI = true
	myPlayer.replay = true
	

func _updateData(p, v):
	pos = p
	vel = v
	





	
func _update():
	
	_checkGoalThreat()
	# Safety net: a ball that has ended up at his feet by any route is booted clear at once,
	# whatever state he is in. (The ball rolling into his collect area right after he trapped it
	# put him back in ACTIVE, which never deals with a ball at his feet, so he stood on it.)
	if Global.gameOn and _ballAtFeet():
		_bootFirstTouch()
	stateFunc[state].call_func()
	
	myPlayer.acc += vel
	myPlayer.target = target
	myPlayer.view = view
	
# Reaction time: from the ball being struck to the keeper committing to a dive. About a quarter of a
# second for an ordinary keeper (humans need 0.2 to 0.3 s to read a shot); the best (Courtois, Neuer,
# Oblak) are about 0.16 s and a weak keeper about 0.36 s. Close shots are therefore beaten more
# often than long ones, as in real life, and better keepers beat more of them.
const REACT_SLOW = 0.36
const REACT_FAST = 0.16
func _reactTime():
	var kr = myPlayer.get_meta("keeperRating") if myPlayer.has_meta("keeperRating") else 8.5
	return lerp(REACT_SLOW, REACT_FAST, clamp((kr - 7.5) / 4.0, 0.0, 1.0)) + PLACED_FREEZE * placedShot

# He has seen the shot: only dive if it is still a live shot and he isn't already busy.
func _reactIncoming():
	yield(get_tree().create_timer(_reactTime()), "timeout")
	if not is_instance_valid(myPlayer) or _diving() or state == pstate.INCOMING:
		return
	if ball.state != ball.bstate.SHOOTING:
		return
	dcount = 0
	changeState(pstate.INCOMING)

func _shotIncoming( var A, var shotV, var _curl, var stype):
	
	myPlayer._loseControl()
	myPlayer.canSave = true
	myPlayer.canControl = true
	shotDir = shotV
	shooter = A
	pen = (state == pstate.PENALTY) or Global.penOn
	
	shottype = stype
	diveCap = 1.0
	placedShot = 0.0
	# A placed finish by a computer-played clinical finisher (AI._tryFinish) wrong-foots him.
	var sh = ball.shooter
	if not pen and sh != null and is_instance_valid(sh) and sh.get("placed") == true:
		placedShot = sh.pCloseRange
		diveCap = lerp(ONE_V_ONE_DIVE, PLACED_DIVE, placedShot)
	elif not pen and _isOneOnOne(A):
		diveCap = ONE_V_ONE_DIVE
	
	if state == pstate.SHOOTOUT:
		
		myPlayer._savePenalty()
	elif DZ and not _diving():
		call_deferred("_reactIncoming")
	else:
		call_deferred("longshotCalcTarget")

# One-on-ones: a shot from inside the penalty box with no defender between the shooter and goal.
# The keeper read and reached these almost every time, so in a clean one-on-one he dives at only
# part of his speed and his fingertip reach shrinks: a well-placed finish beats him, one struck
# near him is still saved.
const ONE_V_ONE_LANE = 6.0
const ONE_V_ONE_DIVE = 0.72
const PLACED_DIVE = 0.45
const PLACED_FREEZE = 0.14    # seconds later he reads it
const PLACED_BOX = 0.6        # share of his save box left for it
var placedShot = 0.0
# ...and with the striker on the ball he holds his ground longer before diving at the feet.
const ONE_V_ONE_CLAIM = 7.0
# ...and his fingertip reach (Keeper._eliteFingertips) shrinks to this share, so a finish
# placed away from him isn't pulled in.
const ONE_V_ONE_FINGER = 0.5
# ...and his save box (enlarged in Team.setPlayerParams) is cut back to about its normal size.
const ONE_V_ONE_BOX = 0.8
func _isOneOnOne(from):
	if from == null:
		return false
	var toGoal = dGoal - from
	toGoal.y = 0.0
	var d = toGoal.length()
	# Strictly inside our penalty box (same box as Team._ballInBox), on our end.
	var inBox = abs(from.x) > 91.0 * Global.ps and abs(from.z) < 45.0 * Global.ps and sign(from.x) == sign(dGoal.x)
	if not inBox or d < 0.01:
		return false
	var dir = toGoal / d
	for pl in myTeam.players:
		if pl == myPlayer or not is_instance_valid(pl) or not pl.is_inside_tree() or not pl.visible:
			continue
		var rel = pl.translation - from
		rel.y = 0.0
		var along = rel.dot(dir)
		if along > 0.0 and along < d and (rel - dir * along).length() < ONE_V_ONE_LANE * Global.ps:
			return false
	return true

func _rushClass():
	return myPlayer.get_meta("rushClass") if myPlayer.has_meta("rushClass") else 0.0

func longshotCalcTarget():
		# Top keepers read a long shot almost at once.
		yield(get_tree().create_timer(_reactTime()), "timeout")
		if ball.state != ball.bstate.SHOOTING or _diving():
			return
		longTarget = intersectShot(Global.ballvel)
		
		
		
		
		longTarget.y = 0
		changeState(pstate.LONGSHOT)
		
func _penShotIncoming( var A, var shotV, var _curl, var stype):
	diveCap = 1.0
	
	myPlayer._loseControl()
	myPlayer.canSave = true
	myPlayer.canControl = true
	shotDir = shotV
	shooter = A
	pen = not stype
	if state == pstate.SHOOTOUT:
		
		myPlayer._savePenalty()
		return
	
	
	dcount = 0
		
	if pen:
		call_deferred("fChangeState", pstate.INCOMING)
	else:
		call_deferred("changeState", pstate.INCOMING)

func _crossIncoming():
	
	if not _diving():
		state = pstate.ACTIVE
	else:
		tostate = pstate.ACTIVE
func _penalty():
	pass
func _penaltyDefend():
	
	pen = true
	
	
	forceChangeState(pstate.PENALTY)
	target = Vector3(dGoal.x * 0.98, 0, dGoal.z)

func _defendCorner():
	
	target = Vector3(dGoal.x * 0.97, 0, dGoal.z)
	fChangeState(pstate.IDLE)
func _corner( var _e, var _side):
	target = target
	
func _defendFK():
	
	target = Vector3(dGoal.x * 0.97, 0, dGoal.z - sign(myTeam.Game.resetPos.z) * 6.0)
	fk = true
	fChangeState(pstate.IDLE)
func _attackFK():
	forceChangeState(pstate.IDLE)

func _fouled():
	pass
func _kickTaker( var _ktype, var _ifk):
	
	
	myPlayer.canControl = true
	
	target = Global.ballpos
	state = pstate.KICKER
func _freeKickTaker( var ktype, var ifk):
	_kickTaker(ktype, ifk)
	yield(get_tree().create_timer(0.6), "timeout")
	myTeam.Game.goGamePen()
func fChangeState(newState):
	
	if not _diving():
		state = newState
		if newState != pstate.CAUGHT:
			myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	
	else:
		tostate = newState
			
func forceChangeState(newState):
	booting = false
	
	
	var nstate = newState
	if newState == pstate.ACTIVE or newState == pstate.DEFEND:
		if DZ:
			nstate = pstate.ACTIVE
	if ball._isCaught():
		if ball.player == myPlayer:
			nstate = pstate.CAUGHT
		
		
	state = nstate
	tostate = nstate
	
	if state != pstate.CAUGHT:
		myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	else:
		myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 1

func changeState(newState):
	# Mid-swing: whatever comes up waits until the ball has gone.
	if booting:
		tostate = pstate.ACTIVE if newState == pstate.DEFEND and DZ else newState
		return
	
	
	
	
	
		
	if state == newState:
		return
	
	
		
	var nstate = newState
	
	if newState == pstate.DEFEND:
		if DZ:
			nstate = pstate.ACTIVE
	if canChange():
		
		
		state = nstate
		
		
		if state != pstate.CAUGHT:
			myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
		
	else:
		tostate = nstate

	
func _tackled():
	pass

func _hasBall():
	return (state == pstate.CAUGHT)

# The ball at his feet rather than in his hands (a pass back he has trapped).
func _ballAtFeet():
	return ball.player == myPlayer and ball._isTrapped()

const BOOT_LENGTH = 110.0         # a boot with nobody to aim at goes this far up the pitch
const WEAK_BALL_PACE = 55.0       # a ball on the ground slower than this (a pass back, a shot with
const WEAK_BALL_HEIGHT = 2.5      # no power, a loose ball) is booted on first touch, not caught

# A keeper never keeps the ball at his feet: a pass back, a weak shot or a loose ball he gets to
# is booted upfield. He takes it on his foot, swings, and it leaves when the foot meets it. The
# swing is quick, and quicker still with an attacker on him. AI and human keepers alike.
const KICK_CONTACT = 0.52          # seconds into the kick animation that the foot meets the ball
const KICK_PACE = 1.33             # the animation's usual speed
const BOOT_PACE = 2.2
const BOOT_PACE_RUSHED = 3.2
const BOOT_FOLLOW = 0.25           # he finishes the swing before doing anything else
var booting = false

func _kickSpeed(v):
	myPlayer.myATree["parameters/StateMachine/kick/TimeScale/scale"] = v

func _bootFirstTouch(mayPlayShort = false):
	if not Global.gameOn or booting:
		return
	booting = true
	meetUntil = 0
	doKick = false
	var pace = BOOT_PACE_RUSHED if _attackerChasing(Global.ballpos) else BOOT_PACE
	# Out of any dive first (a collecting dive he is still in), so nothing waits on it.
	diving = false
	# The boot runs straight through his own save area: keep his hands off it while it leaves.
	myPlayer.canSave = false
	myPlayer.canControl = true
	state = pstate.CLEARING
	tostate = pstate.ACTIVE if DZ else pstate.DEFEND
	# Squares up to kick it upfield, with the ball just in front of him.
	divevel = Vector3( - sign(dGoal.x) * 4.0, 0.0, clamp( - pos.z * 0.05, - 1.5, 1.5))
	view = divevel
	if not _ballAtFeet():
		ball._ballTrapped(myPlayer)
	ball.lastPlayer = myPlayer
	myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	_kickSpeed(pace)
	myPlayer.myAState.start("kick")
	yield(get_tree().create_timer(KICK_CONTACT / pace), "timeout")
	# Nicked off him, or play stopped, during the swing: nothing to kick.
	if booting and Global.gameOn and _ballAtFeet():
		myPlayer.canSave = false
		var mate = _openShortOption() if mayPlayShort and not _goesLong() else null
		if mate != null:
			_shortPass(mate)
		else:
			tryLongPass(Vector3( - sign(dGoal.x), 0.0, 0.0))
	yield(get_tree().create_timer(BOOT_FOLLOW), "timeout")
	_kickSpeed(KICK_PACE)
	myPlayer.canSave = true
	myPlayer.canControl = true
	if booting:
		booting = false
		diving = false
		if state == pstate.CLEARING:
			forceChangeState(tostate)

# A ball on the ground that reaches him and is his to boot first time: any pass or loose ball,
# and a shot only when it has no power left. Strong shots are left to be saved.
func _isWeakBall():
	if not Global.gameOn or Global.penOn or Global.penShoot:
		return false
	if ball._isTrapped() and ball.player == myPlayer:
		return true
	if not ball._isFree() or Global.ballpos.y >= WEAK_BALL_HEIGHT:
		return false
	# Shots, crosses and anything the other side last touched are his to gather with his hands
	# (Keeper.doSave), never booted away like a pass back.
	if ball._isShooting() or _fromOpponent():
		return false
	return true

# The last player to touch the ball was on the other side (a shot, cross, through ball or a
# dribbler's heavy touch): what a keeper may pick up.
func _fromOpponent():
	var t = ball.lastPlayer if ball.lastPlayer != null else ball.shooter
	if t == null or not is_instance_valid(t):
		return false
	if t.get("myPlayer") != null:
		t = t.myPlayer
	var tm = t.get("myTeam")
	return tm != null and tm != myTeam

func _clearBall():
	if _diving():
		return
	doKick = true
	myPlayer.myAState.travel("kick")
	divevel = myPlayer.velocity * 0.5
	state = pstate.CLEARING
	if DZ:
		tostate = pstate.ACTIVE
	else:
		tostate = pstate.DEFEND
	
func _kickBall():
	
	
	# Only a ball he still has: one nicked off his feet during the wind-up is not his to kick.
	if state == pstate.CLEARING and Global.gameOn and doKick and ball.player == myPlayer:
		_losePosession()
		# A ball booted from his feet runs straight through his own save area, and he used to
		# parry his own clearance sideways. Keep his hands off it while it leaves.
		myPlayer.canSave = false
		tryLongPass()
		yield(get_tree().create_timer(0.3), "timeout")
		myPlayer.canSave = true
	
	
	
func _bootBall():
	if _diving():
		return
	shotview = myPlayer.view
	_bootFirstTouch(true)

func _throwBall():
	
	
	
	
	
	
	tryPass(true)
	yield(get_tree().create_timer(0.3), "timeout")
	myPlayer.canControl = true
	
	
	
func _throwOut():
	
	if _diving():
		return
	
	
	
	
	
	myPlayer.canControl = false
	state = pstate.CLEARING
	tostate = pstate.DEFEND
	
	divevel = myPlayer.transform.basis.z * 10
	myPlayer.myATree["parameters/CaughtBall/blend_amount"] = 0
	myPlayer.myAState.travel("gkthrow")
		


func _shootout():
	pen = true
	fChangeState(pstate.IDLE)
	var mt = 1
	if myTeam.teamID == 2:
		mt = - 1
		myPlayer.myGoalR.z = - myPlayer.myGoalR.z
		
	target = Vector3( - 110 * Global.ps, 0, 40 * mt)
	dGoal = myTeam.dGoal
	
	ball._ballFree()

func _defendPen( var ai):
	target = Vector3( - 138.0 * Global.ps, 0.0, 0.0) * myTeam.playDir
	if ai:
		DZ = true
	else:
		state = pstate.SHOOTOUT
	
func _resetKeeper():
	fChangeState(pstate.IDLE)
	if ball._isCaught():
		ball._ballFree()
		ball._initialize()

	
func _savePen():
	fChangeState(pstate.INCOMING)
func _on_CollectArea_body_entered(body):
	
	if (body != ball):
		return
	
	DZ = true
	if not Global.gameOn:
		return
	
	if ball._isShooting():
		
		dcount = 1
		changeState(pstate.INCOMING)
	else:
		changeState(pstate.ACTIVE)
		
func _on_CollectArea_body_exited(body):
		
	if (body != ball):
		return
	
	myPlayer.pAggression = myPlayer.pDAggression
	DZ = false
	if not Global.gameOn:
		return
	changeState(pstate.DEFEND)
func _forceDefend():
	pass
	
	
func _winner():
	state = pstate.IDLE
	myPlayer._loseControl()
	target = Vector3(45 + myPlayer.myID * 3.5, 0, 50)

func _lapOfHonour():



	state = pstate.LAP
	target = myTeam._getLapTarget(cCelebTarget)
func lapState():
	
	var close = seek()
	if close < 10:
		cCelebTarget = (cCelebTarget + 1) % 4
		target = myTeam._getLapTarget(cCelebTarget)
	view = target
	atarget = target


# --- Goal-bound loose balls -----------------------------------------------------
# The keeper only dives for balls flagged as shots (Team._shot -> _shotIncoming).
# Slow back-passes, long free kicks, deflections and crosses that drift towards
# goal were never flagged, so he ignored them and they rolled in. Treat any loose
# ball whose path crosses our goal mouth as a shot so the normal save logic runs.
var threatCooldownUntil = 0

func _checkGoalThreat():
	if not Global.gameOn or Global.penOn or Global.penShoot:
		return
	if not (state == pstate.DEFEND or state == pstate.ACTIVE or state == pstate.IDLE):
		return
	if OS.get_ticks_msec() < threatCooldownUntil:
		return
	# A pass back (or a stray ball at his own net) is met and collected, not treated as a shot to dive at.
	if myTeam.passto == myPlayer or _ballAtOwnNet():
		return
	if not ball._isFree() or ball._isShooting() or ball._isCaught():
		return
	if dGoal == null:
		return
	var bp = Global.ballpos
	var bv = Global.ballvel
	var dx = dGoal.x - bp.x
	# Only balls in our half that are actually travelling towards our goal line.
	if abs(dx) > 90.0 * Global.ps or abs(bv.x) < 1.0 or sign(bv.x) != sign(dx):
		return
	var t = dx / bv.x
	if t > 5.0:
		return
	# Only slow balls along the ground (back-passes, scuffed shots). Real shots already
	# alert the keeper through Team._shot, and reacting to crosses/fast passes pulled
	# him out of position, so leave those to the original save logic.
	if bv.length() > 40.0 or bp.y > 2.0:
		return
	var zAtLine = bp.z + bv.z * t
	var halfWidth = abs(myTeam.goalL.z) + 2.0
	if abs(zAtLine) > halfWidth:
		return
	threatCooldownUntil = OS.get_ticks_msec() + 1500
	_shotIncoming(bp, bv, Vector3.ZERO, 0)

# --- Crash guards --------------------------------------------------------------
# This web build uses a release engine, where calling a method that doesn't
# exist crashes the whole game ("RuntimeError: null function" = the freeze).
# Several outfield-only methods can be reached on the goalkeeper, so give him
# harmless versions of them.
func _blockShot(_bpos, _dir):
	pass

func _bookMe():
	pass

func _celebratePen():
	pass

func _forceAttack():
	pass

func _mark():
	pass

func _markThrowtarget(_t):
	pass

func _marking():
	return false

func _missed():
	pass

func _moving():
	return true

func _offField(_pid):
	return false

func _onField():
	return true

func _penaltyTaker():
	pass

func _sentOff():
	pass

func _setBenched(_i):
	pass

func _subOff(_pid):
	pass

func _subOn(_pid):
	pass

func _takeThrow(_ppos):
	pass

func _throwTaker(_ktype, _ifk):
	pass

func _updatePosition():
	pass

func _forcePickup(_ppos):
	pass

# --- 11v11 sweeping -------------------------------------------------------------------
# Comes off the line for a loose ball in the box when he will clearly get there first.
const SWEEP_MARGIN = 0.25

func _shouldSweep():
	if myTeam.posession or not myPlayer.isAI or not ball._isFree() or ball._isShooting():
		return false
	if Global.ballpos.y > 3.0 or Global.ballvel.length() > 55.0:
		return false
	var spot = Global.ballpos + Global.ballvel * 0.3
	if sign(spot.x) != sign(dGoal.x) or abs(spot.x) < 88.0 * Global.ps or abs(spot.z) > 46.5 * Global.ps:
		return false
	var keeperTime = (spot - pos).length() / max(myPlayer.pSpeed, 1.0)
	for i in range(1, Global.squad):
		var o = myTeam.opponent.players[i]
		if o.carded < 2 and (spot - o.translation).length() / max(o.pSpeed, 1.0) < keeperTime + SWEEP_MARGIN:
			return false
	return true
