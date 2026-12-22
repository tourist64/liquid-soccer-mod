extends Control
# Pop-up shown for a free kick from too far out to shoot: which line-up the attackers take, with a
# small picture of it (goal at the top, the box below it, a dot for every man). Built and added to
# the HUD by Game.gd (_showFkPopup).

const GOLD = Color(0.12, 0.96, 0.51, 1.0)
const PITCH_W = 140.0   # pitch width shown (z from -70 to 70)
const PITCH_D = 112.0   # depth shown, off the goal line

var fontBig = null
var fontSmall = null
var routineName = ""
var dots = []           # Vector2(z, depth off the goal line), already in pitch units / ps
var kicker = Vector2.ZERO
var hint = ""
var title = "SET PIECE LINE-UP"
var mirror = 1.0

func setup(font, rname, kickerPos, spots, hintText, mirrorX, titleText):
	if font != null:
		fontBig = font.duplicate()
		fontBig.size = 20
		fontSmall = font.duplicate()
		fontSmall.size = 15
	routineName = rname
	kicker = kickerPos
	dots = spots
	hint = hintText
	mirror = mirrorX
	title = titleText
	rect_size = Vector2(250, 236)
	update()

func _px(z, depth):
	var x = 14.0 + (0.5 + mirror * z / PITCH_W) * 222.0
	var y = 74.0 + clamp(depth / PITCH_D, 0.0, 1.0) * 120.0
	return Vector2(x, y)

func _draw():
	draw_rect(Rect2(Vector2.ZERO, rect_size), Color(0.03, 0.06, 0.12, 0.78))
	draw_rect(Rect2(Vector2.ZERO, rect_size), GOLD, false, 2.0)
	if fontSmall != null:
		draw_string(fontSmall, Vector2(14, 22), title, Color(0.8, 0.85, 0.95, 1))
		draw_string(fontBig, Vector2(14, 50), routineName, GOLD)
	# The pitch: grass, penalty box, six-yard box, penalty spot, goal.
	var tl = _px(PITCH_W * 0.5 * - 1.0, 0.0)
	draw_rect(Rect2(Vector2(14, 74), Vector2(222, 120)), Color(0.13, 0.4, 0.2, 0.95))
	var line = Color(1, 1, 1, 0.75)
	var b0 = _px(- 45.0 * mirror, 0.0)
	var b1 = _px(45.0 * mirror, 47.0)
	draw_rect(Rect2(Vector2(min(b0.x, b1.x), 74), Vector2(abs(b1.x - b0.x), b1.y - 74)), line, false, 1.5)
	var s0 = _px(- 20.0 * mirror, 0.0)
	var s1 = _px(20.0 * mirror, 15.0)
	draw_rect(Rect2(Vector2(min(s0.x, s1.x), 74), Vector2(abs(s1.x - s0.x), s1.y - 74)), line, false, 1.5)
	draw_circle(_px(0.0, 38.0), 1.8, line)
	var g0 = _px(- 9.0 * mirror, 0.0)
	var g1 = _px(9.0 * mirror, 0.0)
	draw_rect(Rect2(Vector2(min(g0.x, g1.x), 70), Vector2(abs(g1.x - g0.x), 5)), Color(1, 1, 1, 0.95))
	for d in dots:
		draw_circle(_px(d.x, d.y), 5.0, Color(0, 0, 0, 0.6))
		draw_circle(_px(d.x, d.y), 4.0, Color(0.96, 0.96, 0.96, 1))
	if kicker != Vector2.ZERO:
		draw_circle(_px(kicker.x, kicker.y), 5.5, GOLD)
	if fontSmall != null:
		draw_string(fontSmall, Vector2(14, 218), hint, Color(0.8, 0.85, 0.95, 1))
