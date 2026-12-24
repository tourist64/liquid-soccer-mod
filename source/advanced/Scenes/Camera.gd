extends Camera

class_name InterpolatedCamera3D



export var translate_min: = 1
export var translate_max: = 15

var target_node = null
var game = null


export var target: NodePath
var shake = 0
var targetfov = 40
var limitX = 100
var limitZ = 65
export var mlimitx = 120
export var mlimitz = 65
export var mfov = 45
export var zoffset = 70
export var xoffset = 0
func _ready():
	
	target_node = get_node(target) as Spatial
	_setLimits()
	set_process(false)
	set_physics_process(false)
	
	_setupCamera()
	

func _setupCamera():
	
	_applyCamera()
	homeY = translation.y
	homeFar = far

func _applyCamera():

	match Global.config.get_value("gfx", "camtype"):
		0:
			zoffset = Global.config.get_value("gfx", "camoffset")
			xoffset = 0
			mfov = Global.config.get_value("gfx", "camfov")
			fov = mfov
			rotation_degrees.x = Global.config.get_value("gfx", "camtilt")
			translation.y = Global.config.get_value("gfx", "camheight")
		1:
			xoffset = Global.config.get_value("gfx", "camUDoffset")
			zoffset = 0
			mfov = Global.config.get_value("gfx", "camUDfov")
			fov = mfov
			rotation_degrees.x = Global.config.get_value("gfx", "camUDtilt")
			translation.y = Global.config.get_value("gfx", "camUDheight")
		2:
			xoffset = 0
			zoffset = Global.config.get_value("gfx", "camLRoffset")
			mfov = Global.config.get_value("gfx", "camLRfov")
			fov = mfov
			rotation_degrees.x = Global.config.get_value("gfx", "camLRtilt")
			translation.y = Global.config.get_value("gfx", "camLRheight")
	if Global.elevenMode:
		_setupElevenCamera()
	targetfov = mfov

# --- Corners ------------------------------------------------------------------------------------
# Following the ball into the corner cut the goal and half the box off the screen, more or less of it
# depending on the zoom and the shape of the window. For a corner the camera keeps its angle and
# pulls back just far enough to have the taker, the whole goal and everyone in the box in view.
const CORNER_BOX_DEPTH = 66.0
const CORNER_BOX_HALF = 46.0
const CORNER_GOAL_HALF = 18.0
const CORNER_GOAL_HIGH = 14.0
const CORNER_NET_DEPTH = 10.0
const CORNER_MAN_HIGH = 9.0
const CORNER_SIDE_ROOM = 0.92     # share of the half-screen used either side...
const CORNER_BELOW_ROOM = 0.9
const CORNER_ABOVE_ROOM = 0.8     # ...less at the top, where the scoreboard is
const CORNER_EASE = 3.0
var homeY = 0.0
var homeFar = 300.0

func _cornerPoints(at):
	var ps = Global.ps
	var sx = sign(at.x)
	var line = 140.0 * ps
	var flag = Vector3(sx * line * 1.03, 0.0, at.z * 1.05)
	var pts = [flag, flag + Vector3(0, CORNER_MAN_HIGH, 0)]
	for side in [ - 1.0, 1.0]:
		var back = Vector3(sx * (line + CORNER_NET_DEPTH), 0.0, side * CORNER_GOAL_HALF * ps)
		pts.append(back)
		pts.append(back + Vector3(0, CORNER_GOAL_HIGH, 0))
		var edge = Vector3(sx * (line - CORNER_BOX_DEPTH * ps), 0.0, side * CORNER_BOX_HALF * ps)
		pts.append(edge)
		pts.append(edge + Vector3(0, CORNER_MAN_HIGH, 0))
		var byline = Vector3(sx * line, 0.0, side * CORNER_BOX_HALF * ps)
		pts.append(byline)
		pts.append(byline + Vector3(0, CORNER_MAN_HIGH, 0))
	return pts

