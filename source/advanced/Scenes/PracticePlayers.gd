extends Spatial



var teamID = 0
var posession = false
var AIteam = false
var playDir = 1
var zone = 3
var passDir = Vector3.ZERO
var momentum = false
var opponent = self
var throwTarget = null
var aggression = 0.5
var ball = null
var p1p = Vector3.ZERO
var p2p = Vector3.ZERO
var Game = null
var passto
# The rest of what players, their AI and the ball look for on a team (see Team.gd). There are no
# opponents, offsides or tactics in here, so everything is off. Anything new they use on Team.gd
# needs an entry here too: the web build stops dead on a missing one (tests/test_tutorial_source.py).
const COMEBACK_TACKLE = 0.0
const MARK_SPRINT = 10.0
const POSS_DANGER = 0.0
const POSS_PRESS_RESIST = 0.0
const POSS_RISK_PRESSED = 0.0
var tdata = preload("res://Team.gd").new()
var players = []
var pplayer = null
var cplayer = null
var closestToGoal = 0
var d2p2b = []
var dGoal = Vector3.ZERO
var goal = Vector3.ZERO
var goalL = Vector3.ZERO
var goalR = Vector3.ZERO
var cformation = []
var wescored = false
var scorer = null
var celeb = 0
var thruDeep = false
var tactMentality = 0
var tactLine = 0
var tactPress = 0
var tictacs = 0.0
var approach = 0.5
var possDirectSpot = null
var possDirectLob = false

func _ready():
	# Every shirt number finds one of the two players.
	for i in range(12):
		players.append($PlayerRoot2 / Player if i > 0 and i % 2 == 0 else $PlayerRoot / Player)
		d2p2b.append(100000.0)
		cformation.append(Vector2.ZERO)
	$PlayerRoot.set_process(false)
	$PlayerRoot / Player.myTeam = self
	$PlayerRoot / Player.isAI = false
	$PlayerRoot / Player.myID = 1
	$PlayerRoot / Player.connect("posession", self, "_onPosession")
	
	$PlayerRoot2.set_process(false)
	$PlayerRoot2 / Player.myTeam = self
	$PlayerRoot2 / Player.myID = 2
	$PlayerRoot2 / Player.connect("posession", self, "_onPosession")
	



func _ballInBox():
	return false

func _findPass( var _translation, var _passD, var _myID):
	if ball.player == null:
		return false
	var passto = $PlayerRoot2 / Player
	p1p = Vector3(rand_range(80, 100), 0, rand_range( - 30, 30))
	if ball.player == $PlayerRoot2 / Player:
		passto = $PlayerRoot / Player
		p2p = Vector3(rand_range(80, 100), 0, rand_range( - 30, 30))
	
	passDir = passto.translation - ball.player.translation
	ball.player.isAI = true
	passto.isAI = false
	
	return true
func _findLongPass( var _translation, var _dir, var _myID):
	if ball.player == null:
		return false
	var passto = $PlayerRoot2 / Player
	p1p = Vector3(rand_range(80, 100), 0, rand_range( - 30, 30))
	if ball.player == $PlayerRoot2 / Player:
		passto = $PlayerRoot / Player
		p2p = Vector3(rand_range(80, 100), 0, rand_range( - 30, 30))
	
	passDir = (passto.translation - ball.player.translation)
	ball.player.isAI = true
	passto.isAI = false
	
	return true
	
func _ballHit():
	pass
func _getPosessionPos( var ID, var trans, var boo):
	
	return trans
func _getPlayPos( var id):
	
	if id == 1:
		return p1p
	else:
		return p2p
func _closestPToP( var crossto):
	if ball.player == null:
		return $PlayerRoot2 / Player
	var p = $PlayerRoot / Player
	ball.player.isAI = true
	if ball.player == p:
		$PlayerRoot2 / Player.isAI = false
		return $PlayerRoot2 / Player
	else:
		$PlayerRoot / Player.isAI = false
		return $PlayerRoot / Player
	
	
func _shot( var ID, var shotV, var shotcurl, var f):
	pass
func _findThruPass(pos, D, ID):
	if ball.player == null:
		return false
	var passto = $PlayerRoot2 / Player
	p1p = Vector3(rand_range(80, 100), 0, rand_range( - 30, 30))
	if ball.player == $PlayerRoot2 / Player:
		passto = $PlayerRoot / Player
		p2p = Vector3(rand_range(80, 100), 0, rand_range( - 30, 30))
	var passPos = passto.translation - $PlayerRoot / Player.myGoal
	
	passPos = passto.translation - passPos * 0.2
	passDir = passPos - ball.translation
	ball.player.isAI = true
	passto.isAI = false
	return true
