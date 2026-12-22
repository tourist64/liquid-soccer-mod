extends Resource

export (String) var teamname
export (String) var shortname
export (Color) var Shirt1Color
export (Color) var Shirt2Color
export (Color) var Shirt3Color
export (Color) var ShortColor
export (Color) var KeeperColor
export (Color) var altShirt1Color
export (Color) var altShirt2Color
export (Color) var altShirt3Color
export (Color) var altShortColor
export (Color) var numberColor
export (String) var sponsor
export (int) var shirtType = 0
export (int) var shirt2Type = 0
export (int) var level = 1
export (float) var tictacs = 5.0
export (int) var aggression = 2
export (float) var approach = 0.5
export (int) var League = 0
# 11v11 style: counter = how hard the team looks forward right after winning the ball (0-1);
# cornerOutlets = players left upfield when defending a corner (0 = everyone back).
export (float) var counter = 0.0
export (int) var cornerOutlets = 1
# How much the team attacks from wide with crosses, and how dangerous its set pieces are (0-1).
export (float) var crossing = 0.3
export (float) var setPieces = 0.3
# Unit shape (0-1): without the ball the whole team holds its deep shape wherever the ball is;
# on the attack the whole team moves up into its attacking shape from around halfway.
export (float) var unitShape = 0.0
# Corner lockdown: every outfield player marks at defending corners, nearest attackers first,
# spare defenders doubling up, all staying close to the keeper.
export (float) var cornerLockdown = 0.0
# Mid-block (0-1): a unit-shape team defends higher and wider when the ball is far from its goal,
# drops back as the ball comes into its half and squeezes into a tight low block near the box.
export (float) var midBlock = 0.0
# Offside trap (0-1): the back line steps up past attackers who are just onside near it.
export (float) var offsideTrap = 0.0
# Possession-and-pressure back line (0-1), Guardiola style: compact with midfield, drops off when an
# opponent has clean time in midfield. Replaces the offside trap for the sides that use it.
export (float) var pepLine = 0.0
# Without the ball, how hard the whole team falls back into its own box when attacked (0-1).
export (float) var boxDrop = 0.0
# Counter-press (0-1): for 6 seconds after losing the ball the nearest players swarm the carrier.
export (float) var counterPress = 0.0
# How many of the nearest players swarm the carrier while counter-pressing.
export (int) var counterPressers = 2
# Holding midfielder who screens centrally and never man-marks wide (player number, 0 = none).
export (int) var anchorId = 0
# Keeper comes out to sweep loose balls in his box in normal matches too (0-1).
export (float) var sweeperKeeper = 0.0
# How far open-play crosses carry in normal matches (1 = the game's usual cross, lower = shorter).
export (float) var crossPace = 1.0
# Comeback (0-1): the further behind, the harder the team presses, tackles and counters.
export (float) var comeback = 0.0
# Man-marking back line (0-1): whenever the other team has the ball, each defender picks up a man
# (not the carrier) and tracks him goal-side instead of holding a zonal spot.
export (float) var manMark = 0.0
# Left up front (around halfway) as the outlet while the rest track back.
export (String) var stayUp = ""
# Attacking corners and free kicks, everyone goes forward except this player.
export (String) var allUp = ""
# Defending a set piece against a side that sends everyone up, everyone comes back except him.
export (String) var setPieceOutlet = ""
# Once fallen back (boxDrop), everyone but the two on the ball stays inside the box.
export (float) var packBox = 0.0
# While packing the box, how many of the nearest midfielders/attackers go and press the ball.
export (int) var trackPressers = 2
# Jumps into a man-to-man trap when their man on the ball is out wide or facing his own goal.
export (float) var pressTrap = 0.0
# Defending a cross, every attacker in the box gets his own marker instead of everyone ball-watching.
export (float) var crossMark = 0.0
# Name of the player who takes every corner and free kick when he's on the pitch ("" = none).
export (String) var setPieceTaker = ""
# Possession style (0-1), Arsenal/Barcelona style: on the ball a midfield three holds a triangle
# around it, the carrier plays short safe passes to free team-mates and only goes forward, through
# or for goal when a clear opening appears. Tuned by the POSS_* constants in Scenes/Team.gd.
export (float) var possession = 0.0
# With the possession style on: how readily the side goes long instead, a through ball or a lob
# over the top for a forward on the last line with open grass behind it (0-1). 0 = never, the
# pure short-passing game (Barcelona, Man City). Above DIRECT_LOB (Scenes/Team.gd) it lobs when
# the ground lane is shut, and its poachers hold the last line on the ball as well. Real Madrid ~0.8.
export (float) var direct = 0.0