# The nearest spot, at this angle and zoom, from which every one of these points is on screen.
func _spotToSee(pts, basis, vfov, aspect):
	var tall = tan(deg2rad(vfov) * 0.5)
	var wide = tall * aspect * CORNER_SIDE_ROOM
	var above = tall * CORNER_ABOVE_ROOM
	var below = tall * CORNER_BELOW_ROOM
	var right = - 1e9
	var left = 1e9
	var top = - 1e9
	var bottom = 1e9
	for p in pts:
		var x = basis.x.dot(p)
		var y = basis.y.dot(p)
		var ahead = - basis.z.dot(p)
		right = max(right, x - wide * ahead)
		left = min(left, x + wide * ahead)
		top = max(top, y - above * ahead)
		bottom = min(bottom, y + below * ahead)
	var depth = min((left - right) / (2.0 * wide), (bottom - top) / (above + below))
	var cx = (left + right) * 0.5
	var cy = ((top + above * depth) + (bottom - below * depth)) * 0.5
	return basis.x * cx + basis.y * cy - basis.z * depth

func _cornerStep(delta):
	if game == null or not game.has_method("_cornerView") or not game._cornerView():
		return false
	var size = get_viewport().size
	var aspect = size.x / max(size.y, 1.0)
	var spot = _spotToSee(_cornerPoints(game.resetPos), global_transform.basis.orthonormalized(), fov, aspect)
	far = max(homeFar, spot.distance_to(Vector3( - game.resetPos.x * 0.2, 0.0, - 100.0 * Global.ps)))
	translation = translation.linear_interpolate(spot, min(1.0, delta * CORNER_EASE))
	return true

func _setTarget( var t):
	target_node = t as Spatial
	
func _setGame( var g):
	game = g
	set_process(true)
	mfov = fov
func _setCelebrate():
	limitX = min(limitX + 50, 150 * Global.ps)
	limitZ = min(limitZ + 40, 85 * Global.ps)
	
	targetfov = 28
	
func _setLimits():
	limitX = mlimitx * Global.ps
	limitZ = mlimitz * Global.ps
	fov = mfov
	targetfov = mfov
	
func _process(delta: float) -> void :
	
	
	if target == null:
		return
	if _isElevenView():
		_elevenStep(delta)
		if fov != targetfov:
			fov -= (fov - targetfov) * delta * 2.0
		shake *= 0.95
		return
	if _cornerStep(delta):
		if fov != targetfov:
			fov -= (fov - targetfov) * delta * 2.0
		shake *= 0.95
		return
	var lpos = target_node.translation + Global.ballvel * delta * 4.0
	
	var nx = xoffset + min(max( - limitX, lpos.x), limitX) + (shake * (rand_range( - 6, 6)) * delta)
	var nz = zoffset + min(max( - limitZ, lpos.z), limitZ) + (shake * (rand_range( - 6, 6)) * delta)
	translation.y = lerp(translation.y, homeY, min(1.0, delta * CORNER_EASE))
	var updatedt = Vector3(nx, translation.y, nz)
	var updated = updatedt - translation
	var speed = 1.0
	if updated.length_squared() > 1.0:
		speed = lerp(0.1, 5, smoothstep(4, 10, updated.length()))
	
	translation = translation.linear_interpolate(updatedt, delta * speed)
	if fov != targetfov:
		fov -= (fov - targetfov) * delta * 2.0
	shake *= 0.95


func _updateCam( var delta):
	if _isElevenView():
		_elevenStep(delta)
		return
	var lpos = target_node.translation + Global.ballvel * delta * 4.0
	
	var nx = xoffset + min(max( - limitX, lpos.x), limitX) + (shake * (rand_range( - 6, 6)) * delta)
	var nz = zoffset + min(max( - limitZ, lpos.z), limitZ) + (shake * (rand_range( - 6, 6)) * delta)
	translation.y = lerp(translation.y, homeY, min(1.0, delta * CORNER_EASE))
	var updatedt = Vector3(nx, translation.y, nz)
	var updated = updatedt - translation
	var speed = 1.0
	if updated.length_squared() > 1.0:
		speed = lerp(0.1, 5, smoothstep(4, 10, updated.length()))
	
	translation = translation.linear_interpolate(updatedt, delta * speed)
	
		
func set_target_node(node):
	target_node = node as Spatial

# --- 11v11 cameras --------------------------------------------------------------------
# Two sideline views, chosen in the pause menu's camera list (gfx/elevenview):
#   0 tele broadcast: stays near the halfway line up in the stands and pans to follow play.
#   1 co-op: higher and square to the pitch, tracks along the touchline without panning.
#   2 classic: tracks like co-op from a lower, closer position.
# The settings sliders offset each view by how far they are from their defaults.
const CAM_DEFAULTS = {"camoffset": 70.0, "camheight": 75.0, "camtilt": - 48.0, "camfov": 45.0}
const VIEW_BROADCAST = 0
const VIEW_COOP = 1
const VIEW_CLASSIC = 2
const ELEVEN_FOV = 27.0
const GOAL_LINE_X = 173.0
const COOP_LIMIT_X = 105.0
const CLASSIC_LIMIT_X = 118.0