func _switchPControl(_cp):
	pass
func _passTo( var _pto):
	pass
func _onPosession( var id):
	if id == 1:
		$PlayerRoot / Player.isAI = false
		$PlayerRoot2 / Player.isAI = true
	else:
		$PlayerRoot2 / Player.isAI = false
		$PlayerRoot / Player.isAI = true

# --- Match-only team play, switched off (see the note at the top) -------------------------------
func _aggressionNow():
	return 0.0
func _allUpSpot(_pid):
	return Vector3.ZERO
func _attackMarker(_spot, _taker):
	pass
func _boxCrashing(_pl):
	return false
func _boxDropSprint(_pl):
	return false
func _callForPass(_me):
	return false
func _checkPass(_pd, _fromP, _plength):
	return true
func _closestSPToBall():
	return $PlayerRoot2 / Player if $PlayerRoot2 / Player.isAI else $PlayerRoot / Player
func _comebackBoost():
	return 0.0
func _counterBonus():
	return 0.0
func _counterPresser(_p):
	return false
func _counterPressing():
	return false
func _cross(_id):
	pass
func _crossMarkSpot(_p):
	return null
func _crossTarget(_crosser, _low = false, _setPiece = false):
	return null
func _directPlayed():
	pass
func _escapePass(_c):
	return null
func _feedStar(_delta):
	pass
func _flatLine(t, _p):
	return t
func _foul(_position, _offender):
	pass
func _getDefendFKPos(_pid):
	return Vector3.ZERO
func _getLapTarget(_i):
	return Vector3.ZERO
func _getMarkPosition(_pid):
	return Vector3.ZERO
func _getPenDPosition(_pid):
	return Vector3.ZERO
func _getPenPosition(_pid):
	return Vector3.ZERO
func _getShootoutPosition(_pid):
	return Vector3.ZERO
func _getSupportFKPos(_pid):
	return Vector3.ZERO
func _goGame():
	pass
func _isLocked(_p):
	return false
func _isOffsidePosition(_p):
	return false
func _parkSpot(_pid):
	return null
func _aiPass(_c, first):
	return first
func _canPlayOut(_c):
	return false
func _isCornerCover(_pid):
	return false
func _cornerCoverSpot(_pid):
	return Vector3.ZERO
func _inWall(_p):
	return false
func _inFrontOfKeeper(t):
	return t
func _parkedBus():
	return false
func _parkSteps(_p):
	return false
func _isPoacher(_pid):
	return false
func _keepOnside(p, _pid):
	return p
func _lineIds():
	return []
func _looseBall():
	return false
func _manMarkAllSpot(_p):
	return null
func _markerIds():
	return []
func _offsideCalled(_offender):
	pass
func _offsideExtra(_P):
	return 0.0
func _offsidePlayers(_kicker):
	return {}
func _onTheBall():
	return true
func _onsideLine():
	return 100000.0
func _openCrossMate(_crosser, _low):
	return null
func _overlapping(_pl):
	return false
func _packingBox():
	return false
func _passSafe(_c, _m):
	return true
func _possLead(_from, m):
	return m.translation + m.velocity * 0.2

func _possAim(spot):
	return spot
func _possBest(_c, _urgency, _tight, _maxRisk, _betterThan = - 1.0):
	return null
func _possCarry(_c, t):
	return t
func _possHoldShot(_c):
	return false
func _possKeepItShort(_c, _cross = false):
	return false
func _possNearestOpp(_at):
	return 100000.0
func _possPass(_c, fallback):
	return fallback
func _possPressed(_c):
	return false
func _possStyle():
	return false
func _possThroughOk(_from, _mate):
	return true
func _pressTrapSpot(_p):
	return null
func _pshot(_id, _shotV, _curl, _stype, _isfk):
	pass
func _safePassSpot(spot, _mate):
	return spot
func _sprintPress(_c):
	return false
func _touched(_id):
	pass
func _trackBackSpot(_p):
	return null
func _lostPosession(_a = null, _b = null):
	pass
func pressTarget(_target, _run = false):
	pass
func setDefend(_a = null, _b = null):
	pass
