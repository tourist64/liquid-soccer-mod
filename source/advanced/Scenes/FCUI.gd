extends Reference
# Shared look for every menu screen: near-black neutral surfaces, one green accent, condensed type,
# a slim header and a footer action bar. Screens keep their own nodes and signals; these helpers
# only place and restyle them.

const UCL = preload("res://Scenes/UCL.gd")
const ACC = Color(0.12, 0.96, 0.51, 1)
const TXT = Color(0.96, 0.97, 0.98, 1)
const DIM = Color(0.62, 0.65, 0.7, 1)
const DARK = Color(0.043, 0.047, 0.063, 1)
const BG = Color(0.039, 0.043, 0.059, 1)
const PANEL = Color(0.094, 0.106, 0.133, 1)
const RAISED = Color(0.145, 0.161, 0.196, 1)
const LINE = Color(1, 1, 1, 0.09)
const GOLD = Color(1, 0.8, 0.3, 1)

const W = 1031
const H = 580
# Content sits between the header and the footer.
const TOP = 84
const BOTTOM = 508
const LEFT = 28
const RIGHT = 1003

static func font(size, heavy = true):
	var f = DynamicFont.new()
	f.font_data = load("res://Res/FCHeavy.ttf" if heavy else "res://Res/FCBold.ttf")
	f.size = size
	f.use_filter = true
	return f

static func box(bg, border = 0, border_col = ACC, radius = 4, pad = 16):
	var sb = StyleBoxFlat.new()
	sb.bg_color = bg
	sb.set_border_width_all(border)
	sb.border_color = border_col
	sb.set_corner_radius_all(radius)
	sb.content_margin_left = pad
	sb.content_margin_right = pad
	return sb

static func ring(col = ACC):
	var sb = box(Color(0, 0, 0, 0), 3, col, 6, 0)
	sb.draw_center = false
	sb.set_expand_margin_all(3)
	return sb

static func place(n, x, y, w, h):
	n.anchor_left = 0
	n.anchor_right = 0
	n.anchor_top = 0
	n.anchor_bottom = 0
	n.rect_scale = Vector2(1, 1)
	n.rect_pivot_offset = Vector2.ZERO
	n.rect_position = Vector2(x, y)
	n.rect_size = Vector2(w, h)

static func rect(parent, x, y, w, h, col):
	var r = ColorRect.new()
	r.color = col
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(r)
	place(r, x, y, w, h)
	return r

static func panel(parent, x, y, w, h, col = PANEL):
	var p = Panel.new()
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_stylebox_override("panel", box(col, 1, Color(1, 1, 1, 0.05)))
	parent.add_child(p)
	place(p, x, y, w, h)
	return p

static func text(l, size, col, al = Label.ALIGN_LEFT, heavy = true):
	l.add_font_override("font", font(size, heavy))
	l.add_color_override("font_color", col)
	l.modulate = Color(1, 1, 1, 1)
	l.self_modulate = Color(1, 1, 1, 1)
	l.align = al
	l.valign = Label.VALIGN_CENTER

static func label(parent, t, x, y, w, h, size, col, al = Label.ALIGN_LEFT, heavy = true):
	var l = Label.new()
	l.text = t
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.clip_text = true
	text(l, size, col, al, heavy)
	parent.add_child(l)
	place(l, x, y, w, h)
	return l

