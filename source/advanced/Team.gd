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
# FC rating -> game number: [offset, factor, cap]. Pace: the fastest (96) is 11. The others are
# fitted so the squads keep the spread the game was tuned for.
const FC_MAP = {"speed": [0.0, 0.1, 10.0], "shoot": [-1.17, 0.1208, 10.0], "curl": [-7.74, 0.2095, 12.0],
	"agility": [-1.06, 0.1219, 11.0], "smart": [0.05, 0.1071, 11.0], "aggression": [-3.05, 0.1452, 11.0],
	"strength": [0.0, 0.1, 10.0], "aerial": [-8.17, 0.211, 11.5]}
const FC_GK_MAP = {"speed": [3.09, 0.0576, 8.0], "shoot": [0.0, 0.1, 10.0], "curl": [-7.09, 0.1609, 10.0],
	"agility": [-6.09, 0.1852, 12.0], "smart": [-3.16, 0.1521, 12.0], "aggression": [0.0, 0.1, 10.0],
	"strength": [0.0, 0.1, 10.0], "aerial": [0.0, 0.1, 10.0]}
# Explosive acceleration (FC 27 Quick Step PlayStyle, "explosive": true in the squad file):
# 1 extra pace in game numbers, on top of the conversion and past its cap.
const EXPLOSIVE_PACE = 0.3
# One-off pace exceptions, in game numbers, set after the conversion and past its cap of 11.
const PACE_OVERRIDES = {}

# One squad entry in game numbers.
func gameStats(pp, keeper):
	if statScale <= 10.0 or typeof(pp) != TYPE_DICTIONARY:
		return pp
	var out = pp.duplicate()
	var m = FC_GK_MAP if keeper else FC_MAP
	for k in m:
		if out.has(k):
			out[k] = clamp(m[k][0] + float(out[k]) * m[k][1], 1.0, m[k][2])
	# Pace is the FC 26 PAC rating over ten (Mbappe 97 = 9.7), like the original game's speeds, and
	# nobody goes past 10.
	if not keeper and out.get("explosive", false):
		out["speed"] = min(float(out["speed"]) + EXPLOSIVE_PACE, 10.0)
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