export var player0 = {
	"name": "P Smeckle", 
	"speed": 3, 
	"aggression": 5, 
	"agility": 4, 
	"shoot": 5, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player1 = {
	"name": "G Nebille", 
	"speed": 3, 
	"aggression": 7.5, 
	"agility": 4, 
	"shoot": 5, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player2 = {
	"name": "J Stim", 
	"speed": 3, 
	"aggression": 5, 
	"agility": 4, 
	"shoot": 5, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player3 = {
	"name": "B Bobson", 
	"speed": 3, 
	"aggression": 5, 
	"agility": 4, 
	"shoot": 5, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player4 = {
	"name": "E Cantina", 
	"speed": 3, 
	"aggression": 5, 
	"agility": 4, 
	"shoot": 5, 
	"smart": 8, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player5 = {
	"name": "M Hoos", 
	"speed": 3, 
	"aggression": 5, 
	"agility": 4, 
	"shoot": 7.5, 
	"smart": 9, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player6 = {
	"name": "M Newplayer", 
	"speed": 3, 
	"aggression": 5, 
	"shoot": 7.5, 
	"agility": 4, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player7 = {
	"name": "M Newplayer", 
	"speed": 3, 
	"aggression": 5, 
	"shoot": 7.5, 
	"agility": 4, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player8 = {
	"name": "M Newplayer", 
	"speed": 3, 
	"aggression": 5, 
	"shoot": 7.5, 
	"agility": 4, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player9 = {
	"name": "M Newplayer", 
	"speed": 3, 
	"aggression": 5, 
	"shoot": 7.5, 
	"agility": 4, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player10 = {
	"name": "M Newplayer", 
	"speed": 3, 
	"aggression": 5, 
	"shoot": 7.5, 
	"agility": 4, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}
export var player11 = {
	"name": "M Newplayer", 
	"speed": 3, 
	"aggression": 5, 
	"shoot": 7.5, 
	"agility": 4, 
	"smart": 10, 
	"curl": 5, 
	"skin": Color(1.0, 1.0, 1.0), 
	"hair": Color(1.0, 1.0, 1.0), 
	"hairtype": 0, 
	"facehair": 0
}

export var def = [Vector2(0.35, 0.82743), Vector2(0.592117, 0.834043), Vector2(0.468157, 0.663929), Vector2(0.25, 0.6), Vector2(0.7, 0.6), Vector2(0.470395, 0.786494)]
export var mid = [Vector2(0.3, 0.68), Vector2(0.65, 0.68), Vector2(0.56573, 0.545717), Vector2(0.25, 0.35), Vector2(0.7, 0.35), Vector2(0.384668, 0.545014)]
export var att = [Vector2(0.3, 0.46), Vector2(0.65, 0.5), Vector2(0.456011, 0.189642), Vector2(0.25, 0.16), Vector2(0.7, 0.15), Vector2(0.504884, 0.312707)]
export var cor = [Vector2(0.451, 0.258), Vector2(0.472, 0.456), Vector2(0.62, 0.165), Vector2(0.308, 0.155), Vector2(0.522, 0.138), Vector2(0.473, 0.15)]





# Stat scale of this file: 10 = the game's own numbers, 100 = EA FC 27 ratings (pace, shooting,
# passing for curl, dribbling for agility, reactions for smart, ...). FC ratings are turned into
# game numbers when a match loads, so the gameplay maths is unchanged.
export (float) var statScale = 10.0
# FC rating -> game number for outfield players, as [rating, game number] points with straight
# lines between. Fitted to the original game's own squads (pace about 2 to 8.5, averaging under 5),
# so an FC rated side moves at the original game's speed. Dividing by ten instead made a typical
# player quicker than nearly everyone the game was built around.
const FC_CURVES = {
	"speed": [[30, 1.5], [60, 3.2], [75, 5.0], [85, 6.4], [92, 7.6], [99, 8.8]],
	"shoot": [[20, 1.5], [50, 4.4], [70, 6.7], [85, 8.7], [94, 10.0]],
	"curl": [[40, 1.5], [55, 3.0], [70, 5.0], [80, 6.8], [88, 8.6], [94, 10.0]],
	"agility": [[45, 2.0], [60, 3.2], [75, 5.0], [85, 6.8], [93, 8.5], [99, 9.5]],
	"smart": [[50, 4.5], [65, 6.2], [75, 7.5], [85, 8.9], [94, 10.0]],
	"aggression": [[30, 2.0], [55, 4.0], [72, 5.8], [82, 7.5], [92, 9.5]],
	"strength": [[30, 3.0], [99, 9.9]],
	"aerial": [[50, 3.5], [70, 6.0], [80, 7.6], [92, 10.0]]}
# Keepers keep their own conversion: offset, factor, cap.
const FC_GK_MAP = {"speed": [3.09, 0.0576, 8.0], "shoot": [0.0, 0.1, 10.0], "curl": [-7.09, 0.1609, 10.0],
	"agility": [-6.09, 0.1852, 12.0], "smart": [-3.16, 0.1521, 12.0], "aggression": [0.0, 0.1, 10.0],
	"strength": [0.0, 0.1, 10.0], "aerial": [0.0, 0.1, 10.0]}
# Explosive acceleration (FC 27 Quick Step PlayStyle, "explosive": true in the squad file).
const EXPLOSIVE_PACE = 0.3
# Nobody in an FC rated squad gets past this, boosts included.
const FC_PACE_CAP = 9.0

static func _fcCurve(curve, v):
	if v <= curve[0][0]:
		return float(curve[0][1])
	for i in range(1, curve.size()):
		if v <= curve[i][0]:
			return range_lerp(v, curve[i - 1][0], curve[i][0], curve[i - 1][1], curve[i][1])
	return float(curve[curve.size() - 1][1])

# One squad entry in game numbers.
func gameStats(pp, keeper):
	if statScale <= 10.0 or typeof(pp) != TYPE_DICTIONARY:
		return pp
	var out = pp.duplicate()
	if keeper:
		for k in FC_GK_MAP:
			if out.has(k):
				var m = FC_GK_MAP[k]
				out[k] = clamp(m[0] + float(out[k]) * m[1], 1.0, m[2])
		return out
	# Pass accuracy (0 to 1) from the passing rating, with some of the player's reactions.
	out["passAcc"] = (float(pp.get("curl", 70.0)) * 0.6 + float(pp.get("smart", 70.0)) * 0.4) * 0.01 + 0.04
	for k in FC_CURVES:
		if out.has(k):
			out[k] = _fcCurve(FC_CURVES[k], float(out[k]))
	if out.get("explosive", false):
		out["speed"] = min(float(out["speed"]) + EXPLOSIVE_PACE, FC_PACE_CAP)
	# Everyone has the original game's body size; ratings decide duels, not oversized hitboxes.
	out.erase("hitbox")
	return out

# A copy of the whole team in game numbers (itself if it already is).
func toGameScale():
	if statScale <= 10.0:
		return self
	var c = duplicate()
	for i in range(12):
		c.set("player" + str(i), gameStats(get("player" + str(i)), i == 0))
	c.statScale = 10.0
	return c