# kind: "primary" (green), "ghost" (dark), "tab" (text with an underline when active)
static func button(b, kind = "ghost", size = 20, active = false):
	b.self_modulate = Color(1, 1, 1, 1)
	b.modulate = Color(1, 1, 1, 1)
	b.add_font_override("font", font(size, kind != "tab" or active))
	if not b is OptionButton:
		b.text = b.text.strip_edges().to_upper()
	var normal = box(RAISED, 0, ACC, 4, 8)
	var col = TXT
	if kind == "primary":
		normal = box(ACC, 0, ACC, 4, 8)
		col = DARK
	elif kind == "tab":
		normal = box(Color(1, 1, 1, 0.06 if active else 0.0), 0, ACC, 0)
		normal.border_width_bottom = 3 if active else 0
		col = TXT if active else DIM
	b.add_stylebox_override("normal", normal)
	b.add_stylebox_override("hover", box(TXT, 0, ACC, 4, 8))
	b.add_stylebox_override("pressed", box(ACC, 0, ACC, 4, 8))
	b.add_stylebox_override("focus", ring(TXT if kind == "primary" else ACC))
	b.add_stylebox_override("disabled", box(Color(1, 1, 1, 0.04), 0, ACC, 4, 8))
	b.add_color_override("font_color", col)
	b.add_color_override("font_color_focus", col)
	b.add_color_override("font_color_hover", DARK)
	b.add_color_override("font_color_pressed", DARK)
	b.add_color_override("font_color_disabled", Color(1, 1, 1, 0.25))

static func clear_focus(b):
	for side in ["left", "right", "top", "bottom"]:
		b.set("focus_neighbour_" + side, NodePath(""))
	b.focus_next = NodePath("")
	b.focus_previous = NodePath("")

# Background, header with the page title, and (optionally) the footer bar, behind the root's own nodes.
static func chrome(root, title, sub = "", header_h = 64, footer = true):
	var c = Control.new()
	c.name = "FCChrome"
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(c)
	root.move_child(c, 0)
	place(c, 0, 0, W, H)
	rect(c, 0, 0, W, H, BG)
	glow(c, 520, -260, 760, 620, Color(ACC.r, ACC.g, ACC.b, 0.10))
	glow(c, -320, 260, 760, 620, Color(0.25, 0.42, 0.9, 0.09))
	bars(c, title, sub, header_h, footer, 0.72)
	return c

# Just the header and footer; opaque ones go on top of content that runs underneath them.
static func bars(c, title, sub = "", header_h = 64, footer = true, alpha = 1.0):
	rect(c, 0, 0, W, header_h, Color(0.02, 0.022, 0.03, alpha))
	rect(c, 0, header_h, W, 1, LINE)
	rect(c, LEFT, header_h / 2 - 13, 4, 26, ACC)
	var t = label(c, title.to_upper(), LEFT + 16, 0, 660, header_h, 32, TXT)
	t.name = "Title"
	var s = label(c, sub.to_upper(), 580, 0, RIGHT - 580, header_h, 17, DIM, Label.ALIGN_RIGHT, false)
	s.name = "Sub"
	if footer:
		rect(c, 0, 520, W, 60, Color(0.02, 0.022, 0.03, alpha))
		rect(c, 0, 520, W, 1, LINE)

static func glow(parent, x, y, w, h, col):
	var g = Gradient.new()
	g.offsets = PoolRealArray([0.0, 1.0])
	g.colors = PoolColorArray([col, Color(col.r, col.g, col.b, 0)])
	var gt = GradientTexture2D.new()
	gt.gradient = g
	gt.width = 128
	gt.height = 128
	gt.fill = GradientTexture2D.FILL_RADIAL
	gt.fill_from = Vector2(0.5, 0.5)
	gt.fill_to = Vector2(1.0, 0.5)
	var t = TextureRect.new()
	t.texture = gt
	t.expand = true
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(t)
	place(t, x, y, w, h)
	return t

# Footer actions: back on the left, the main action far right, anything else beside it.
static func footer(back, main = null, others = []):
	place(back, LEFT, 530, 130, 40)
	button(back, "ghost")
	var x = RIGHT
	if main != null:
		x -= 230
		place(main, x, 530, 230, 40)
		button(main, "primary", 22)
	for b in others:
		x -= 170
		place(b, x, 530, 158, 40)
		button(b, "ghost")