var elevenLook = Vector3.ZERO
var elevenTilt = 0.0

func _pitchRatio():
	return Global.ps / Global.ELEVEN_DESIGN_SCALE

func _isElevenView():
	return Global.ELEVEN_CUSTOM_CAMERAS and Global.elevenMode and self == _mainElevenCamera()

func _mainElevenCamera():
	return get_parent().get_node_or_null("Camera")

func _elevenView():
	return int(Global.config.get_value("gfx", "elevenview", VIEW_BROADCAST))

func _camDelta(key):
	var v = Global.config.get_value("gfx", key, CAM_DEFAULTS[key])
	return float(v) - CAM_DEFAULTS[key]

func _setupElevenCamera():
	if not _isElevenView():
		translation.y *= Global.ps
		xoffset *= Global.ps
		zoffset *= Global.ps
		return
	far = max(far, 1500.0)
	near = 1.0
	xoffset = 0
	var back = _camDelta("camoffset") * Global.ps
	var height = _camDelta("camheight") * Global.ps
	mfov = clamp(ELEVEN_FOV + _camDelta("camfov") * 0.5, 14.0, 55.0)
	fov = mfov
	targetfov = mfov
	elevenLook = Vector3.ZERO
	if _elevenView() == VIEW_CLASSIC:
		var classicTilt = deg2rad(26.0)
		zoffset = 197.0 * _pitchRatio() + back * cos(classicTilt)
		translation.y = max(30.0, 96.0 * _pitchRatio() + back * sin(classicTilt) + height)
		elevenTilt = clamp( - 26.0 + _camDelta("camtilt"), - 80.0, - 10.0)
		rotation_degrees = Vector3(elevenTilt, 0.0, 0.0)
	elif _elevenView() == VIEW_COOP:
		var coopTilt = deg2rad(26.0)
		zoffset = 215.0 * _pitchRatio() + back * cos(coopTilt)
		translation.y = max(30.0, 105.0 * _pitchRatio() + back * sin(coopTilt) + height)
		elevenTilt = clamp( - 26.0 + _camDelta("camtilt"), - 80.0, - 10.0)
		rotation_degrees = Vector3(elevenTilt, 0.0, 0.0)
	else:
		var broadcastTilt = deg2rad(20.0)
		zoffset = 207.0 * _pitchRatio() + back * cos(broadcastTilt)
		translation.y = max(30.0, 75.0 * _pitchRatio() + back * sin(broadcastTilt) + height)
		elevenTilt = clamp(_camDelta("camtilt"), - 40.0, 40.0)
	translation.x = 0.0
	translation.z = zoffset

func _elevenStep(delta):
	var lpos = target_node.translation + Global.ballvel * delta * 4.0
	var ratio = _pitchRatio()
	var bx = clamp(lpos.x, - GOAL_LINE_X * ratio, GOAL_LINE_X * ratio)
	var bz = clamp(lpos.z, - 112.0 * ratio, 112.0 * ratio)
	var jitter = shake * rand_range( - 6, 6) * delta
	var goal
	if _elevenView() != VIEW_BROADCAST:
		var limitX = (CLASSIC_LIMIT_X if _elevenView() == VIEW_CLASSIC else COOP_LIMIT_X) * ratio
		goal = Vector3(clamp(bx, - limitX, limitX) + jitter, translation.y, zoffset + bz * 0.5)
	else:
		goal = Vector3(bx * 0.15 + jitter, translation.y, zoffset)
	var dist = (goal - translation).length()
	var speed = 1.0
	if dist * dist > 1.0:
		speed = lerp(0.1, 5, smoothstep(4, 10, dist))
	translation = translation.linear_interpolate(goal, min(1.0, delta * max(speed, 2.0)))
	if _elevenView() == VIEW_BROADCAST:
		var want = Vector3(bx * 0.85, 0.0, bz * 0.55)
		elevenLook = elevenLook.linear_interpolate(want, min(1.0, delta * 3.0))
		look_at(elevenLook, Vector3.UP)
		rotate_object_local(Vector3.RIGHT, deg2rad(elevenTilt))