static func list(il, x, y, w, h, size = 20):
	place(il, x, y, w, h)
	il.icon_mode = ItemList.ICON_MODE_LEFT
	il.max_columns = 1
	il.same_column_width = false
	il.fixed_column_width = w - 26
	il.add_font_override("font", font(size, false))
	il.add_color_override("font_color", DIM)
	il.add_color_override("font_color_selected", TXT)
	il.add_color_override("guide_color", Color(0, 0, 0, 0))
	il.add_constant_override("vseparation", 8)
	il.add_constant_override("line_separation", 2)
	il.add_constant_override("hseparation", 0)
	var empty = StyleBoxEmpty.new()
	empty.content_margin_left = 14
	for s in ["bg", "bg_focus"]:
		il.add_stylebox_override(s, empty)
	for s in ["cursor", "cursor_unfocused"]:
		il.add_stylebox_override(s, StyleBoxEmpty.new())
	for s in ["selected", "selected_focus"]:
		var sb = box(Color(ACC.r, ACC.g, ACC.b, 0.18), 0, ACC, 0, 0)
		sb.border_width_left = 4
		sb.expand_margin_left = 14
		il.add_stylebox_override(s, sb)

# Five stars, half steps.
static func stars(parent, x, y, value, r = 7.0):
	for i in range(5):
		var c = Vector2(x + r + i * (r * 2 + 3), y + r)
		_star(parent, c, r, Color(1, 1, 1, 0.16), false)
		if value >= i + 1:
			_star(parent, c, r, GOLD, false)
		elif value >= i + 0.5:
			_star(parent, c, r, GOLD, true)

static func _star(parent, c, r, col, half):
	var pts = PoolVector2Array()
	for k in range(10):
		# Clockwise from the top; the left half is the last six points plus the top one.
		if half and k > 0 and k < 5:
			continue
		var a = -PI / 2 + k * PI / 5
		pts.append(c + Vector2(cos(a), sin(a)) * (r if k % 2 == 0 else r * 0.45))
	var p = Polygon2D.new()
	p.polygon = pts
	p.color = col
	p.antialiased = true
	parent.add_child(p)

static func _stat(pp, k, scale):
	if pp.has(k):
		return float(pp[k]) * scale
	return 60.0

static func _top(arr, n):
	arr.sort()
	arr.invert()
	var tot = 0.0
	var c = 0
	for i in range(min(n, arr.size())):
		tot += arr[i]
		c += 1
	return tot / max(c, 1)

# [OVR, ATT, MID, DEF] for a squad file. Clubs in the Champions League table show that rating, so
# every screen agrees; other sides are averaged from their players' stats. ATT, MID and DEF keep the
# squad's own balance around the overall.
static func ratings(t):
	var scale = 1.0
	if t.get("statScale") == null or t.statScale <= 10.0:
		scale = 10.0
	var att = []
	var mid = []
	var dfn = []
	for i in range(1, 16):
		var pp = t.get("player" + str(i))
		if pp == null or typeof(pp) != TYPE_DICTIONARY:
			continue
		att.append(_stat(pp, "shoot", scale) * 0.55 + _stat(pp, "speed", scale) * 0.25 + _stat(pp, "agility", scale) * 0.2)
		mid.append(_stat(pp, "smart", scale) * 0.5 + _stat(pp, "curl", scale) * 0.25 + _stat(pp, "agility", scale) * 0.25)
		var tk = _stat(pp, "tackle", scale) if pp.has("tackle") else _stat(pp, "aggression", scale)
		dfn.append(tk * 0.45 + _stat(pp, "strength", scale) * 0.3 + _stat(pp, "aerial", scale) * 0.25)
	var a = _top(att, 3)
	var m = _top(mid, 3)
	var d = _top(dfn, 4)
	var mean = (a + m + d) / 3.0
	var o = UCL.RATINGS.get(str(t.get("teamname")).replace("/", " "), round(mean))
	var out = [int(clamp(o, 40, 99))]
	for line in [a, m, d]:
		out.append(int(clamp(round(o + line - mean), 40, 99)))
	return out

# EA FC style bands: 83+ is five stars, then half a star less for every four points.
static func star_rating(ovr):
	return clamp(floor((ovr - 67) / 4.0) * 0.5 + 3.0, 0.5, 5.0)
