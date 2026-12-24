
extends Spatial


var ball
var goal
var goalL
var goalR
var dGoal
var playDir
var Game
var zone
var activePlayers = Global.squad
var passDir
var myC = 0
var jflip = 1
var cud = 1
var clr = 0
var scorer
var wescored: bool

var players = []
var formation = []
var cformation = []
var goalkeeper
var p2b = []
var d2p2b = []
var closestToGoal = 1
var opponent = null
var pplayer = null
var cplayer = null
var closest = null
var posession = false
var momentum = false
export var shirtColor: Color
export var shirtColor2: Color
export var shirtColor3: Color
export var shortColor: Color
export var keeperColor: Color
export var skin1Color: Color
export var skin2Color: Color
export var numberColor: Color
export var hairColor1: Color
export var hairColor2: Color
export var hairColor3: Color
var tdata = null
var cpdata = null
var tictacs = 0.5
var approach = 0.5
var aggression = 0.5
export var kit: int
export var teamID: int
var vptex = null
var passto = null
var AIteam = true
# Player career: the AI runs the whole side except this one player, who you control (-1 = none).
var lockId = -1
# This side's last few players on the ball since the other side played it: who set a goal up.
var touches = []

var pp1 = Vector3.ZERO

var lastjx = 0.0
var lastjy = 0.0
var kotarget = Vector3.ZERO
var isCorner = false
# Seconds since the corner we are defending was taken.
var cornerAge = 0.0
const CORNER_OVER_AFTER = 6.0
const CORNER_OVER_DEPTH = 90.0
# The corner is over once the ball is well clear of our box or a few seconds have passed. Until this
# only a foul, an offside or a save ended it, so man marking stayed off long after the corner.
func _cornerTick(delta):
	if not isCorner or not Global.gameOn:
		cornerAge = 0.0
		return
	cornerAge += delta
	if cornerAge > CORNER_OVER_AFTER or abs(Global.ballpos.x - dGoal.x) > CORNER_OVER_DEPTH * Global.ps:
		isCorner = false

enum teamState{INTRO, LINEUP, KICKOFF, DEFEND, ATTACK, GOAL, CONCEDED, REPLAY, HALFTIME, ENDGAME, FOUL, FOULED, PENALTY, PEN, SHOOTOUT, PLAY}
var state
var stateFunc = {}

var ptarget = Vector3.ZERO
var space_state
var mymask

var throwTarget = null
var celeb = 0
var celebTarget = []

func _ready():
	
	
	state = teamState.LINEUP
	stateFunc[teamState.INTRO] = funcref(self, "noopState")
	stateFunc[teamState.KICKOFF] = funcref(self, "noopState")
	stateFunc[teamState.GOAL] = funcref(self, "noopState")
	stateFunc[teamState.CONCEDED] = funcref(self, "noopState")
	stateFunc[teamState.REPLAY] = funcref(self, "noopState")
	stateFunc[teamState.HALFTIME] = funcref(self, "noopState")
	stateFunc[teamState.ENDGAME] = funcref(self, "noopState")
	stateFunc[teamState.FOUL] = funcref(self, "noopState")
	stateFunc[teamState.FOULED] = funcref(self, "noopState")
	stateFunc[teamState.PENALTY] = funcref(self, "lineupState")
	stateFunc[teamState.PEN] = funcref(self, "lineupState")
	stateFunc[teamState.SHOOTOUT] = funcref(self, "shootoutState")
	
	stateFunc[teamState.LINEUP] = funcref(self, "lineupState")
	stateFunc[teamState.DEFEND] = funcref(self, "defendState")
	stateFunc[teamState.ATTACK] = funcref(self, "attackState")
	stateFunc[teamState.PLAY] = funcref(self, "playState")

	passDir = Vector3.ZERO
	
	
	space_state = get_world().direct_space_state
	


func loadPlayers():
	var dir = - 1.0
	if teamID > 1:
		dir = 1.0
	Global.setupWomens = false
	if (teamID == 1 and Global.isT1Womens) or (teamID == 2 and Global.isT2Womens):
		Global.setupWomens = true
	var k = preload("res://Scenes/Keeper.tscn").instance()
	k.name = "GoalKeeper"
	$Players.add_child(k)
	k.get_child(0).translation = Vector3(0.0, 0.0, 100 + dir * 7.0)
	for i in range(0, (Global.squad - 1) if Global.elevenMode else 12):
		var p = preload("res://Scenes/Player.tscn").instance()
		$Players.add_child(p)
		p.get_child(0).translation = Vector3(dir * 5.0, 0.0, 80.0 + i * 3.0)
		p.name = "Player" + str(i + 1)
	

func setupFormation():
	formation.clear()
	cformation.clear()
	tdata = Global.t1
	if (teamID != 1):
		tdata = Global.t2
	if (playDir == 1):
		
		formation.append(Vector2( - 110 * Global.ps, 0))
		for i in range(Global.squad - 1):
			formation.append(Vector2(range_lerp(tdata.def[i].y, 0, 1, 150 * Global.ps, - 150 * Global.ps), range_lerp(tdata.def[i].x, 0, 1, - 100 * Global.ps, 100 * Global.ps)))
		formation.append(Vector2( - 110 * Global.ps, 0))
		for i in range(Global.squad - 1):
			formation.append(Vector2(range_lerp(tdata.mid[i].y, 0, 1, 150 * Global.ps, - 150 * Global.ps), range_lerp(tdata.mid[i].x, 0, 1, - 100 * Global.ps, 100 * Global.ps)))
		formation.append(Vector2( - 110 * Global.ps, 0))
		for i in range(Global.squad - 1):
			formation.append(Vector2(range_lerp(tdata.att[i].y, 0, 1, 150 * Global.ps, - 150 * Global.ps), range_lerp(tdata.att[i].x, 0, 1, - 100 * Global.ps, 100 * Global.ps)))
		
	else:
		
		formation.append(Vector2(110 * Global.ps, 0))
		for i in range(Global.squad - 1):
			formation.append(Vector2(range_lerp(tdata.def[i].y, 0, 1, - 150 * Global.ps, 150 * Global.ps), range_lerp(tdata.def[i].x, 0, 1, 100 * Global.ps, - 100 * Global.ps)))
		formation.append(Vector2(110 * Global.ps, 0))
		for i in range(Global.squad - 1):
			formation.append(Vector2(range_lerp(tdata.mid[i].y, 0, 1, - 150 * Global.ps, 150 * Global.ps), range_lerp(tdata.mid[i].x, 0, 1, 100 * Global.ps, - 100 * Global.ps)))
		formation.append(Vector2(110 * Global.ps, 0))
		for i in range(Global.squad - 1):
			formation.append(Vector2(range_lerp(tdata.att[i].y, 0, 1, - 150 * Global.ps, 150 * Global.ps), range_lerp(tdata.att[i].x, 0, 1, 100 * Global.ps, - 100 * Global.ps)))
	# Corner and free-kick spots are looked up by player id, and id 0 is the keeper.
	cformation.append(Vector3.ZERO)
	for i in range(Global.squad - 1):
		cformation.append(Vector3(range_lerp(tdata.cor[i].y, 0, 1, - 150 * Global.ps, 150 * Global.ps), 0, range_lerp(tdata.cor[i].x, 0, 1, 100 * Global.ps, - 100 * Global.ps)))
		

const HUMAN_COURTOIS_NERF = 0.75
const SHARP_KEEPER_RATING = 8.5
const ELITE_KEEPER_RATING = 11.5
const ELITE_FINGER_REACH = 5.5
const LONG_KEEPERS = ["T Courtois"]
# A taller (or shorter) model; only players with a "height" entry differ from 1.
# --- Real-life looks ----------------------------------------------------------------------
# Real heights (cm) for well-known players, so Haaland and Courtois tower over Messi and Kante,
# and fixes to hair and beards where the squad files have them wrong. 181 cm is the base model.
const REAL_HEIGHTS = {
	"E Haaland": 195, "T Courtois": 200, "V van Dijk": 193, "Alisson": 193, "G Donnarumma": 196, "W Saliba": 192,
	"Gabriel": 190, "I Konate": 194, "R Dias": 187, "J Gvardiol": 185, "Rodri": 191, "J Bellingham": 186,
	"F Valverde": 182, "K Mbappe": 178, "Vini Jr": 176, "L Messi": 170, "L Yamal": 180, "Pedri": 174,
	"L Modric": 172, "M Salah": 175, "B Saka": 178, "P Foden": 171, "J Kimmich": 177, "J Musiala": 184,
	"F Wirtz": 177, "O Dembele": 178, "A Hakimi": 181, "Neymar Jr": 175, "C Ronaldo": 187, "M Odegaard": 178,
	"V Gyokeres": 187, "J Doku": 173, "K Kvaratskhelia": 183, "Raphinha": 176, "C Palmer": 185, "M Olise": 177,
	"J Kounde": 178, "P Cubarsi": 184, "F de Jong": 181, "J Oblak": 188, "A Griezmann": 176, "J Alvarez": 170,
	"H Kane": 188, "E Martinez": 195, "M Neuer": 193, "T Kroos": 183, "K De Bruyne": 181, "K Benzema": 185,
	"S Ramos": 184, "Marquinhos": 183, "N Kante": 168, "V Osimhen": 186, "R Lukaku": 191, "A Isak": 192,
	"Xavi": 170, "A Iniesta": 171, "S Busquets": 189, "G Pique": 194, "D Alves": 172, "D Villa": 175,
	"Casemiro": 185, "Ederson": 188, "M Caicedo": 178, "D Rice": 185, "M Zubimendi": 181, "T Alexander-Arnold": 180,
	"G Kobel": 194, "Y Sommer": 183, "K Navas": 185, "E Camavinga": 182, "A Tchouameni": 187, "E Militao": 186,
	"D Huijsen": 197, "R Varane": 191, "I Gundogan": 180, "R Leao": 188, "L Martinez": 174, "N Barella": 172,
	"H Calhanoglu": 178, "M Thuram": 192, "A Bastoni": 190, "Vitinha": 172, "J Neves": 174, "D Doue": 181,
	"B Barcola": 182, "W Pacho": 187, "D Upamecano": 186, "M Svilar": 189, "J Tah": 195, "H Ekitike": 190,
	"A Mac Allister": 176, "D Szoboszlai": 186, "R Gravenberch": 190, "C Romero": 185, "Rodrygo": 174, "D Carvajal": 173,
	"Marcelo": 174, "J Stones": 188, "R James": 180, "E Fernandez": 178, "N Jackson": 186, "M Cucurella": 172,
	"L Colwill": 187, "B Fernandes": 179, "A Onana": 190, "H Maguire": 194, "Antony": 174, "Isco": 176,
	"G Bale": 185, "Pepe": 188, "D Raya": 183, "J Timber": 179, "K Havertz": 193, "A Lookman": 174,
	"P Barrios": 180, "Koke": 176, "G Simeone": 180, "J Garcia": 180, "G Martin": 173, "A Gordon": 183,
	"Fermin": 180, "G Jesus": 175, "M Llorente": 184, "D Hancko": 188, "R Le Normand": 187, "N Mendes": 180,
	"Joao Neves": 174, "F Ruiz": 185, "G Ramos": 185, "Estevao": 176, "A Garnacho": 180, "M Kerkez": 180,
	"M Akanji": 187, "N Ake": 180, "S Guirassy": 187, "L Diaz": 180, "K Mainoo": 175, "M Cunha": 184,
	"B Mbeumo": 171, "B Sesko": 195,
}
const REAL_LOOKS = {
	"E Haaland": {"hairtype": 4, "hair": Color(0.88, 0.75, 0.45, 1), "facehair": 0},
	"L Messi": {"hairtype": 1, "facehair": 2, "hair": Color(0.22, 0.14, 0.08, 1)},
	"T Courtois": {"hairtype": 1},
	"K De Bruyne": {"hairtype": 2, "hair": Color(0.82, 0.5, 0.24, 1)},
	"C Ronaldo": {"hairtype": 1, "hair": Color(0.12, 0.08, 0.05, 1), "facehair": 0},
	"Vini Jr": {"hairtype": 3, "hair": Color(0.06, 0.04, 0.03, 1)},
	"L Modric": {"hairtype": 4, "hair": Color(0.74, 0.58, 0.36, 1)},
	"A Griezmann": {"hairtype": 2, "hair": Color(0.55, 0.4, 0.25, 1)},
	"J Bellingham": {"hairtype": 1, "facehair": 0},
	"S Ramos": {"hairtype": 1, "facehair": 2},
	"M Salah": {"hairtype": 3, "facehair": 2},
	"Neymar Jr": {"hairtype": 2, "facehair": 1},
	"V van Dijk": {"hairtype": 1, "facehair": 2},
}

func _realLooks(pp):
	if typeof(pp) != TYPE_DICTIONARY:
		return pp
	var nm = pp.get("name", "")
	if not REAL_HEIGHTS.has(nm) and not REAL_LOOKS.has(nm):
		return pp
	var out = pp.duplicate()
	if REAL_HEIGHTS.has(nm) and not pp.has("height"):
		out["height"] = clamp(1.0 + (REAL_HEIGHTS[nm] - 181.0) / 181.0 * 1.2, 0.9, 1.15)
	if REAL_LOOKS.has(nm):
		for k in REAL_LOOKS[nm]:
			out[k] = REAL_LOOKS[nm][k]
	return out

func _setHeight(p, h):
	var mesh = p.get_node_or_null("PlayerMesh")
	if mesh == null:
		return
	if not mesh.has_meta("baseScale"):
		mesh.set_meta("baseScale", mesh.scale)
	var wide = 1.0 + (h - 1.0) * 0.4
	mesh.scale = mesh.get_meta("baseScale") * Vector3(wide, h, wide)

# FC stamina ratings by player name, from the FC data in the curated squads (Teams/5 and 6).
# Squads without their own stamina numbers (the other leagues, national teams, 9v9) use these,
# so Bellingham is a 93 engine whichever team or mode he turns up in.
const FC_STAMINA = {
	"A Andrade": 85, "A Baena": 78, "A Bardakci": 82, "A Bastoni": 81, "A Brown": 79, "A Bulatovic": 58,
	"A Buongiorno": 78, "A Costa": 88, "A Davies": 79, "A Diao": 74, "A Ezzalzouli": 70, "A Garnacho": 77,
	"A Gordon": 87, "A Grimaldo": 91, "A Guler": 70, "A Hadj Moussa": 69, "A Haidara": 76, "A Hakimi": 95,
	"A Helmersen": 68, "A Isak": 82, "A Karazor": 81, "A Koita": 76, "A Lookman": 73, "A Mac Allister": 87,
	"A Moleiro": 76, "A Nusa": 73, "A Obispo": 69, "A Onana": 76, "A Ouedraogo": 57, "A Pavlovic": 77,
	"A Perez": 66, "A Schopf": 84, "A Semenyo": 84, "A Sima": 72, "A Stiller": 80, "A Tchouameni": 83,
	"A Ueda": 72, "A Varela": 84, "Alexsandro": 72, "Antony": 75, "B Andre": 90, "B Barcola": 74,
	"B Cristante": 89, "B El Khannouss": 71, "B Fernandes": 95, "B Gilmour": 66, "B Gruda": 66,
	"B Guimaraes": 90, "B Kamara": 81, "B Mbeumo": 85, "B Mechele": 80, "B Saka": 86, "B Sesko": 84,
	"B Varga": 69, "B Yilmaz": 93, "Bruno Fernandes": 95, "C Baleba": 81, "C Baumgartner": 75, "C Forbs": 65,
	"C Fuhrich": 75, "C Hernandez": 80, "C Lang": 63, "C Lukeba": 65, "C Nkunku": 65,
	"C Palmer": 83, "C Romero": 69, "C Verdonk": 67, "Casemiro": 78, "D Bakwa": 74, "D Ceballos": 76,
	"D Dalot": 81, "D Doue": 80, "D Frattesi": 80, "D Hancko": 74, "D Jurasek": 75, "D Kryskiv": 69,
	"D Llorente": 65, "D Malen": 69, "D Man": 73, "D Moses": 67, "D Neres": 69, "D Raum": 89, "D Rice": 92,
	"D Sanchez": 84, "D Svensson": 89, "D Szoboszlai": 89, "D Undav": 70, "D Upamecano": 73, "D Vida": 72,
	"D Zima": 71, "E Anderson": 86, "E Botheim": 73, "E Buendia": 60, "E Camavinga": 84, "E Demirovic": 80,
	"E Fernandez": 85, "E Haaland": 76, "E Mbappe": 67, "E Ndicka": 83, "E Nwaneri": 66, "E Quaresma": 69,
	"Eguinaldo": 62, "Estevao": 67, "F Anguissa": 89, "F Bjorkan": 91, "F Dimarco": 84, "F Flecker": 85,
	"F Ioannidis": 75, "F Kostic": 78, "F Moura": 81, "F Nmecha": 78, "F Potts": 78, "F Ruiz": 84,
	"F Silva": 83, "F Sotoca": 82, "F Thauvin": 74, "F Torres": 72, "F Valverde": 93, "F Wirtz": 87,
	"F de Jong": 87, "Fermin": 71, "G Bello": 83, "G Borges": 54, "G Catamo": 79, "G Di Lorenzo": 90,
	"G Inacio": 82, "G Jesus": 66, "G Lo Celso": 67, "G Mancini": 84, "G Martin": 61, "G Mikautadze": 76,
	"G Moreno": 76, "G Read": 78, "G Sara": 81, "G Simeone": 84, "G Til": 78, "G Veiga": 71, "Gabriel": 71,
	"Gavi": 86, "H Aleesami": 75, "H Bellerin": 71, "H Calhanoglu": 81, "H Ekitike": 86, "H Evjen": 90,
	"H Haraldsson": 85, "H Heggheim": 77, "H Kane": 76, "H Maguire": 66, "H Moukoudi": 76, "H Vanaken": 91,
	"H Vetlesen": 89, "I Azarovi": 71, "I Fresneda": 80, "I Gundogan": 67, "I Konate": 75, "I Maatsen": 74,
	"I Ogbu": 71, "I Perisic": 76, "I Schranz": 78, "I Yuksek": 85, "Isco": 67, "J Alvarez": 85,
	"J Bakayoko": 70, "J Bednarek": 65, "J Bell": 88, "J Bellingham": 94, "J Bos": 84, "J Chabot": 72,
	"J Doku": 63, "J Foyth": 68, "J Frimpong": 85, "J Gradit": 77, "J Gvardiol": 81, "J Hauge": 79,
	"J Jacquet": 64, "J Kimmich": 92, "J Kiwior": 68, "J Kounde": 87, "J Leweling": 73, "J McGinn": 92,
	"J Moder": 79, "J Musiala": 73, "J Neves": 92, "J Ordonez": 72, "J Pedro": 75, "J Ramon": 62,
	"J Rodriguez": 56, "J Ryerson": 83, "J Schouten": 71, "J Seys": 73, "J Simoes": 75, "J Spileers": 73,
	"J St Juste": 68, "J Stones": 53, "J Tah": 76, "J Timber": 79, "J Todibo": 54, "J Veerman": 75,
	"J Virgili": 66, "Joao Mario": 68, "Jobe Bellingham": 84, "K Akturkoglu": 86, "K Askildsen": 75,
	"K De Bruyne": 66, "K Elias": 64, "K Haugen": 84, "K Havertz": 85, "K Kairinen": 80, "K Kvaratskhelia": 83,
	"K Laimer": 79, "K Mainoo": 74, "K Mbappe": 83, "Koke": 83, "L Colwill": 77, "L Costa": 75,
	"L Da Cunha": 75, "L Delap": 70, "L Diaz": 87, "L Geertruida": 76, "L Goretzka": 69, "L Jaquez": 59,
	"L Jovic": 57, "L Majer": 84, "L Martinez": 86, "L Modric": 75, "L Pellegrini": 77, "L Provod": 85,
	"L Rota": 84, "L Sane": 74, "L Shaw": 51, "L Suarez": 79, "L Torreira": 92, "L Traore": 61, "L Valente": 78,
	"L Yamal": 73, "L Yoro": 69, "M Akanji": 71, "M Araujo": 78, "M Asensio": 64, "M Baturina": 76,
	"M Beier": 82, "M Bogarde": 75, "M Caicedo": 90, "M Cash": 86, "M Chytil": 74, "M Cuisance": 86,
	"M Cunha": 82, "M Gomes": 66, "M Greenwood": 78, "M Guehi": 73, "M Guendouzi": 90, "M Kean": 82,
	"M Kempf": 80, "M Kerkez": 90, "M Lemina": 83, "M Llorente": 92, "M Mittelstadt": 84,
	"M Odegaard": 88, "M Olise": 85, "M Perrone": 77, "M Roca": 75, "M Rogers": 83, "M Sabitzer": 78,
	"M Sadilek": 86, "M Skriniar": 68, "M Soule": 86, "M Suleiman": 75, "M Thuram": 83, "M Usor": 76,
	"M Zubimendi": 85, "Marquinhos": 79, "N Ake": 64, "N Barella": 89, "N Bentaleb": 64, "N D'Agostino": 85,
	"N Jackson": 81, "N Kante": 89, "N Kanté": 90, "N Lang": 78, "N Madueke": 75, "N Mendes": 83,
	"N Molina": 85, "N OReilly": 72, "N Paz": 75, "N Pepe": 69, "N Seiwald": 81, "N Semedo": 78,
	"N Tresoldi": 80, "Natan": 73, "O Bjortuft": 76, "O Blomberg": 79, "O Brynhildsen": 82, "O Dembele": 76,
	"O Edouard": 61, "O Giroud": 61, "O Ocheretko": 66, "O Zubkov": 70, "P Barrios": 85, "P Berg": 92,
	"P Christiansen": 76, "P Cubarsi": 68, "P Dybala": 76, "P Esposito": 65, "P Foden": 83, "P Fornals": 81,
	"P Gueye": 80, "P Neto": 73, "P Torres": 71, "P Wanner": 73, "P Zielinski": 65, "Pedri": 90, "Pedrinho": 60,
	"Pedro Henrique": 76, "Pepe": 73, "R Aguilar": 88, "R Baku": 76, "R Cherki": 68, "R Dias": 71,
	"R Gravenberch": 85, "R Hojlund": 70, "R Ibrahim": 57, "R James": 67, "R Le Normand": 70, "R Leao": 75,
	"R Ljubicic": 83, "R Lukaku": 74, "R Marin": 66, "R Nelson": 64, "R Pepi": 77, "R Perraud": 81,
	"R Veiga": 80, "R Vermant": 73, "R Zalazar": 84, "R van Bommel": 65, "Raphinha": 91, "Rodri": 91,
	"Rodrygo": 81, "S Adeniran": 63, "S Andersen": 76, "S Beukema": 79, "S Bjorshol": 76, "S Castro": 60,
	"S Chaloupek": 65, "S Comesana": 75, "S Dest": 76, "S Fet": 87, "S Gimenez": 64, "S Gnabry": 66,
	"S Guirassy": 84, "S Horvath": 83, "S Kalajdzic": 41, "S Kozlovsky": 77, "S Lobotka": 88, "S McTominay": 92,
	"S Ricci": 84, "S Steijn": 89, "Samu": 74, "T Alexander-Arnold": 89, "T Beelen": 69, "T Buchanan": 73,
	"T Chalobah": 67, "T Harwood-Bellis": 74, "T Hazard": 76, "T Holes": 77, "T Kroos": 72, "T Puchacz": 85,
	"T Santos": 72, "T Tomas": 80, "T Watanabe": 74, "U Saltnes": 88, "V Berisha": 80, "V Bondar": 76,
	"V Froholdt": 80, "V Gyokeres": 93, "V Osimhen": 81, "V Vevatne": 81, "V van Dijk": 75, "Vini Jr": 84,
	"Vitinha": 87, "W Anton": 79, "W Fofana": 67, "W Gomes": 58, "W Orban": 74, "W Pacho": 78, "W Saliba": 72,
	"W Singo": 79, "Wesley": 78, "Y Diomande": 78, "Y Tielemans": 87, "Z Debast": 81, "Z Tripic": 86
}

func setPlayerParams( var p, var i):
	# Remember which squad entry this player came from (subs reorder the players array).
	p.set_meta("squadSlot", i)
	
	var pp = tdata.player0
	match i:
		1:
			pp = tdata.player1
		2:
			pp = tdata.player2
		3:
			pp = tdata.player3
		4:
			pp = tdata.player4
		5:
			pp = tdata.player5
		6:
			pp = tdata.player6
		7:
			pp = tdata.player7
		8:
			pp = tdata.player8
		9:
			pp = tdata.player9
		10:
			pp = tdata.player10
		11:
			pp = tdata.player11
	
	# FC 27 rated squads (out of 100) are turned into game numbers here.
	if tdata.get("statScale") != null and tdata.statScale > 10.0:
		pp = tdata.gameStats(pp, i == 0)
	# Your own Courtois is a touch more human (still excellent); against you he's at full strength.
	if i == 0 and not AIteam and typeof(pp) == TYPE_DICTIONARY and pp.get("name", "") == "T Courtois":
		pp = pp.duplicate()
		pp["agility"] = float(pp["agility"]) - HUMAN_COURTOIS_NERF
		pp["smart"] = float(pp["smart"]) - HUMAN_COURTOIS_NERF
	var lev = Global.config.get_value("game", "skillLevel")
	lev = floor(lerp(30, 4, lev))
	
	var sma = lev + tdata["level"]
	# Keepers read the ball by their own rating (FC 27 positioning and handling).
	p.pSmart = sma + (10 - pp["smart"]) * 2
	p.dSmart = 0.016 * p.pSmart
	p.pTSmart = p.pSmart
	# Top speed rating 10 (the original game's scale), whatever the squad file says.
	var spd = min(float(pp["speed"]), 10.0)
	p.pSpeed = 23 + spd * 0.6
	p.pBurst = p.pSpeed + lerp(12, 14, spd * 0.1)
	p.dBurst = p.pBurst
	p.pDSpeed = p.pSpeed - 2.0
	p.pOSpeed = p.pSpeed
	p.pAggression = pp["aggression"] * 0.1
	p.pAgility = pp["agility"] * 0.8
	p.pAcc = spd * 0.1
	p.pShoot = pp["shoot"] * 0.1
	p.pCurl = pp["curl"] * 0.1
	# Pass accuracy: FC rated squads only (Team.gd gameStats).
	p.set("pPass", clamp(float(pp["passAcc"]), 0.3, 1.1) if pp.has("passAcc") else null)
	p.set("pStrength", pp.get("strength", 5.0) * 0.1)
	p.set("pAerial", pp.get("aerial", 5.0) * 0.1)
	p.set("pBlock", pp.get("block", 0.0))
	# Aerial ratings always count in 11v11; in the normal game only for players who have one.
	p.set("aerialRated", Global.elevenMode or pp.has("aerial"))
	p.set("blockRated", Global.elevenMode or pp.has("block"))
	# hitbox: a bigger body for blocking shots and a bigger reach for headers (1 = normal).
	var hitbox = pp.get("hitbox", 1.0)
	if p.get("myHeadArea") != null:
		var reach = lerp(0.8, 1.3, pp.get("aerial", 5.0) * 0.1) if p.get("aerialRated") else 1.0
		p.myHeadArea.scale = Vector3.ONE * reach * hitbox
	if p.has_node("BallCollider/CollisionShape"):
		p.get_node("BallCollider/CollisionShape").scale = Vector3.ONE * hitbox
	pp = _realLooks(pp)
	_setHeight(p, pp.get("height", 1.0))
	p.set("pLongShot", pp.get("longShot", 0.0))
	p.set("pCloseRange", pp.get("closeRange", 0.0))
	p.set("pPressRes", pp.get("pressRes", 0.0))
	p.set("pBallWin", pp.get("ballWin", 0.0))
	# FC stamina and tackling (defending) ratings, 0 to 1.
	p.set("pStamina", float(pp.get("stamina", FC_STAMINA.get(str(pp.get("name", "")), 70.0))) * 0.01)
	p.set("pTackle", float(pp.get("tackle", 60.0)) * 0.01)
	if Global.elevenMode and p.get("myTrapArea") != null:
		p.myTrapArea.scale = Vector3.ONE * lerp(1.0, 1.4, pp.get("ballWin", 0.0))
	cpdata = pp
	
	if i == 0:
		p.pAgg = p.pAggression * 0.6
		# Keeper class from agility and smart (8.5 and below = 0, 10 = 0.75, Raya 10.5 = 1, Neuer 12 = 1.75): top keepers come
		# out further and quicker to narrow the angle (AIKeeper.moveKeeper).
		p.set_meta("rushClass", clamp((float(pp["agility"]) + float(pp["smart"])) * 0.5 - 8.5, 0.0, 3.5) * 0.5)
		# Rating behind his reaction time (AIKeeper._reactTime).
		p.set_meta("keeperRating", (float(pp["agility"]) + float(pp["smart"])) * 0.5)
		# Keepers rated above 8.5 (agility and smart) track the ball sharply: quicker footwork
		# and dives that stop right on the ball's line (AIKeeper.seek, Keeper.gd).
		p.set_meta("sharpKeeper", (float(pp["agility"]) + float(pp["smart"])) * 0.5 > SHARP_KEEPER_RATING)
		# The very best (Neuer) also get a fingertip save on anything within arm's reach (Keeper.gd).
		p.set_meta("eliteKeeper", (float(pp["agility"]) + float(pp["smart"])) * 0.5 >= ELITE_KEEPER_RATING)
		# Fingertip reach (Keeper.gd): good keepers save anything that comes this close to their
		# body; the best by far for Neuer. Keepers rated 8.5 or below have none.
		var kr = (float(pp["agility"]) + float(pp["smart"])) * 0.5
		var reachF = 0.0
		if kr >= ELITE_KEEPER_RATING:
			reachF = ELITE_FINGER_REACH
		elif kr > SHARP_KEEPER_RATING:
			reachF = lerp(2.0, 3.5, min(p.get_meta("rushClass"), 1.0))
		p.set_meta("fingerReach", reachF)
		# Keepers who always go long: every goal kick, catch and ball at his feet is a lofted kick.
		p.set_meta("longKeeper", str(pp.get("name", "")) in LONG_KEEPERS)
		# Top keepers dive faster too (Keeper.gd caps a dive at pDiveSpeed).
		p.set_meta("diveFast", 1.0 + 0.25 * p.get_meta("rushClass"))
		p.pDiveSpeed = 30.0 * p.get_meta("diveFast")
		# Save reach: the keeper's save box (AreaTest on his spine) a little bigger for everyone,
		# more for top keepers.
		var saveBox = p.find_node("AreaTest", true, false)
		if saveBox != null:
			var reach = 1.4 + 0.12 * p.get_meta("rushClass")
			# Longer along his body (the box's x axis runs up the spine), so a full-stretch dive
			# reaches further into the top corners: Neuer about +50%.
			saveBox.scale = Vector3(reach + 0.15 * p.get_meta("rushClass"), reach, reach)
		var klev = Global.config.get_value("game", "skillLevel")
		# Dive acceleration: difficulty sets the level, the keeper's rating moves it 20% either way
		# (about 7 = slowest, 12 = quickest), so a poor keeper is beaten where a top one gets there.
		var rn = clamp((kr - 7.0) / 5.0, 0.0, 1.0)
		p.pDiveAgile = lerp(1.25, 3, klev) * lerp(0.8, 1.2, rn)
		
		
		
		
		
		
		
		
		
	p2b.append(Vector3.ZERO)
	d2p2b.append(1.0)
func setTeamParams():
	var lev = Global.config.get_value("game", "skillLevel")
	lev = lerp(1.5, 0.0, lev)
	var ait = 1.0 + lev
	match tdata["level"]:
		1:
			ait = 1.5 + lev
		2:
			ait = 1.75 + lev
		3:
			ait = 2.0 + lev * 2.0
	if not AIteam:
		ait = 0.16
	$AITimer.wait_time = ait
	
	if teamID == 1:
		
		mymask = 4096
	else:
		
		mymask = 2048
func checkControllers():
	if Global.camrot:
		cud = 0
		clr = 1
		jflip = - 1
	else:
		cud = 1
		clr = 0
		jflip = 1
func _initializeTeam(human):
	
	
	var i = 0
	var c = 0
	setupFormation()
	AIteam = not human
	var off = - 10
	if AIteam:
		off = 10
	
	
	loadPlayers()
	
	if (teamID == 2) and (Global.p1human) and (Global.p2human):
		c = 1
	
	for N in $Players.get_children():
		var NB = N.get_child(0)
		
		setNames()
		
		N.teamID = teamID
		NB.ball = ball
		NB.myTeam = self
		
		
		
		NB.connect("posession", self, "_onPosession")
		NB.myID = i
		
		if teamID == 2 and i > 0:
			
			NB.set_collision_layer_bit(11, false)
			NB.set_collision_layer_bit(12, true)
			NB.set_collision_mask_bit(9, true)
			NB.set_collision_mask_bit(10, false)
		
			NB.TA.set_collision_layer_bit(9, false)
			NB.TA.set_collision_layer_bit(10, true)
			NB.TA.set_collision_mask_bit(11, true)
			NB.TA.set_collision_mask_bit(12, false)
			NB.AI.rayc.set_collision_mask_bit(12, true)
	
			
	
		elif teamID == 1 and i > 0:
			
			NB.set_collision_layer_bit(11, true)
			NB.set_collision_layer_bit(12, false)
			NB.set_collision_mask_bit(9, false)
			NB.set_collision_mask_bit(10, true)
		
			NB.TA.set_collision_layer_bit(9, true)
			NB.TA.set_collision_layer_bit(10, false)
			NB.TA.set_collision_mask_bit(11, false)
			NB.TA.set_collision_mask_bit(12, true)
			NB.AI.rayc.set_collision_mask_bit(11, true)
	
			
		
		setPlayerParams(NB, i)
		
		N.connect("hudpos", Global.game.hud, "_updateMap")
		if i == 0:
			N.setColors(keeperColor, keeperColor, cpdata.skin)
			NB.AI.flip = playDir
			NB.AI.AIKeeper = not human
		else:
			N.setColors(shirtColor, shirtColor2, shirtColor3, shortColor, cpdata.skin, numberColor, kit, cpdata.hair, cpdata.hairtype, cpdata.facehair)
		
		NB.AI._initialize(self, goal, goalL, goalR, dGoal)
		NB.aiFrame = i
		
	
		players.append(NB)
		
	
		if i < Global.squad:
			
			
			NB.AI.target = NB.translation
			NB.AI.atarget = NB.translation
			NB.set_process(true)
			NB.AI.setTarget(Vector3(formation[i].x, 0, formation[i].y))
			NB.AI._kickoff()
		else:
			NB.AI._setBenched(i)
			NB.set_process(false)
			NB.set_physics_process(false)
	
		NB.myC = c
		N.game = Global.game
		if c > 0:
			NB._initP2Controls()
		i += 1
	
	myC = c
	setTeamParams()
	goalkeeper = players[0]
	checkControllers()
	state = teamState.LINEUP
func setNames():
	
	
	
	





	
	
	pass
	
func _introTeam( var mul):
	
	var ppos = - 6
	for NB in players:
		NB.AI.setTarget(Vector3(ppos * mul, 0, 20))
		ppos -= 6
		
func _resetTeam(_AI, ourKick):
	
	zone = 2
	setupFormation()
	activePlayers = Global.squad
	var i = 0
	Global.teamsReady[teamID - 1] = false
	for NB in players:
		NB.myGoal = goal
		NB.dGoal = dGoal
		NB.myGoalL = goalL
		NB.myGoalR = goalR
		
		NB.AI.setTarget(_kickoffSpot(i))
		NB.AI._kickoff()
		if (i == 0):
			NB.AI.flip = playDir
		NB.AI._initialize(self, goal, goalL, goalR, dGoal)
		i += 1
	if (ourKick):
		if players[5].carded < 2:
			Game.kickTaker = players[5]
		else:
			Game.kickTaker = _closestPToBall()
		Game.kickTaker.AI.setTarget(Vector3.ZERO - dGoal * 0.04)
		
	state = teamState.LINEUP
	$AITimer.start()
func _lineup( var ourKick):
	Global.teamsReady[teamID - 1] = false
	var i = 0
	var spots = []
	for NB in players:
		
		var spot = _kickoffSpot(i)
		# Players whose spots are pulled back to the same place (e.g. a striker and an attacking
		# midfielder both held 30 behind halfway) are spread out sideways instead of stacked.
		if i > 0 and i < Global.squad:
			var tries = 0
			while tries < 6 and _kickoffClash(spot, spots):
				spot.z += KICKOFF_SPREAD * (1.0 if tries % 2 == 0 else - 2.0) * (1.0 if spot.z <= 0.0 else - 1.0)
				tries += 1
			spots.append(spot)
		NB.AI.setTarget(spot)
		NB.AI._kickoff()
		i += 1
	if (ourKick):
		players[5].AI.setTarget(Vector3.ZERO - dGoal * 0.04)
		Game.kickTaker = players[5]
		if Game.kickTaker.carded > 1:
			Game.kickTaker = _closestPToBall()
	state = teamState.LINEUP
	$AITimer.start()
# Kick-off spots: the side's midfield shape spread through its own half, so defence, midfield and
# attack are separate lines. (It used to be the defending shape with anyone too far up held 30 behind
# halfway, which put a high-defending side like Arsenal all in one flat line.)
const KICKOFF_FRONT = 32.0
const KICKOFF_BACK = 92.0

func _kickoffSpot(i):
	if i == 0 or i >= Global.squad:
		return Vector3( - playDir * max(abs(formation[i].x), 30.0 * Global.ps), 0, formation[i].y)
	var top = 1e9
	var low = - 1e9
	for k in range(Global.squad - 1):
		top = min(top, tdata.mid[k].y)
		low = max(low, tdata.mid[k].y)
	var back = (tdata.mid[i - 1].y - top) / max(low - top, 0.01)
	return Vector3( - playDir * lerp(KICKOFF_FRONT, KICKOFF_BACK, back) * Global.ps, 0, formation[i + Global.squad].y)

const KICKOFF_SPREAD = 12.0
func _kickoffClash(spot, spots):
	for o in spots:
		if Vector2(o.x - spot.x, o.z - spot.z).length() < 8.0 * Global.ps:
			return true
	return false

func _goGameAttack( var t):
	
	state = teamState.ATTACK
	players[0].AI._defend()
	for i in range(1, Global.squad):
		if players[i] != passto:
			players[i].AI._forceAttack()
		players[i]._shush()
	
	if passto:
		cplayer = passto
		if not AIteam:
			cplayer._controlMe()
	else:
		cplayer = _closestPToP(t)
		if cplayer:
			if not AIteam:
				cplayer._controlMe()
			else:
				cplayer.AI._receivePass(Global.ballpos, passDir, 0)
		
func _goGameDefend():
	state = teamState.DEFEND
	players[0].AI._defend()
	for i in range(1, Global.squad):
		if not players[i].AI._marking():
			players[i].AI._forceDefend()
		players[i]._shush()
	
	
	
	if AIteam:
		cplayer = _closestDPToBall()
		closest = cplayer
		cplayer.AI._press()
	
func _passTo( var p):
	
	
	if p:
		passto = p
	
# Passes stay this far inside the lines, unless the receiver is already out there.
const PASS_LINE_MARGIN = 22.0
const PASS_LINE_CLOSEST = 5.0

func _safePassSpot(spot, mate):
	var lineX = 140.0 * Global.ps
	var lineZ = 90.0 * Global.ps
	var limitX = lineX - PASS_LINE_MARGIN
	var limitZ = lineZ - PASS_LINE_MARGIN
	if mate != null:
		limitX = max(limitX, min(abs(mate.translation.x), lineX - PASS_LINE_CLOSEST))
		limitZ = max(limitZ, min(abs(mate.translation.z), lineZ - PASS_LINE_CLOSEST))
	spot.x = clamp(spot.x, - limitX, limitX)
	spot.z = clamp(spot.z, - limitZ, limitZ)
	return spot

func _findPass(pos, lookD, id):
	var diff
	var candidate = null
	var res = lookD
	var best = 1000000
	var dopass = false
	var tol = 0.05
	var dl = 0
	var dd = 0
	
	for i in range(1, Global.squad):
		if i != id:
			diff = ((players[i].translation) + (players[i].velocity * players[i].dSmart)) - Global.ballpos
			var score = diff.normalized().dot(lookD.normalized())
			if players[i].carded > 1:
				score = - 1000
			if i == 0:
				dl = score
			if score > dl:
				candidate = players[i]
				res = diff
				dl = score
				dd = diff.length_squared()
				best = dd
			elif abs(score - dl) < tol:
				dd = diff.length_squared()
				if dd < best:
					candidate = players[i]
					res = diff
					dl = score
					best = dd
	if _starOpen(id):
		candidate = players[lockId]
		res = candidate.translation + candidate.velocity * candidate.dSmart - Global.ballpos
	if (candidate):
		
		passDir = res
		if Global.elevenMode:
			passDir = _safePassSpot(Global.ballpos + res, candidate) - Global.ballpos
		
		passDir.y = 0
		
		
		
		
		
		
		pplayer = candidate
		dopass = true
		if candidate.myID > 0:
			candidate.AI._receivePass(pos, passDir, 0)
		opponent.pressTarget(candidate, false)
		passto = candidate
		
			
		
		
	
	return dopass
	
	
func _findThruPass(pos, lookD, _id):
	var diff
	var candidate = null
	
	var best = 1000
	var dopass = false
	var dl = 0
	var runners = []
	
	# Onside runners within ~57 degrees of the held direction; if nobody's there (a
	# touchline player like Marcelo), look again in a much wider angle.
	for cone in [0.55, 0.15]:
		for i in range(1, Global.squad):
			diff = (players[i].translation) + ((players[i].velocity).normalized() * 1.0) - Global.ballpos
		
		
			var score = diff.normalized().dot(lookD.normalized())
		
			if _isOffsidePosition(players[i]):
				score = - 1000
			if score > cone and (players[i].myID != _id) and players[i].carded < 2:
				runners.append(players[i])
	
		if runners.size() > 0:
			break
	# Of the runners that way, pick the one whose best spot (see _thruSpot) is safest and gains
	# the most; the nearer runner wins ties.
	var bestScore = - 100000.0
	var bestSpot = Vector3.ZERO
	thruDeep = false
	for r in runners:
		var res = _thruSpot(r)
		var sc = res[1] - (r.translation - Global.ballpos).length() * 0.05
		if sc > bestScore:
			bestScore = sc
			bestSpot = res[0]
			thruDeep = res[2]
			candidate = r
	
	if (candidate):
		
		var passPos = bestSpot
		if Global.elevenMode:
			passPos = _safePassSpot(passPos, candidate)
		passDir = passPos - Global.ballpos
		
		
		var nohit = true
		if nohit:
			pplayer = candidate
			dopass = true
		
			# The receiver is told where the ball is going (unless he is the one you control).
			if AIteam or candidate != cplayer:
				candidate.AI._receivePass(pos, passDir, 2)
			opponent.pressTarget(candidate, false)
			passto = candidate
		else:
			
			dopass = false
	
	return dopass
# --- Smart through balls ---------------------------------------------------------------
# Spots ahead of the runner (along his run, bent towards goal) are tried from far to near. A spot
# is safe when no defender can get to the ball's path before the ball does and the runner gets
# to the spot before any defender. Best: the safe spot gaining the most ground; if none is safe,
# the least risky one (usually nearer his feet). Returns [spot, score].
# Up to 24 ahead: with open space the ball is played deeper (and harder) so he runs onto it in a
# more dangerous place, as long as he still gets there before every defender and the keeper.
const THRU_LEADS = [24.0, 18.0, 13.0, 8.0, 4.0, 0.0]
# Into open space behind the line: a forward (vertical) ball can be hit much further ahead, so the
# runner sprints onto it, but only if no defender or the keeper can get there first.
const THRU_LEADS_DEEP = [56.0, 48.0, 40.0, 32.0]
const VERTICAL_DOT = 0.8     # how straight towards the goal end the pass must go (1 = dead straight)
const THRU_SIDES = [0.0, - 6.0, 6.0]
const FLANK_WIDE = 38.0     # a runner this far out is on the flank
const RUN_SPEED = 30.0       # a runner's sprint speed in units a second
const DEF_SPEED = 34.0
const DEF_REACH = 3.0        # a defender's legs reach this far
const DEF_REACT = 0.1        # seconds before a defender moves for the ball
const RUN_MARGIN = 0.25      # the runner must win the race to the spot by this much
const DEEP_MARGIN = 0.4      # and by this much more for the deepest balls
const CROWD_RADIUS = 18.0
const CROWD_COUNT = 2
func _thruSpot(r):
	var ahead = r.velocity
	ahead.y = 0.0
	var toGoal = goal - r.translation
	toGoal.y = 0.0
	if ahead.length() < 3.0:
		ahead = toGoal
	# Mostly towards goal, only partly along his run, so he runs forward onto it, not out wide.
	ahead = (ahead.normalized() * 0.5 + toGoal.normalized()).normalized()
	var side = ahead.cross(Vector3.UP)
	var best = r.translation
	var bestScore = - 100000.0
	var bestDeep = false
	# Crowded around him (2+ defenders close by): no ball into space, just a normal pass to him.
	var crowd = 0
	for o in opponent.players:
		if o.carded < 2 and Vector2(o.translation.x - r.translation.x, o.translation.z - r.translation.z).length() < CROWD_RADIUS * Global.ps:
			crowd += 1
	# Defenders merely level with him still have to turn and chase, so a ball in behind stays
	# on (the deep leads have their own, stricter check); only the short leads give way.
	var leads = THRU_LEADS_DEEP + ([0.0] if crowd >= CROWD_COUNT else THRU_LEADS)
	# A runner already out wide: if the ball inside isn't safe it can go straight down the flank
	# instead (vertical, drifting a touch to the line), as long as it stays in play.
	var wide = abs(r.translation.z) > FLANK_WIDE * Global.ps
	var flankDir = Vector3(playDir, 0.0, sign(r.translation.z) * 0.12).normalized()
	var cands = []
	for lead in leads:
		for off in THRU_SIDES:
			cands.append([lead, off, r.translation + ahead * lead + side * off, false])
		if wide:
			cands.append([lead, 0.0, r.translation + flankDir * lead, true])
	for c in cands:
		var lead = c[0]
		var off = c[1]
		var fl = c[3]
		if true:
			var spot = c[2]
			spot.y = 0.0
			# Stay well inside the lines: the ball rolls on past the spot.
			if abs(spot.z) > (64.0 if fl else 70.0) * Global.ps or spot.x * playDir > 105.0 * Global.ps:
				continue
			var deep = lead > THRU_LEADS[0]
			if deep:
				# Only straight-ish forward balls go this far, never a long ball out wide.
				var fwd = spot - Global.ballpos
				fwd.y = 0.0
				if fwd.length() < 1.0 or fwd.normalized().x * playDir < VERTICAL_DOT:
					continue
			var risk = 0.0
			if deep:
				# ...and only into wide-open space behind the line, with a clear lane to it.
				if not _openBehind(spot, r):
					continue
				risk = _thruRisk(spot, r, 0.0, true)
				if risk > DEEP_LANE_TOLERANCE:
					continue
				risk = 0.0
			else:
				risk = _thruRisk(spot, r, DEEP_MARGIN if lead > 18.0 else 0.0)
			var gain = (spot.x - Global.ballpos.x) * playDir
			# Drawing him out towards the touchline counts against a spot.
			var outward = max(0.0, abs(spot.z) - abs(r.translation.z)) + max(0.0, abs(spot.z) - 50.0 * Global.ps)
			if fl:
				outward = max(0.0, abs(spot.z) - 60.0 * Global.ps)
			var sc = gain * 0.5 + lead * 0.3 - abs(off) * 0.2 - outward * 0.6 - risk * 40.0
			if sc > bestScore:
				bestScore = sc
				best = spot
				bestDeep = deep
	return [best, bestScore, bestDeep]

# A deep ball (THRU_LEADS_DEEP) lands way behind the line: plenty of grass there, no outfield
# defender near or beyond the spot, the runner winning the sprint against every defender (they
# have to turn) and beating the keeper to it. Built for quick runners like Vini and Mbappe.
const DEEP_SPACE = 70.0       # the deepest outfield defender at least this far from the goal line
const DEEP_SPOT_CLEAR = 10.0
const DEEP_LANE_REACT = 0.25    # seconds before a defender reacts to a ball in behind
const DEEP_LANE_TOLERANCE = 0.05  # every outfield defender at least this far short of where the ball lands
const DEEP_TURN = 0.3        # seconds a defender loses turning to chase
const DEEP_RACE_MARGIN = 0.1
const KEEPER_SPEED = 30.0
const KEEPER_REACH = 4.0
const KEEPER_MARGIN = 0.5
var thruDeep = false
func _openBehind(spot, r, space = DEEP_SPACE):
	var spotDepth = spot.x * playDir
	var lineDepth = - 1000.0
	# The runner is already flying; a defender level with him has to turn first. Both at their
	# real sprint speed (pace stat), so a quick forward can leave a slower defender behind.
	var runT = (spot - r.translation).length() / max(r.pBurst, 1.0)
	for i in range(1, opponent.players.size()):
		var o = opponent.players[i]
		if o.carded > 1 or not o.visible:
			continue
		var dep = o.translation.x * playDir
		# The ball must land behind the whole line: nobody already at or beyond the spot. A defender
		# on the runner's shoulder (onside means there always is one) just has to be outrun.
		if dep > spotDepth - DEEP_SPOT_CLEAR:
			return false
		lineDepth = max(lineDepth, dep)
		var defT = max(0.0, (o.translation - spot).length() - DEF_REACH) / max(o.pBurst, 1.0) + DEEP_TURN
		if runT + DEEP_RACE_MARGIN > defT:
			return false
	if 140.0 * Global.ps - lineDepth < space * Global.ps:
		return false
	var k = opponent.players[0].translation
	k.y = 0.0
	var keepT = max(0.0, (k - spot).length() - KEEPER_REACH) / KEEPER_SPEED
	return runT + KEEPER_MARGIN < keepT

# How badly defenders threaten a pass to this spot: 0 = clean; more is worse (seconds a defender
# would be early, summed over the path and the spot itself).
# laneOnly: just the ball's path (deep balls judge the spot by _openBehind instead).
func _thruRisk(spot, r, extra = 0.0, laneOnly = false):
	var from = Global.ballpos
	from.y = 0.0
	var path = spot - from
	var D = path.length()
	if D < 0.1:
		return 0.0
	# Average ball speed over the pass: the launch speed (as AI._thruPass hits it) and the pace it
	# arrives with, losing about 0.55 a unit.
	var v0 = clamp(D * 1.5, 80.0, 100.0)
	if D * 0.55 + 45.0 > v0:
		v0 = D * 0.55 + 45.0
	var ballSpeed = (v0 + max(v0 - D * 0.55, 20.0)) * 0.5
	var risk = 0.0
	var runT = (spot - r.translation).length() / RUN_SPEED
	for o in opponent.players:
		if o.carded > 1:
			continue
		var op = o.translation
		op.y = 0.0
		# Along the ball's path.
		var worst = 0.0
		for k in range(1, 9):
			var pt = from + path * (k / 8.0)
			var tBall = (D * k / 8.0) / ballSpeed
			# A ball played in behind gives defenders more to read before they can react to it.
			var tDef = max(0.0, (op - pt).length() - DEF_REACH) / DEF_SPEED + (DEEP_LANE_REACT if laneOnly else DEF_REACT)
			worst = max(worst, tBall - tDef)
		if laneOnly:
			risk += max(0.0, worst)
			continue
		# At the spot: the runner must get there first.
		var tDefSpot = max(0.0, (op - spot).length() - DEF_REACH) / DEF_SPEED + DEF_REACT
		worst = max(worst, runT + RUN_MARGIN + extra - tDefSpot)
		risk += max(0.0, worst)
	return risk

func _checkPass( var pd, var fromP, var plength):
	
	
	var r = pd.cross(Vector3.UP)
	var t = Transform(Basis(r, Vector3.UP, pd), Global.ballpos)
	var it = t.inverse()
	
	for i in range(1, Global.squad):
		
		
		var pl = it.xform(opponent.players[i].translation)
		
		
		
		
		if pl.z > 0.0:
			var xchk = lerp(2.0, 8.0, smoothstep(0, plength, pl.z))
			
			if abs(pl.x) < xchk and pl.z * pl.z < plength:
				
				
				
				
				fromP.AI.aavoid += (Global.ballpos - opponent.players[i].translation) * (1.0 - smoothstep(1.0, 12.0, pl.z * pl.z))
				return false
	
	return true
	
	
	
func _findLongPass(pos, lookD, _id):
	var diff
	var candidate = null
	var res = lookD
	var best = 0
	var dopass = false
	var dl = 0
	for i in range(1, Global.squad):
		diff = (players[i].translation + (goal - players[i].translation) * 0.2) - pos
		
		var score = diff.normalized().dot(lookD.normalized())
		if players[i].carded > 1 or _isOffsidePosition(players[i]):
			score = - 1000
		if (players[i].myID != _id) and score > 0.55:
			dl = diff.length_squared()
			if (dl > best):
				candidate = players[i]
				res = diff
				best = dl
				
	
	if (candidate):
		
		pplayer = candidate
		dopass = true
		if AIteam:
		
		
			candidate.AI._receivePass(pos, passDir, 1)
		opponent.pressTarget(candidate, true)
		passto = candidate
		passDir = res
		if Global.elevenMode:
			passDir = _safePassSpot(pos + res, candidate) - pos
	return dopass


func _closestPToTarget( var targ):
	var dist = 2000000
	var csfd = 2000000
	var CP = null
	var CSFP = null
	var t2g = (targ.translation - dGoal).length_squared()
	for i in range(1, Global.squad):
		var P = players[i]
		var d = (P.translation - targ.translation).length_squared()
		if d < dist and (P.translation - dGoal).length_squared() < t2g:
			CP = P
			dist = d
		if d < csfd:
			CSFP = P
	if CP:
		return CP
	else:
		return CSFP

func pressTarget( var targ, var long):
	var cand = _closestPToTarget(targ)
	if cand:
		cand.AI._intercept(targ, long)

# Corner aimed with the marker: the two nearest team-mates run to the spot; control moves to the
# nearer one just before the ball arrives so you can head it.
const MARKER_SWITCH_DELAY = 1.6
func _attackMarker(spot, taker):
	var first = null
	var second = null
	var d1 = 1e12
	var d2 = 1e12
	for i in range(1, Global.squad):
		var p = players[i]
		if p == taker or p.carded > 1:
			continue
		var d = p.translation.distance_squared_to(spot)
		if d < d1:
			second = first
			d2 = d1
			first = p
			d1 = d
		elif d < d2:
			second = p
			d2 = d
	for r in [first, second]:
		if r != null:
			r.isAI = true
			r.AI._receivePass(spot, Vector3.ZERO, 0)
	if first == null:
		return
	yield(get_tree().create_timer(MARKER_SWITCH_DELAY), "timeout")
	if Global.gameOn and not AIteam and is_instance_valid(first):
		_switchPControl(first)

func _closestPToP( var target):
	var dist = 500000
	var CP = null
	for i in range(1, Global.squad):
		var P = players[i]
		var d = (P.translation - target).length_squared()
		if d < dist:
			CP = P
			dist = d
	return CP

# A player flagged offside by the last pass counts as this much further from the ball, so an
# onside team-mate who can get there in time goes for it instead.
const OFFSIDE_YIELD = 10.0
func _offsideExtra(P):
	return OFFSIDE_YIELD if ball.offsideFlags.has(P) else 0.0

func _closestPToBall():
	var dist = 300000
	var CP = null
	for i in range(1, Global.squad):
		var P = players[i]
		var d = (P.translation - (Global.ballpos + Global.ballvel * 0.3)).length_squared()
		d = pow(sqrt(d) + _offsideExtra(P), 2)
		if d < dist:
			CP = P
			dist = d
	return CP


func _closestPToBallDir():
	
	
	
	
	var dist = 300000
	var CP = null

	
	var jx = Input.get_joy_axis(myC, clr)
	var jy = Input.get_joy_axis(myC, cud) * jflip
	if Global.touchPad.isActive():
			var mov = Global.touchPad.get_force()
			jy = mov.y * jflip * - 1.0
			jx = mov.x
	
	if (Input.is_action_pressed("p1_left")):
		jx = - 1
	elif (Input.is_action_pressed("p1_right")):
		jx = 1
	if (Input.is_action_pressed("p1_up")):
		jy = - 1
	elif (Input.is_action_pressed("p1_down")):
		jy = 1
	
	
	
	
	jx = sign(jx) * smoothstep(0.2, 1, abs(jx))
	jy = sign(jy) * smoothstep(0.2, 1, abs(jy))
	
	
	
	
	
	if cplayer and not ball.offsideFlags.has(cplayer):
		
		if jx == 0 and jy == 0 and d2p2b[cplayer.myID] < 1600:
			return cplayer
		var dx = lastjx - jx
		var dy = lastjy - jy
		var cdiff = abs(dx) + abs(dy)
		
		if cdiff < 0.05:
			return cplayer
		
		if (ball.translation - cplayer.translation).length_squared() < 25.0:
			return cplayer
	
	var dvec = Vector3( - jx, 0, - jy).normalized()
	var bpos = Global.ballpos
	var look = 0.0
	if bpos.y > 2:
		look = 0.3
	bpos = bpos + Global.ballvel * look
	bpos.y = 0
	lastjx = jx
	lastjy = jy
	
	for i in range(1, Global.squad):
		var P = players[i]
		var d = (P.translation - bpos)
		
		var dl = d.length()
		if dl < 70:
			var dp = (d / dl).dot(dvec)
			dl += _offsideExtra(P)
		
			dp = clamp(dp, 0.0, 1.0)
			if dp > 0.3:
				if dl < dist:
					CP = P
					dist = dl
				
	return CP

	
func _closestSPToBall():
	var dist = 2000
	var CP = null
	for i in range(1, Global.squad):
		var P = players[i]
		var d = (P.translation - (Global.ballpos + Global.ballvel * 0.2)).length()
		if d < dist:
			CP = P
			dist = d
	return CP
	
# The back line never steps up to press once the ball is out of our half: the forwards and
# midfielders press (together on the carrier, or man to man), the defenders mark their man and
# hold their space. A defender the ball runs right into still goes for it.
const DEF_PRESS_DEPTH = 125.0
const DEF_PRESS_CLOSE = 9.0

func _backLineHolds(P):
	if Global.ballpos.y > 6.0 or abs(Global.ballpos.x - dGoal.x) <= DEF_PRESS_DEPTH * Global.ps:
		return false
	if P.translation.distance_to(Global.ballpos) < DEF_PRESS_CLOSE * Global.ps:
		return false
	return _lineIds().has(P.myID)

func _closestDPToBall():
	var dist = 200000
	var d2g = 200000
	var CP = closest
	var CPTG = null
	
	
	
	for i in range(1, Global.squad):
		var P = players[i]
		if _backLineHolds(P):
			continue
		var lookP = (Global.ballpos + Global.ballvel * 0.3)
		lookP.y = 0.2
		var d = (P.translation - lookP).length_squared()
		d = pow(sqrt(d) + _offsideExtra(P), 2)
		
		if d < dist:
			CP = P
			dist = d
		
		
		
		if (dGoal - P.translation).length_squared() < (dGoal - lookP).length_squared():
			if d < d2g:
				CPTG = P
				d2g = d
	if zone == 3:
		return CP
	
	
	if ball._isFree():
		return CP
	
	
	
	if CP != CPTG and CPTG:
		CP = CPTG
	return CP
func _closestDPToBallNew():
	var dist = 200000
	
	var c2g = 200000
	var CP = closest
	
	
	
	
	var bscore = 0
	var score = 0
	for i in range(1, Global.squad):
		score = 0
		var P = players[i]
		var dgp = (P.translation - P.dGoal).length_squared()
		
	
		
		if d2p2b[i] < dist:
			score += 1
			dist = d2p2b[i]
		if dgp < c2g:
			score += 0.5
			c2g = dgp
		if (abs(P.translation.x) > abs(Global.ballpos.x)) and i < 4:
			score += 0.5
			c2g = abs(P.translation.x)
		
		if score > bscore:
			CP = P
			
	return CP
	
func setAttack():
	
	if state != teamState.ATTACK:
		wonBallAt = OS.get_ticks_msec()
		possSince = Engine.get_physics_frames()
	state = teamState.ATTACK
	
	for i in range(1, Global.squad):
		if players[i] != pplayer:
			players[i].AI._attack()
		players[i].marked = false
	if ball._isFree() and AIteam:
		var close = _closestPToBall()
		if close:
			closest = close
			close.AI._press()
	players[0].AI._defend()
	
func setDefend():
	state = teamState.DEFEND
	
	
	for i in range(1, Global.squad):
		
		players[i].marked = false
		players[i].AI.marking = null
		if (players[i].isAI):
			players[i].AI._forceDefend()
	
	
	if AIteam:
		var close = _closestDPToBall()
		if close:
			closest = close
			closest.AI._press()
	
	players[0].AI._defend()
		
# --- Free kicks from too far out to shoot: line-ups ----------------------------------------------
# The attackers take a line to head the ball in (Game.fkRoutine: 1 edge of the box, 2 penalty spot
# line, 3 two staggered lines). The two deepest men stay back; after the kick the line runs in (_fkRun).
var fkLineSpots = {}
var fkRunUntil = 0
var fkRunSpots = {}
const FK_RUN_TIME = 3200
const FK_STAY_BACK = 2

func _headScore(i):
	return players[i].pAerial + 0.3 * players[i].pStrength

func _planFkLine():
	fkLineSpots.clear()
	fkRunSpots.clear()
	if Game.fkRoutine <= 0 or not Game.fkLineOn:
		return
	var ps = Global.ps
	var kicker = Game.kickTaker
	var runners = []
	for i in range(1, Global.squad):
		if players[i] != kicker and players[i].carded < 2:
			runners.append(i)
	# The deepest men hold their usual shape.
	var stay = 0
	if runners.size() >= 6:
		stay = FK_STAY_BACK
	elif runners.size() >= 4:
		stay = 1
	runners.sort_custom(self, "_deeperFirst")
	var going = runners.slice(stay, runners.size() - 1)
	var n = going.size()
	if n == 0:
		return
	var ballDepth = abs(goal.x - Game.resetPos.x)
	# Nobody lines up nearer the goal line than their last outfield defender (that is offside).
	var defLine = 1000.0
	for j in range(1, Global.squad):
		var o = opponent.players[j]
		if o.carded > 1:
			continue
		var dd = abs(goal.x - o.translation.x)
		var tgt = o.AI.target
		if typeof(tgt) == TYPE_VECTOR3:
			dd = min(dd, abs(goal.x - tgt.x))
		defLine = min(defLine, dd)
	var minDepth = defLine + 3.0 * ps if defLine < 999.0 else 0.0
	var farBack = ballDepth - 22.0 * ps
	var rows = []   # [depth, count]
	match Game.fkRoutine:
		1:
			rows = [[min(max(52.0 * ps, minDepth), farBack), n]]
		2:
			rows = [[min(max(38.0 * ps, minDepth), farBack), n]]
		_:
			var rear = max(32.0 * ps, minDepth)
			var front = max(50.0 * ps, rear + 12.0 * ps)
			rows = [[min(front, farBack), int(ceil(n / 2.0))], [min(rear, farBack), n - int(ceil(n / 2.0))]]
	var slots = []
	var half = 34.0 * ps if Game.fkRoutine != 2 else 26.0 * ps
	for r in rows:
		var cnt = r[1]
		for k in range(cnt):
			var z = lerp( - half, half, (k + 0.5) / cnt)
			if Game.fkRoutine == 3 and r[0] < rows[0][0]:
				z *= 0.8
			slots.append(Vector2(max(r[0], 14.0 * ps), z))
	# Most central slots go to the best headers.
	slots.sort_custom(self, "_moreCentral")
	going.sort_custom(self, "_betterHeader")
	for k in range(going.size()):
		var s = slots[k]
		fkLineSpots[going[k]] = Vector3(goal.x - sign(goal.x) * s.x, 0.0, s.y)
		fkRunSpots[going[k]] = Vector3(goal.x - sign(goal.x) * min(s.x, 26.0 * ps), 0.0, s.y * 0.5)
	for k in range(stay):
		fkLineSpots[runners[k]] = _getPlayPos(runners[k])

func _deeperFirst(a, b):
	var da = tdata.def[min(a - 1, tdata.def.size() - 1)].y
	var db = tdata.def[min(b - 1, tdata.def.size() - 1)].y
	return da > db

func _moreCentral(a, b):
	return abs(a.y) < abs(b.y)

func _betterHeader(a, b):
	return _headScore(a) > _headScore(b)

# The taker picked a different line-up while waiting: send everyone to the new spots.
func _replanFkLine():
	_planFkLine()
	Global.teamsReady[teamID - 1] = false
	for i in range(0, Global.squad):
		players[i].AI._attackFK()
		players[i].isAI = true
		players[i]._loseControl()
	if Game.kickTaker != null:
		Game.kickTaker.AI.isSP = true
		Game.kickTaker.AI.setTarget(Game.resetPos + dGoal * 0.06)
	state = teamState.LINEUP

# After the kick the line surges into the box for a moment.
func _startFkRun():
	if fkRunSpots.empty():
		return
	fkRunUntil = OS.get_ticks_msec() + FK_RUN_TIME

func _fkRun(p, pid):
	if fkRunUntil <= OS.get_ticks_msec() or not fkRunSpots.has(pid):
		return p
	if ball.state == ball.bstate.TRAPPED and ball.player != null and ball.player.get("myTeam") == self and ball.player != players[pid]:
		fkRunUntil = 0
		return p
	return fkRunSpots[pid]

func _getSupportFKPos( var pid):
	
	if Game.fkend != 0 and Game.fkLineOn and Game.fkRoutine > 0 and fkLineSpots.has(pid):
		return fkLineSpots[pid]
	if Game.fkend != 0:
		# An attacking free kick (in their half): send everyone but the last man up.
		if tdata.allUp != "" and pid > 0 and Game.resetPos.x * sign(goal.x) > 0.0:
			return _allUpSpot(pid)
		return Vector3(cformation[pid].x * Game.fkend, 0, cformation[pid].z)
	elif Game.fkend == 0:
		
		momentum = true
		return _getPlayPos(pid)
func _getGoalKickPos( var pid):
	var posid = pid + Global.squad
	return Vector3(formation[posid].x, 0, formation[posid].y)


# Unit-shape teams attack only while they have the ball or their own pass is still travelling.
func _onTheBall():
	return posession or passto != null

# Nobody has the ball and nobody's pass is travelling: the two nearest players go and win it.
func _looseBall():
	if ball.state == ball.bstate.CAUGHT or ball.state == ball.bstate.TRAPPED:
		return false
	return not posession and passto == null and not opponent.posession and opponent.passto == null

# --- Tactics: -1 / 0 / +1. Balanced (0) is the side's own way of playing, so a defensive club
# still defends deep on it. High and low are for a situation, picked by the manager in the pause
# menu or by the AI from the score. Both start from the side's own shape and go
# further the same way, within limits that keep the back line from being left exposed.
var tactMentality = 0
var tactLine = 0
# Pressing: -1 low block, 0 balanced, 1 high press.
var tactPress = 0
const HIGH_PRESS_EXTRA = 1
const HIGH_PRESS_MAX = 4            # never more men than this on the ball
const TACT_MENTALITY_SHIFT = 15.0
const TACT_LINE_SHIFT = 14.0
const TACT_LOW_BLOCK_DROP = 16.0
const TACT_LOW_BLOCK_NARROW = 0.85
const TACT_HIGH_PRESS_PUSH = 14.0
const TACT_HIGH_PRESS_LINE = 8.0    # the back line follows a high press up only part of the way
# However many of the settings are on, this is as far as they move a man in total.
const TACT_MAX_SHIFT = 26.0
const TACT_MAX_LINE_UP = 18.0
# Tactics never take the back line closer to halfway than this, or anyone deeper than this.
const TACT_LINE_CEILING = - 25.0
const TACT_FLOOR = - 118.0

# AI managers play their own way (balanced) while drawing or a goal or two down, push the back line
# up when they're winning, and drop into the low block three or more behind, which makes them harder
# to score against again. Arsenal's manager sits in the low block all match.
const AI_LOW_BLOCK_BEHIND = 3

func _aiMentality(diff, _left):
	var arsenal = "arsenal" in str(tdata.get("teamname")).to_lower()
	tactMentality = 0
	tactLine = 1 if diff > 0 and not arsenal else 0
	tactPress = -1 if arsenal or diff <= - AI_LOW_BLOCK_BEHIND else 0

func _tactShift(p, pid):
	if pid == 0 or (tactMentality == 0 and tactLine == 0 and tactPress == 0) or not Global.gameOn:
		return p
	var inLine = _lineIds().has(pid)
	var dx = tactMentality * TACT_MENTALITY_SHIFT
	# Out of possession a low block drops deep and squeezes narrow around the box; a high press
	# pushes the shape up to win it back in their half.
	if not posession:
		if tactPress < 0:
			dx -= TACT_LOW_BLOCK_DROP
			p.z *= TACT_LOW_BLOCK_NARROW
		elif tactPress > 0:
			dx += TACT_HIGH_PRESS_LINE if inLine else TACT_HIGH_PRESS_PUSH
	if inLine:
		dx += tactLine * TACT_LINE_SHIFT
	dx = clamp(dx, - TACT_MAX_SHIFT, TACT_MAX_LINE_UP if inLine else TACT_MAX_SHIFT)
	# The limits only stop the extra shift: a man whose own spot is past one stays where he is.
	var own = p.x * playDir / Global.ps
	var to = own + dx
	if dx > 0.0:
		to = min(to, max(own, TACT_LINE_CEILING if inLine and not posession else 130.0))
	else:
		to = max(to, min(own, TACT_FLOOR))
	p.x = clamp(to, - 130.0, 130.0) * playDir * Global.ps
	return p

# --- Parking the bus ------------------------------------------------------------------------------
# A low block (without a high line or an attacking mentality to contradict it): everybody, wingers
# and strikers too, walls off our box in two banks, one across the middle of it and one along its
# edge, always in front of the keeper. Nobody chases the ball or follows a man away from there. Once
# the ball is near, one man steps out to it and two more stand in the way of the shot; only runners
# who come into the box get marked. With a deep line or a defensive mentality on top, only two go
# forward with the ball and the rest stay in our half.
const PARK_ENGAGE = 62.0            # the ball this close to our goal: one man steps out to it
const PARK_BACK_NEAR = 26.0         # the back bank with the ball at the box...
const PARK_BACK_FAR = 40.0          # ...and with it up the other end
const PARK_BANK_GAP = 18.0
const PARK_WALL_MEN = 2             # stand between the shooter and the goal...
const PARK_WALL_DIST = 16.0         # ...this far off the ball...
const PARK_WALL_LEAD = 0.25         # ...reading his run this many seconds ahead...
const PARK_WALL_KEEP = 0.5          # he keeps his side of the wall unless someone is much nearer
const PARK_WALL_AIM = 0.45          # ...covering either side of the goal (share of its half-width)
const PARK_WALL_WIDE = 45.0         # out wider than this it's a cross, not a shot: they keep the box shut
const PARK_KEEPER_ROOM = 6.0        # nobody drops nearer our goal than this in front of the keeper
const PARK_FRONT_MIN = 9.0
const PARK_FRONT_MAX = 16.0
const PARK_MARK_DEPTH = 48.0        # runners inside this area get a man
const PARK_MARK_WIDTH = 48.0
const PARK_SHIFT = 0.3              # the banks slide this share of the way to the ball's side
const PARK_SHIFT_MAX = 18.0
const PARK_COUNTER_MEN = 2
const PARK_CAP_BACK = - 50.0        # on the ball: how far up the back bank and the others may go
const PARK_CAP_MID = - 15.0
const LOW_BLOCK_MARK_DEPTH = 110.0  # low block without the deep line: men are left alone past this
var parkFrame = - 1
var parkSpots = {}
var parkBack = []
var parkForwards = []
var parkStep = null
var parkWall = []

func _parked():
	return tactPress < 0 and (tactLine < 0 or tactMentality < 0) and Global.gameOn and not isCorner and not opponent.isCorner

# Parked, and the other side has the ball (or it's loose).
func _parkedBus():
	return tactPress < 0 and tactLine <= 0 and tactMentality <= 0 and Global.gameOn and not isCorner and not opponent.isCorner and not _onTheBall()

# One of the men blocking the shot.
func _inWall(p):
	return _parkedBus() and parkWall.has(p)

# How far from our goal line the wall has to stay to be in front of the keeper.
func _keeperFront():
	var k = abs(players[0].translation.x - dGoal.x) / Global.ps
	return clamp(k + PARK_KEEPER_ROOM, PARK_FRONT_MIN, PARK_FRONT_MAX)

# Parked defenders stay in front of the keeper. Only a ball that has got in behind that, or a shot
# on its way (clearing it off the line), takes them any deeper.
func _inFrontOfKeeper(t):
	if not _parkedBus() or ball._isShooting():
		return t
	var front = _keeperFront()
	if abs(Global.ballpos.x - dGoal.x) < (front + 2.0) * Global.ps:
		return t
	if abs(t.x - dGoal.x) < front * Global.ps or abs(t.x) > abs(dGoal.x):
		t.x = dGoal.x - sign(dGoal.x) * front * Global.ps
	return t

func _acrossPitch(a, b):
	return formation[a].y < formation[b].y

func _parkPlan():
	if parkFrame == Engine.get_physics_frames():
		return
	parkFrame = Engine.get_physics_frames()
	parkSpots.clear()
	var ids = []
	for i in range(1, Global.squad):
		if players[i].carded < 2:
			ids.append(i)
	ids.sort_custom(self, "_deeperInShape")
	# Six outfielders stand 3-3, seven 4-3, eight 5-3 and ten 5-5.
	var n = min(int(ids.size() / 2) + (1 if ids.size() > 6 and ids.size() < 10 else 0), 5)
	parkBack = ids.slice(0, n - 1) if n > 0 else []
	var others = ids.slice(n, ids.size() - 1) if ids.size() > n else []
	parkForwards = others.slice(max(others.size() - PARK_COUNTER_MEN, 0), others.size() - 1) if others.size() > 0 else []
	var ballDepth = abs(Global.ballpos.x - dGoal.x) / Global.ps
	var back = lerp(PARK_BACK_NEAR, PARK_BACK_FAR, smoothstep(50.0, 140.0, ballDepth))
	back = min(back, max(ballDepth - 4.0, _keeperFront()))
	var front = min(back + PARK_BANK_GAP, max(ballDepth - 2.0, back + 4.0))
	var shift = clamp(Global.ballpos.z / Global.ps * PARK_SHIFT, - PARK_SHIFT_MAX, PARK_SHIFT_MAX)
	_parkBank(parkBack.duplicate(), back, shift)
	_parkBank(others, front, shift)
	# The nearest man goes to a carrier near the box, unless the player you control is on him.
	parkStep = null
	var wallBefore = parkWall
	parkWall = []
	var c = opponent.pplayer
	if c == null or not opponent.posession or abs(c.translation.x - dGoal.x) > PARK_ENGAGE * Global.ps:
		return
	var best = 1000000.0
	for i in ids:
		var d = players[i].translation.distance_to(c.translation)
		if d < best:
			best = d
			parkStep = players[i]
	if parkStep != null and not parkStep.isAI and best > 12.0 * Global.ps:
		parkStep = null
		best = 1000000.0
		for i in ids:
			var d = players[i].translation.distance_to(c.translation)
			if players[i].isAI and d < best:
				best = d
				parkStep = players[i]
	if abs(c.translation.z) < PARK_WALL_WIDE * Global.ps:
		_parkShotWall(ids, c, wallBefore)

# The next nearest men get between the ball and the goal, one covering each side of it.
func _parkShotWall(ids, c, before):
	var from = c.translation + c.velocity * PARK_WALL_LEAD
	from.y = 0.0
	var half = abs(opponent.goalL.z - opponent.goalR.z) * 0.5
	for k in range(PARK_WALL_MEN):
		var side = - 1.0 if k == 0 else 1.0
		var to = Vector3(dGoal.x, 0.0, opponent.goal.z + side * half * PARK_WALL_AIM) - from
		var spot = from + to.normalized() * min(PARK_WALL_DIST * Global.ps, to.length() * 0.45)
		var best = null
		var bd = 1000000.0
		for i in ids:
			var p = players[i]
			if p == parkStep or not p.isAI or parkWall.has(p):
				continue
			var d = p.translation.distance_to(spot)
			if k < before.size() and before[k] == p:
				d *= PARK_WALL_KEEP
			if d < bd:
				bd = d
				best = p
		if best != null:
			parkWall.append(best)
			parkSpots[best.myID] = spot

# One bank: evenly spread across the front of the box, everyone on his own side.
func _parkBank(ids, depth, shift):
	ids.sort_custom(self, "_acrossPitch")
	var half = 6.0 * (ids.size() - 1) + 14.0
	for k in range(ids.size()):
		var z = shift
		if ids.size() > 1:
			z += lerp( - half, half, float(k) / (ids.size() - 1))
		parkSpots[ids[k]] = Vector3(dGoal.x - sign(dGoal.x) * depth * Global.ps, 0.0, z * Global.ps)

func _parkSpot(pid):
	_parkPlan()
	return parkSpots.get(pid)

# He leaves the bank for the man on the ball.
func _parkSteps(p):
	if not _parkedBus():
		return false
	_parkPlan()
	return p == parkStep

# On the ball a parked side keeps its banks at home and counters with two.
func _parkHold(p, pid):
	if pid == 0 or not _parked() or not _onTheBall():
		return p
	_parkPlan()
	if parkForwards.has(pid):
		return p
	var cap = (PARK_CAP_BACK if parkBack.has(pid) else PARK_CAP_MID) * Global.ps
	p.x = min(p.x * playDir, cap) * playDir
	return p

# --- Arsenal corners ----------------------------------------------------------------------------
# Like Arsenal under Arteta: one man stands on the keeper and the rest stand in a tight line just
# outside the far post. As the ball is struck the line breaks and swarms the six-yard box, the
# middle and the penalty spot, so the markers have to chase moving men.
var arsenalForce = false
var arsenalStack = {}
var arsenalSwarm = {}
var arsenalSwarmUntil = 0
const ARSENAL_SWARM_MS = 2600
const ARSENAL_STAY_BACK = 1
const ARSENAL_KICK_MOVE = 4.0
# [distance from the goal line, distance toward the taker's side]
const ARSENAL_KEEPER_SPOT = [2.5, 1.5]
const ARSENAL_LINE = [[5.0, - 15.0], [8.0, - 16.0], [11.0, - 17.0], [14.0, - 18.0], [17.0, - 19.0], [20.0, - 20.0], [23.0, - 21.0], [26.0, - 22.0]]
const ARSENAL_RUNS = [[4.0, 6.0], [7.0, 0.0], [4.0, - 7.0], [13.0, 3.0], [16.0, - 5.0], [10.0, 10.0], [22.0, 0.0], [20.0, - 10.0]]

func _isArsenal():
	return arsenalForce or "arsenal" in str(tdata.get("teamname")).to_lower()

func _arsenalSpot(a, kickSide):
	return Vector3(goal.x - sign(goal.x) * a[0] * Global.ps, 0.0, kickSide * a[1] * Global.ps)

func _byDepth(a, b):
	return tdata.def[a - 1].y < tdata.def[b - 1].y

func _arsenalSetup():
	arsenalStack.clear()
	arsenalSwarm.clear()
	arsenalSwarmUntil = 0
	if not _isArsenal():
		return
	var kickSide = sign(Game.resetPos.z)
	if kickSide == 0:
		kickSide = 1.0
	var ids = []
	for i in range(1, Global.squad):
		var p = players[i]
		if p == Game.kickTaker or p.carded >= 2 or _isLastMan(i) or _isOutlet(i) or _isMbappeWatch(i):
			continue
		ids.append(i)
	ids.sort_custom(self, "_byDepth")
	var n = ids.size() - ARSENAL_STAY_BACK
	for k in range(0, n):
		var id = ids[k]
		var spot
		if k == 0:
			spot = _arsenalSpot(ARSENAL_KEEPER_SPOT, kickSide)
		else:
			spot = _arsenalSpot(ARSENAL_LINE[(k - 1) % ARSENAL_LINE.size()], kickSide)
		arsenalStack[id] = spot
		arsenalSwarm[id] = _arsenalSpot(ARSENAL_RUNS[k % ARSENAL_RUNS.size()], kickSide)
		players[id].AI.target = spot
		players[id].AI.atarget = spot

func _arsenalPos(pid):
	var now = OS.get_ticks_msec()
	if arsenalSwarmUntil > 0:
		if now < arsenalSwarmUntil:
			return arsenalSwarm[pid]
		arsenalStack.clear()
		arsenalSwarm.clear()
		arsenalSwarmUntil = 0
		return null
	if not Global.gameOn:
		return arsenalStack[pid]
	var bp = Vector2(Global.ballpos.x, Global.ballpos.z)
	var rp = Vector2(Game.resetPos.x, Game.resetPos.z)
	if (bp - rp).length() > ARSENAL_KICK_MOVE * Global.ps or ball._isCrossing():
		arsenalSwarmUntil = now + ARSENAL_SWARM_MS
		return arsenalSwarm[pid]
	return arsenalStack[pid]

func _getPlayPos(pid):
	if arsenalStack.has(pid):
		var ap = _arsenalPos(pid)
		if ap != null:
			return ap
	# Our corner against Mbappe: one man stays goal side of him on halfway.
	if _isMbappeWatch(pid):
		return _mbappeWatchSpot()
	if _isCornerCover(pid):
		return _cornerCoverSpot(pid)
	# While their all-up corner is live the outlet waits on halfway and our last man stays home.
	if Global.gameOn and isCorner and _isOutlet(pid):
		return _outletSpot()
	# Defending a corner: everyone back keeps his man until it's over or we win the ball.
	if Global.gameOn and isCorner and not _onTheBall():
		if cornerUp.has(pid):
			return _cornerUpSpot(pid)
		if cornerMark.has(pid):
			return _getMarkPosition(pid)
	if Global.gameOn and opponent.isCorner and _isLastMan(pid):
		return _lastManSpot()
	if pid > 0 and _parkedBus():
		var bus = _parkSpot(pid)
		if bus != null:
			return bus
	if Global.gameOn and not isCorner and not _onTheBall() and _isStayUp(pid):
		return _stayUpSpot(players[pid])
	if fkRunUntil > OS.get_ticks_msec():
		var run = _fkRun(Vector3.ZERO, pid)
		if run != Vector3.ZERO:
			return run
	# Tactics shift first, so the offside check and the back line's hold still apply on top of it.
	var p = _holdForCross(_holdLine(_keepOnside(_crashPos(_poacherPos(_smartRuns(_overlapRun(_possTriangle(_tactShift(_getPlayPosRaw(pid), pid), pid), pid), pid), pid), pid), pid), pid), pid)
	# The anchor screens the middle without the ball instead of drifting wide.
	if tdata.anchorId == pid and not _onTheBall():
		p.z = clamp(p.z, - ANCHOR_HALF_WIDTH * Global.ps, ANCHOR_HALF_WIDTH * Global.ps)
	return _parkHold(_boxDropPos(_fullBackTuck(p, pid), pid), pid)

# --- Smarter off-the-ball runs (every side) --------------------------------------------------
# With the ball in midfield the front two attack the space on the last line, drifting into the
# channel between centre-back and full-back (_keepOnside keeps them level, not beyond). When a
# wide team-mate has it in the final third, the full-back on that side overlaps outside him
# and the nearest midfielder underlaps into the half-space.
const RUN_FROM_DEPTH = -30.0     # carrier past this point (our own third) before forwards go
const RUN_CHANNEL = 14.0
const OVERLAP_ANY_AHEAD = 30.0
const UNDERLAP_Z = 24.0
var runCacheFrame = -1
var runForwards = []
var runUnder = -1

func _runRoles(c):
	if runCacheFrame == Engine.get_physics_frames():
		return
	runCacheFrame = Engine.get_physics_frames()
	var ids = []
	for i in range(1, Global.squad):
		if players[i] != c and players[i].carded < 2:
			ids.append(i)
	ids.sort_custom(self, "_fartherForward")
	# Two runners in behind (slice end is inclusive); attacking mentality sends a third.
	var nRun = 2 if tactMentality > 0 else 1
	runForwards = ids.slice(0, min(nRun, ids.size() - 1)) if ids.size() > 0 else []
	runUnder = -1
	# Defensive mentality: no midfield underlap, he stays to screen.
	if tactMentality < 0:
		return
	var line = _lineIds()
	var best = 1e9
	for i in ids:
		if line.has(i) or runForwards.has(i):
			continue
		var d = players[i].translation.distance_to(c.translation)
		if d < best:
			best = d
			runUnder = i

func _fartherForward(a, b):
	return players[a].translation.x * playDir > players[b].translation.x * playDir

func _smartRuns(p, pid):
	if pid == 0 or not Global.gameOn or not _onTheBall() or isCorner:
		return p
	var c = ball.player
	if c == null or c.get("myTeam") != self or c == players[pid]:
		return p
	_runRoles(c)
	var cx = c.translation.x * playDir
	var cz = c.translation.z
	if runForwards.has(pid) and cx > RUN_FROM_DEPTH * Global.ps:
		# attack the last line; _keepOnside pulls him back level with it
		var x = (_onsideLine() + 6.0 * Global.ps) * playDir
		var z = p.z
		if abs(z) < 20.0 * Global.ps:
			z = - sign(cz if cz != 0 else 1.0) * RUN_CHANNEL * Global.ps
		else:
			z = sign(z) * max(abs(z) - 12.0 * Global.ps, 26.0 * Global.ps)
		return Vector3(x, p.y, z)
	if tactMentality < 0 or cx < 45.0 * Global.ps or abs(cz) < 42.0 * Global.ps:
		return p
	var side = sign(cz)
	if _lineIds().has(pid) and p.z * side > 25.0 * Global.ps:
		var ox = clamp(cx + OVERLAP_ANY_AHEAD * Global.ps, - 60.0 * Global.ps, 122.0 * Global.ps) * playDir
		return Vector3(ox, p.y, side * 74.0 * Global.ps)
	if pid == runUnder:
		var ux = clamp(cx + 18.0 * Global.ps, - 60.0 * Global.ps, 118.0 * Global.ps) * playDir
		return Vector3(ux, p.y, side * UNDERLAP_Z * Global.ps)
	return p

# --- Full-backs who tuck in -----------------------------------------------------------------
# They hold their flank, but once the ball is near our goal and central or on the far side,
# they drift in towards the centre-backs to help; with the ball on their own wing they stay out.
const TUCK_PLAYERS = ["A Hakimi", "N Mendes"]
const TUCK_FROM = 140.0        # ball this close to our goal: start drifting in
const TUCK_FULL = 70.0
const TUCK_SHARE = 0.4         # give up to 40% of his width
const TUCK_MIN_WIDTH = 30.0    # never closer than this to the middle (centre-backs are ~24)
const TUCK_OWN_WING = 40.0     # ball this far out on his side: he stays wide

func _fullBackTuck(p, pid):
	if pid == 0 or not Global.gameOn or _onTheBall():
		return p
	var pl = players[pid]
	var slot = pl.get_meta("squadSlot") if pl.has_meta("squadSlot") else pid
	if not (_playerName(slot) in TUCK_PLAYERS):
		return p
	var ballDepth = abs(Global.ballpos.x - dGoal.x)
	var w = 1.0 - smoothstep(TUCK_FULL * Global.ps, TUCK_FROM * Global.ps, ballDepth)
	var side = sign(p.z)
	if w <= 0.0 or side == 0:
		return p
	w *= 1.0 - smoothstep(10.0 * Global.ps, TUCK_OWN_WING * Global.ps, Global.ballpos.z * side)
	var tucked = side * max(abs(p.z) * (1.0 - TUCK_SHARE), TUCK_MIN_WIDTH * Global.ps)
	if abs(tucked) < abs(p.z):
		p.z = lerp(p.z, tucked, w)
	return p

# --- Full-backs who overlap ------------------------------------------------------------------
# When a team-mate on his flank (a winger like Kvaratskhelia or Doue) carries the ball back
# towards our goal, Hakimi or Mendes sprints past him up the touchline to offer the run in
# behind. The run lasts a moment after the carrier stops dropping so it isn't cut off halfway.
const OVERLAP_BACK_SPEED = 2.5    # carrier moving back towards our goal at least this fast
const OVERLAP_SIDE = 15.0         # carrier this far out on the full-back's side of the pitch
const OVERLAP_AHEAD = 50.0        # run to this far ahead of the carrier
const OVERLAP_WIDTH = 78.0        # up the touchline
const OVERLAP_HOLD = 2000         # keep running for 2 s after the trigger
var overlapUntil = {}

func _overlapRun(p, pid):
	if pid == 0 or not Global.gameOn or not posession:
		overlapUntil.erase(pid)
		return p
	var pl = players[pid]
	var slot = pl.get_meta("squadSlot") if pl.has_meta("squadSlot") else pid
	if not (_playerName(slot) in TUCK_PLAYERS):
		return p
	var c = ball.player
	if c == null or c == pl or c.get("myTeam") != self:
		overlapUntil.erase(pid)
		return p
	var side = sign(formation[pid + 2 * Global.squad].y)
	if side == 0 or c.translation.z * side < OVERLAP_SIDE * Global.ps:
		overlapUntil.erase(pid)
		return p
	var now = OS.get_ticks_msec()
	if Global.ballvel.x * playDir < - OVERLAP_BACK_SPEED:
		overlapUntil[pid] = now + OVERLAP_HOLD
	if overlapUntil.get(pid, 0) < now:
		return p
	var x = c.translation.x + OVERLAP_AHEAD * Global.ps * playDir
	x = clamp(x * playDir, - 60.0 * Global.ps, 125.0 * Global.ps) * playDir
	return Vector3(x, p.y, side * OVERLAP_WIDTH * Global.ps)

func _overlapping(pl):
	return overlapUntil.get(pl.myID, 0) >= OS.get_ticks_msec()

# --- Falling back into the box (boxDrop) --------------------------------------------------
# When the other side has the ball in our half, everyone runs back towards our box: the back
# four to just in front of goal, the rest to the edge of the box, squeezed into the middle and
# shifted towards the ball. The high line is untouched until the ball crosses halfway.
const BOX_DROP_FROM = 150.0     # starts falling back once the ball is this close to our goal
const BOX_DROP_FULL = 85.0      # fully in the box shape from here on
const BOX_BACK_DEPTH = 13.0     # back four: about 5 m off the goal line
const BOX_REST_DEPTH = 30.0     # everyone else: the edge of the box
const BOX_SQUEEZE = 0.45        # how much of each player's width he keeps
const BOX_BALL_SHIFT = 0.3      # slide across towards the ball's side
const BOX_GOAL_SIDE = 5.0       # never stand nearer halfway than the ball
const BOX_MAX_WIDTH = 50.0

func _boxDropWeight():
	if tdata.boxDrop <= 0.0 or isCorner or not Global.gameOn or _onTheBall():
		return 0.0
	var ballDepth = abs(Global.ballpos.x - dGoal.x)
	return (1.0 - smoothstep(BOX_DROP_FULL * Global.ps, BOX_DROP_FROM * Global.ps, ballDepth)) * tdata.boxDrop

# Packing sides don't wait for the ball to reach them: the moment it's lost (and whenever they
# have it in our half) two midfielders or attackers press and the rest of them sprint into the box.
const TRACK_PRESSERS = 2
const TRACK_FROM = 150.0
const TRACK_DEPTH = 30.0

func _trackingBack():
	if tdata.packBox <= 0.0 or not Global.gameOn or isCorner or _onTheBall():
		return false
	if not (opponent.posession or opponent.passto != null):
		return false
	if Engine.get_physics_frames() - lostBallFrame < COUNTER_PRESS_FRAMES:
		return true
	return abs(Global.ballpos.x - dGoal.x) < TRACK_FROM * Global.ps

# Where a midfielder or attacker goes while tracking back, or null (defenders, or not tracking).
func _trackBackSpot(p):
	if p.myID == 0 or not _trackingBack() or _parkedBus():
		return null
	if _isMbappeWatch(p.myID):
		return _mbappeWatchSpot()
	if _isStayUp(p.myID):
		return _stayUpSpot(p)
	if _markerIds().has(p.myID):
		return null
	if _trackPresser(p):
		var press = Global.ballpos + Global.ballvel * 0.2
		press.y = 0.0
		return press
	var ballDepth = abs(Global.ballpos.x - dGoal.x)
	var depth = max(min(TRACK_DEPTH * Global.ps, ballDepth - BOX_GOAL_SIDE), LINE_MIN_DEPTH)
	var z = clamp(formation[p.myID].y * BOX_SQUEEZE + Global.ballpos.z * BOX_BALL_SHIFT, - BOX_MAX_WIDTH * Global.ps, BOX_MAX_WIDTH * Global.ps)
	return Vector3(dGoal.x - sign(dGoal.x) * depth, 0.0, z)

# One of the trackPressers midfielders/attackers nearest the ball, who go and press it while the
# rest track back.
func _trackPresser(p):
	if p.myID == 0 or not _trackingBack() or _parkedBus() or _isStayUp(p.myID):
		return false
	var back = _markerIds()
	if back.has(p.myID):
		return false
	var mine = p.translation.distance_squared_to(Global.ballpos)
	var nearer = 0
	for i in range(1, Global.squad):
		if i != p.myID and not back.has(i) and not _isStayUp(i) and players[i].carded < 2 and players[i].translation.distance_squared_to(Global.ballpos) < mine:
			nearer += 1
	return nearer < (min(tdata.trackPressers, 1) if tactPress < 0 else tdata.trackPressers)

# --- Named jobs: the outlet up front, the lone man at the back ----------------------------------
const STAY_UP_DEPTH = 145.0       # from our own goal: just past halfway
const ALL_UP_BACK = 14.0          # the man left back stands this far inside his own half
const ALL_UP_SPOTS = [Vector2(14, 8), Vector2(18, - 6), Vector2(16, - 18), Vector2(25, 18), Vector2(28, 0), Vector2(33, - 20), Vector2(40, 8), Vector2(44, - 8)]

func _nameOf(pid):
	var p = players[pid]
	return _playerName(p.get_meta("squadSlot") if p.has_meta("squadSlot") else pid)

func _isStayUp(pid):
	return pid > 0 and tdata.stayUp != "" and not _parkedBus() and _nameOf(pid) in tdata.stayUp.split(",")

func _isOutlet(pid):
	return pid > 0 and tdata.setPieceOutlet != "" and _nameOf(pid) == tdata.setPieceOutlet

func _isLastMan(pid):
	return pid > 0 and tdata.allUp != "" and _nameOf(pid) == tdata.allUp

func _stayUpSpot(p):
	return Vector3(dGoal.x - sign(dGoal.x) * STAY_UP_DEPTH * Global.ps, 0.0, clamp(p.translation.z, - 30.0, 30.0))

# On halfway, goal side of nobody: where the outlet waits to go one against one.
func _outletSpot():
	return Vector3(0.0, 0.0, 4.0)

func _lastManSpot():
	return Vector3( - sign(goal.x) * ALL_UP_BACK, 0.0, 0.0)

# --- Our corner against Mbappe ------------------------------------------------------------------
# When an AI side takes a corner and the other side has Mbappe on the pitch, its deepest man never
# goes up: he waits on halfway goal side of Mbappe and shadows him until the corner phase is over,
# so a cleared ball can't send Mbappe in alone. Nobody else's corner job changes.
const MBAPPE_NAME = "K Mbappe"
const WATCH_GAP = 6.0          # stand this far goal side of him
const WATCH_HALFWAY = 4.0      # and never further up than just inside our own half
var mbappeWatch = - 1

func _mbappeId():
	for i in range(1, Global.squad):
		var o = opponent.players[i]
		if o.carded < 2 and opponent._nameOf(i) == MBAPPE_NAME:
			return i
	return - 1

# Called once the corner taker is settled. Picks the man the corner shape already leaves deepest
# (the last man on an all-up side), never the taker or the keeper.
func _pickMbappeWatch():
	mbappeWatch = - 1
	if not AIteam or _mbappeId() < 0:
		return
	var best = - 1
	for i in range(1, Global.squad):
		var p = players[i]
		if p == Game.kickTaker or p.carded > 1:
			continue
		if _isLastMan(i):
			best = i
			break
		if best < 0 or tdata.cor[i - 1].y > tdata.cor[best - 1].y:
			best = i
	mbappeWatch = best
	if best > 0:
		players[best].AI.target = _mbappeWatchSpot()
		players[best].AI.atarget = players[best].AI.target

func _isMbappeWatch(pid):
	return pid > 0 and pid == mbappeWatch and opponent.isCorner and (Global.gameOn or state == teamState.LINEUP) and _mbappeId() >= 0

func _mbappeWatchSpot():
	var id = _mbappeId()
	var at = opponent.players[id].translation
	# Before the kick he is still walking out: use where their set-up sends him.
	if not Global.gameOn and opponent._isOutlet(id):
		at = opponent._outletSpot()
	var s = sign(dGoal.x)
	var x = s * max(at.x * s + WATCH_GAP * Global.ps, WATCH_HALFWAY * Global.ps)
	return Vector3(x, 0.0, at.z)

# --- Cover on our own corners -------------------------------------------------------------------
# Nobody sends the whole side up: two men wait just inside our own half until the corner is over.
# They come from the back of the shape, and the strongest headers there still go up.
const CORNER_COVER_MEN = 2
const CORNER_COVER_POOL = 4
const CORNER_COVER_DEPTH = 10.0
const CORNER_COVER_WIDE = 16.0
const CORNER_COVER_HOLD = 300       # frames of live play they hold for once it's struck
var cornerCover = []
var cornerCoverLive = 0           # frame the corner was struck, 0 while it's being set up

func _weakerInAir(a, b):
	return players[a].pStrength < players[b].pStrength

func _pickCornerCover():
	cornerCover = []
	cornerCoverLive = 0
	var need = CORNER_COVER_MEN
	var ids = []
	for i in range(1, Global.squad):
		if i == mbappeWatch:
			need -= 1
		elif _isLastMan(i):
			need -= 1
			cornerCover.append(i)
		elif players[i] != Game.kickTaker and players[i].carded < 2 and not arsenalStack.has(i) and not _isOutlet(i):
			ids.append(i)
	ids.sort_custom(self, "_deeperInShape")
	ids = ids.slice(0, min(CORNER_COVER_POOL, ids.size()) - 1) if ids.size() > 0 else []
	ids.sort_custom(self, "_weakerInAir")
	for k in range(min(need, ids.size())):
		cornerCover.append(ids[k])
	for id in cornerCover:
		players[id].AI.target = _cornerCoverSpot(id)
		players[id].AI.atarget = players[id].AI.target

func _isCornerCover(pid):
	if not cornerCover.has(pid):
		return false
	if not Global.gameOn:
		if cornerCoverLive > 0:
			cornerCover = []        # play has stopped again: the corner is over
			return false
		return state == teamState.LINEUP
	if cornerCoverLive == 0:
		cornerCoverLive = Engine.get_physics_frames()
	if Engine.get_physics_frames() - cornerCoverLive > CORNER_COVER_HOLD:
		cornerCover = []
		return false
	# While the other side has it they defend as normal.
	return not opponent.posession

func _cornerCoverSpot(pid):
	var z = 0.0
	if cornerCover.size() > 1:
		z = CORNER_COVER_WIDE * (1.0 if cornerCover[0] == pid else - 1.0)
	return Vector3(sign(dGoal.x) * CORNER_COVER_DEPTH * Global.ps, 0.0, z * Global.ps)

# Where everyone stands for our own corner or attacking free kick when we send them all up.
func _allUpSpot(pid):
	if _isLastMan(pid):
		return _lastManSpot()
	var slot = 0
	for i in range(1, pid):
		if not _isLastMan(i):
			slot += 1
	var s = ALL_UP_SPOTS[slot % ALL_UP_SPOTS.size()]
	return Vector3(goal.x - sign(goal.x) * s.x * Global.ps, 0.0, s.y)

func _packingBox():
	return tdata.packBox > 0.0 and _boxDropWeight() > 0.6

func _boxDropPos(p, pid):
	if pid == 0:
		return p
	var w = _boxDropWeight()
	if w <= 0.0:
		return p
	var shape = tdata.def[pid - 1]
	var deeper = 0
	for i in range(1, Global.squad):
		var other = tdata.def[i - 1].y
		if other > shape.y or (other == shape.y and i < pid):
			deeper += 1
	var depth = BOX_BACK_DEPTH if deeper < BLOCK_BACK_FOUR else BOX_REST_DEPTH
	var ballDepth = abs(Global.ballpos.x - dGoal.x)
	depth = min(depth * Global.ps, max(ballDepth - BOX_GOAL_SIDE * Global.ps, 6.0 * Global.ps))
	var width = p.z * BOX_SQUEEZE + Global.ballpos.z * BOX_BALL_SHIFT
	width = clamp(width, - BOX_MAX_WIDTH * Global.ps, BOX_MAX_WIDTH * Global.ps)
	var spot = Vector3(dGoal.x - sign(dGoal.x) * depth, p.y, width)
	# Never further from goal than the shape already had him.
	if abs(spot.x - dGoal.x) > abs(p.x - dGoal.x):
		spot.x = p.x
	return p.linear_interpolate(spot, w)

# Out of position while we're being attacked: sprint back.
func _boxDropSprint(pl):
	if _boxDropWeight() < 0.5:
		return false
	return (pl.translation - dGoal).length() > (Global.ballpos - dGoal).length() - BOX_GOAL_SIDE * Global.ps

# --- Guardiola-style defending (pepLine, counterPress, anchorId) ---------------------------
const ANCHOR_HALF_WIDTH = 12.0      # anchor stays within 12 units (~3.5 m) of the centre
const COUNTER_PRESS_FRAMES = 360    # 6 seconds at 60 physics frames a second
const PEP_MAX_GAP = 75.0            # back line no more than ~22 m (75 units) behind the midfield line
const PEP_DROP = 26.0               # drop ~8 m (26 units) when the carrier has clean time in midfield
const PEP_PRESSURE_RADIUS = 10.0    # "pressured" = one of ours within 10 units (~3 m) of the carrier
const PEP_CALM_FRAMES = 45          # clean time = unpressured for 0.75 seconds
const PEP_MIDFIELD_FROM = 90.0      # midfield band: 90-200 units from our goal
const PEP_MIDFIELD_TO = 200.0
var lostBallFrame = - 100000
var calmFrames = 0

func _counterPressing():
	if tactPress < 0 or _onTheBall() or opponent.pplayer == null:
		return false
	if tactPress > 0:
		# High press: hunt the ball anywhere outside our own third, all the time.
		return Global.ballpos.x * playDir > - 46.0 * Global.ps
	if tdata.counterPress <= 0.0:
		return false
	return Engine.get_physics_frames() - lostBallFrame < COUNTER_PRESS_FRAMES

# One of the counterPressers outfield players nearest the ball (the anchor holds his screen instead).
func _counterPresser(p):
	if p.myID == tdata.anchorId or _backLineHolds(p):
		return false
	var mine = p.translation.distance_squared_to(Global.ballpos)
	var nearer = 0
	for i in range(1, Global.squad):
		var mate = players[i]
		if mate != p and i != tdata.anchorId and not _backLineHolds(mate) and mate.translation.distance_squared_to(Global.ballpos) < mine:
			nearer += 1
	var men = max(tdata.counterPressers, 1)
	if tactPress > 0:
		men = max(men, min(men + HIGH_PRESS_EXTRA, HIGH_PRESS_MAX))
	return nearer < men

func _pepLine(line, ids):
	# Vertical compactness: never more than PEP_MAX_GAP behind the midfield line.
	var total = 0.0
	var count = 0
	for i in range(1, Global.squad):
		if not ids.has(i):
			total += abs(_getPlayPosRaw(i).x - dGoal.x)
			count += 1
	if count > 0:
		line = max(line, total / count - PEP_MAX_GAP)
	# While counter-pressing the line holds its height; no drop-off.
	if _counterPressing():
		calmFrames = 0
		return line
	# Drop-off: an opponent with clean, unpressured time on the ball in midfield.
	var carrier = opponent.pplayer
	var calm = false
	if carrier != null and ball._isTrapped():
		var depth = abs(carrier.translation.x - dGoal.x)
		if depth > PEP_MIDFIELD_FROM and depth < PEP_MIDFIELD_TO:
			calm = true
			for i in range(1, Global.squad):
				if players[i].translation.distance_to(carrier.translation) < PEP_PRESSURE_RADIUS:
					calm = false
					break
	calmFrames = calmFrames + 1 if calm else 0
	if calmFrames > PEP_CALM_FRAMES:
		line -= PEP_DROP * tdata.pepLine
	return line

# --- Normal-game back line ---------------------------------------------------------------
# Without the ball, the deepest defenders stand level with each other, goal-side of the ball,
# so attackers who drift beyond them are offside.
const LINE_DEFENDERS = 3
# Only players nearly as deep as the deepest defender belong to the line, never a midfielder.
const LINE_DEPTH_BAND = 0.06
const LINE_BALL_GAP = 4.0
const LINE_MIN_DEPTH = 12.0
var lineFrame = - 1
var lineX = 0.0

func _lineIds():
	var ids = []
	for i in range(1, Global.squad):
		ids.append(i)
	ids.sort_custom(self, "_deeperInShape")
	var deepest = tdata.def[ids[0] - 1].y
	var line = []
	# 9v9 sides can hold a back four; the depth band still keeps midfielders out of the line.
	for id in ids.slice(0, (LINE_DEFENDERS if Global.squad < 9 else LINE_DEFENDERS + 1) - 1):
		if deepest - tdata.def[id - 1].y <= LINE_DEPTH_BAND:
			line.append(id)
	return line

# The defenders who man-mark (manMark teams): the deepest three (four in 9v9) in the shape, with a
# looser depth band than the offside line so a full-back sitting a touch higher still counts.
const MARK_DEPTH_BAND = 0.1
func _markerIds():
	var ids = []
	for i in range(1, Global.squad):
		ids.append(i)
	ids.sort_custom(self, "_deeperInShape")
	var deepest = tdata.def[ids[0] - 1].y
	var res = []
	for id in ids.slice(0, (3 if Global.squad < 9 else 4) - 1):
		if deepest - tdata.def[id - 1].y <= MARK_DEPTH_BAND:
			res.append(id)
	return res

# --- Marking the box on crosses (crossMark) ---------------------------------------------------
# While the other side shapes to cross or the cross is in the air, each attacker near our box
# gets his own defender, most dangerous (nearest goal) first, so nobody arrives unmarked.
const CROSS_MARK_FROM = 90.0      # a wide carrier this close to our goal line may cross
const CROSS_MARK_CARRIER_WIDE = 35.0
const CROSS_MARK_DEPTH = 75.0     # attackers this close to our goal line get a marker
const CROSS_MARK_WIDTH = 60.0
const CROSS_MARK_GOALSIDE = 3.0
const CROSS_MARK_ATTACK = 14.0    # ball arriving this near his man: go and win it
var crossMarkFrame = - 1
var crossMarks = {}

func _crossThreat():
	if tdata.crossMark <= 0.0 or not Global.gameOn or isCorner or posession:
		return false
	if ball._isCrossing():
		return abs(Global.ballpos.x - dGoal.x) < CROSS_MARK_FROM * 1.4 * Global.ps
	var c = opponent.pplayer
	if not opponent.posession or c == null:
		return false
	return abs(c.translation.x - dGoal.x) < CROSS_MARK_FROM * Global.ps and abs(c.translation.z) > CROSS_MARK_CARRIER_WIDE * Global.ps

func _nearerOurGoal(a, b):
	return a.translation.distance_squared_to(dGoal) < b.translation.distance_squared_to(dGoal)

func _assignCrossMarks():
	var before = crossMarks
	crossMarks = {}
	var carrier = opponent.pplayer if opponent.posession else null
	var attackers = []
	for i in range(1, Global.squad):
		var o = opponent.players[i]
		if o != carrier and o.carded < 2 and abs(o.translation.x - dGoal.x) < CROSS_MARK_DEPTH * Global.ps and abs(o.translation.z) < CROSS_MARK_WIDTH * Global.ps:
			attackers.append(o)
	attackers.sort_custom(self, "_nearerOurGoal")
	var free = []
	for i in range(1, Global.squad):
		if players[i].carded < 2:
			free.append(i)
	# One man stays on the crosser.
	if carrier != null:
		var closer = - 1
		for id in free:
			if closer < 0 or players[id].translation.distance_squared_to(carrier.translation) < players[closer].translation.distance_squared_to(carrier.translation):
				closer = id
		free.erase(closer)
	for o in attackers:
		var best = - 1
		var bd = 1000000.0
		for id in free:
			var d = players[id].translation.distance_to(o.translation)
			# Stick with the man he already has rather than swapping every step.
			if before.get(id) == o:
				d *= 0.6
			if d < bd:
				bd = d
				best = id
		if best < 0:
			break
		crossMarks[best] = o
		free.erase(best)

func _crossMarkSpot(p):
	if not _crossThreat():
		return null
	if Engine.get_physics_frames() != crossMarkFrame:
		crossMarkFrame = Engine.get_physics_frames()
		_assignCrossMarks()
	var man = crossMarks.get(p.myID)
	if man == null:
		return null
	var land = Global.ballpos + Global.ballvel * 0.2
	land.y = 0.0
	if ball._isCrossing() and Vector2(land.x - man.translation.x, land.z - man.translation.z).length() < CROSS_MARK_ATTACK * Global.ps:
		return land
	var spot = man.translation + man.velocity * 0.2
	spot.y = 0.0
	var toGoal = dGoal - spot
	toGoal.y = 0.0
	return spot + toGoal.normalized() * CROSS_MARK_GOALSIDE

# --- Man marking every attacker (all sides, every mode) -----------------------------------------
# Whenever the other side has the ball, every outfield player who isn't pressing it picks up one
# attacker and stands goal-side of him, instead of holding a zonal spot or watching the ball.
# Attackers near the ball or between it and our goal are marked, the most dangerous (nearest our
# goal) first, so when they outnumber us the men left free are the ones furthest from goal. Any
# players left over keep their usual spot as cover. The keeper, stayUp outlets and poachers keep
# their jobs. Marks are held between reassignments so nobody swaps men every frame.
const MARK_ALL = true             # false turns the whole thing off
const MARK_BEHIND_BALL = 60.0     # attackers up to this far behind the ball (towards their goal) still get a man
const MARK_NEAR_BALL = 30.0       # as does any attacker this close to the ball
const MARK_MAX_DEPTH = 200.0      # nobody follows a man further than this from our goal
const MARK_TIGHT = 3.0            # goal-side gap on a man near the ball...
const MARK_LOOSE = 6.0            # ...and on a man far from it, leaning towards the ball
const MARK_LOOSE_FROM = 15.0      # the gap opens from this far from the ball...
const MARK_LOOSE_AT = 80.0        # ...to fully loose at this distance
const MARK_REASSIGN_FRAMES = 45   # full reassignment this often; in between a mark only changes when it's lost
const MARK_KEEP = 0.6             # on a reassignment, a player's distance to his own man counts this much
const MARK_SPRINT = 6.0          # further than this from his spot: sprint
# Packing the box: men in the box come first (nearest our goal), then those waiting around the edge.
const MARK_PACK_DEPTH = 70.0
const MARK_PACK_WIDTH = 70.0
const MARK_LEAD = 0.3             # seconds of his run to stay ahead of
var manMarksFrame = - 1
var manMarksFull = - 1000
var manMarks = {}                 # our player -> the attacker he marks

func _markingAll():
	if not MARK_ALL or not Global.gameOn or isCorner or opponent.isCorner or posession or ball._isCrossing():
		return false
	return opponent.posession or opponent.passto != null

# Free to pick up a man: not the one pressing the ball and not on another job.
func _canManMark(p):
	var id = p.myID
	if id == 0 or not p.isAI or p.carded > 1 or p == closest or p.AI.state != p.AI.pstate.PLAYING:
		return false
	if _isStayUp(id) or _isPoacher(id) or _parkSteps(p) or _inWall(p):
		return false
	if _counterPressing() and _counterPresser(p):
		return false
	return _pressTrapSpot(p) == null and not _trackPresser(p)

# Worth marking: near the ball, or between it and our goal.
func _markable(o, carrier):
	if o == carrier or o.carded > 1:
		return false
	var depth = abs(o.translation.x - dGoal.x)
	if depth > (LOW_BLOCK_MARK_DEPTH if tactPress < 0 else MARK_MAX_DEPTH) * Global.ps:
		return false
	if _parkedBus():
		return depth < PARK_MARK_DEPTH * Global.ps and abs(o.translation.z) < PARK_MARK_WIDTH * Global.ps
	# Packing the box: nobody is followed further out than its edge.
	if _packingBox() and (depth > MARK_PACK_DEPTH * Global.ps or abs(o.translation.z) > MARK_PACK_WIDTH * Global.ps):
		return false
	if depth <= abs(Global.ballpos.x - dGoal.x) + MARK_BEHIND_BALL * Global.ps:
		return true
	return o.translation.distance_to(Global.ballpos) < MARK_NEAR_BALL * Global.ps

func _assignManMarks():
	var carrier = opponent.pplayer if opponent.posession else null
	var attackers = []
	for i in range(1, Global.squad):
		if _markable(opponent.players[i], carrier):
			attackers.append(opponent.players[i])
	attackers.sort_custom(self, "_nearerOurGoal")
	var free = []
	for i in range(1, Global.squad):
		if _canManMark(players[i]):
			free.append(players[i])
	var before = manMarks
	manMarks = {}
	var full = Engine.get_physics_frames() - manMarksFull >= MARK_REASSIGN_FRAMES
	if full:
		manMarksFull = Engine.get_physics_frames()
	else:
		# Between reassignments everyone keeps his man while both are still in it.
		for p in before:
			var o = before[p]
			if free.has(p) and attackers.has(o):
				manMarks[p] = o
				free.erase(p)
				attackers.erase(o)
	for o in attackers:
		var best = null
		var bd = 1000000.0
		for p in free:
			var d = p.translation.distance_to(o.translation)
			if before.get(p) == o:
				d *= MARK_KEEP
			if d < bd:
				bd = d
				best = p
		if best == null:
			break
		manMarks[best] = o
		free.erase(best)
	if full:
		_swapMarks()

# Two markers trade men when that saves the pair of them running.
func _swapMarks():
	var ps = manMarks.keys()
	for a in range(ps.size()):
		for b in range(a + 1, ps.size()):
			var oa = manMarks[ps[a]]
			var ob = manMarks[ps[b]]
			var now = max(ps[a].translation.distance_to(oa.translation), ps[b].translation.distance_to(ob.translation))
			var then = max(ps[a].translation.distance_to(ob.translation), ps[b].translation.distance_to(oa.translation))
			if then < now * 0.85:
				manMarks[ps[a]] = ob
				manMarks[ps[b]] = oa

# Where this player stands to mark his man, or null when he has none.
func _manMarkAllSpot(p):
	if not _markingAll():
		return null
	if Engine.get_physics_frames() != manMarksFrame:
		manMarksFrame = Engine.get_physics_frames()
		_assignManMarks()
	var man = manMarks.get(p)
	if man == null:
		return null
	var at = man.translation + man.velocity * MARK_LEAD
	at.y = 0.0
	var bp = Global.ballpos
	bp.y = 0.0
	var loose = smoothstep(MARK_LOOSE_FROM * Global.ps, MARK_LOOSE_AT * Global.ps, at.distance_to(bp))
	var toGoal = dGoal - at
	toGoal.y = 0.0
	var dir = (toGoal.normalized() + (bp - at).normalized() * 0.5 * loose).normalized()
	return at + dir * lerp(MARK_TIGHT, MARK_LOOSE, loose)

# --- The touchline trap (pressTrap) -----------------------------------------------------------
# The block holds its shape until their man on the ball, in their own half, is out wide or
# turned towards his own goal. Then the striker curves in to shut the way back and across,
# the nearest player behind goes tight and the next one closes the inside.
const PRESS_TRAP_WIDE = 45.0
const PRESS_TRAP_TURNED = 3.0     # carrying it back towards his own goal at least this fast
const PRESS_TRAP_CURVE = 10.0

func _pressTrapOn():
	if tdata.pressTrap <= 0.0 or tactPress < 0 or not Global.gameOn or isCorner or posession or not opponent.posession:
		return false
	var c = opponent.pplayer
	if c == null or c.myID == 0 or abs(c.translation.x - dGoal.x) < 140.0 * Global.ps:
		return false
	return abs(c.translation.z) > PRESS_TRAP_WIDE * Global.ps or c.velocity.x * playDir > PRESS_TRAP_TURNED

func _pressTrapSpot(p):
	if not _pressTrapOn():
		return null
	var c = opponent.pplayer
	var back = _markerIds()
	var striker = - 1
	for i in range(1, Global.squad):
		if not back.has(i) and players[i].carded < 2 and (striker < 0 or tdata.def[i - 1].y < tdata.def[striker - 1].y):
			striker = i
	if striker < 0:
		return null
	var at = c.translation + c.velocity * 0.2
	at.y = 0.0
	if p.myID == striker:
		var way = opponent.players[0].translation - c.translation
		way.y = 0.0
		var inside = Vector3(0.0, 0.0, - sign(c.translation.z))
		return at + (way.normalized() + inside).normalized() * PRESS_TRAP_CURVE
	if back.has(p.myID):
		return null
	var mine = p.translation.distance_squared_to(c.translation)
	var nearer = 0
	for i in range(1, Global.squad):
		if i != striker and i != p.myID and not back.has(i) and players[i].translation.distance_squared_to(c.translation) < mine:
			nearer += 1
	if nearer == 0:
		return at
	if nearer == 1:
		return at + Vector3( - playDir * 8.0, 0.0, - sign(c.translation.z) * 9.0)
	return null

func _deeperInShape(a, b):
	return tdata.def[a - 1].y > tdata.def[b - 1].y

const TRAP_REACH = 14.0
const TRAP_STEP = 3.0

# Step the line up past any attacker who is just onside near it, so he is left offside.
func _springTrap(line):
	var reach = TRAP_REACH * tdata.offsideTrap
	var stepped = line
	for i in range(1, Global.squad):
		var o = opponent.players[i]
		if o == opponent.pplayer or o.carded > 1:
			continue
		var depth = abs(o.translation.x - dGoal.x)
		if depth >= line and depth <= line + reach:
			stepped = max(stepped, depth + TRAP_STEP)
	return min(stepped, line + reach + TRAP_STEP)

func _holdLine(p, pid):
	if Global.elevenMode or not Global.gameOn or isCorner or _onTheBall():
		return p
	var ids = _lineIds()
	if not ids.has(pid) or players[pid] == pplayer:
		return p
	if Engine.get_physics_frames() != lineFrame:
		lineFrame = Engine.get_physics_frames()
		var total = 0.0
		for id in ids:
			total += _keepOnside(_tactShift(_getPlayPosRaw(id), id), id).x
		var line = abs(total / ids.size() - dGoal.x)
		var ballDepth = abs(Global.ballpos.x - dGoal.x)
		if tdata.offsideTrap > 0.0:
			line = _springTrap(line)
		if tdata.pepLine > 0.0:
			line = _pepLine(line, ids)
		line = max(min(line, ballDepth - LINE_BALL_GAP), LINE_MIN_DEPTH)
		lineX = dGoal.x - sign(dGoal.x) * line
	return Vector3(lineX, p.y, p.z)

# --- A level back line ------------------------------------------------------------------------
# While the other side has the ball upfield, every defender stands at the same depth, whoever
# he is marking: one man dropping off on his own plays every attacker onside. They are free to
# drop once the pass is played, near their own box, or to engage a carrier right on them.
const LINE_FREE_DEPTH = 60.0
const LINE_ENGAGE = 15.0
var flatFrame = - 1
var flatDepth = 0.0

func _flatLine(t, p):
	if Global.elevenMode or not Global.gameOn or isCorner or posession or not opponent.posession or opponent.pplayer == null:
		return t
	var ids = _markerIds()
	if not ids.has(p.myID) or _isMbappeWatch(p.myID):
		return t
	var ballDepth = abs(Global.ballpos.x - dGoal.x)
	if ballDepth < LINE_FREE_DEPTH * Global.ps or _crossThreat():
		return t
	if p.translation.distance_to(opponent.pplayer.translation) < LINE_ENGAGE * Global.ps:
		return t
	if Engine.get_physics_frames() != flatFrame:
		flatFrame = Engine.get_physics_frames()
		var depths = []
		for id in ids:
			depths.append(abs(_getPlayPos(id).x - dGoal.x))
		depths.sort()
		# The middle one (of two, the higher), so one deep spot can't drag the line back.
		flatDepth = depths[int(depths.size() * 0.5)]
		flatDepth = max(min(flatDepth, ballDepth - LINE_BALL_GAP), LINE_MIN_DEPTH)
	# Only dropping off behind the line plays anyone onside. A defender whose man is in front of it
	# steps up and goes tight on him.
	var stepped = abs(t.x - dGoal.x)
	if stepped > flatDepth and manMarks.has(p) and _markingAll():
		return t
	t.x = dGoal.x - sign(dGoal.x) * flatDepth
	return t

func _getPlayPosRaw(pid):
	if Global.elevenMode:
		var boxRun = _boxRun(pid)
		if boxRun != null:
			return boxRun
	
	var dp = Global.ballpos + Global.ballvel * 0.2
	var blerp = smoothstep( - 135 * Global.ps, 150 * Global.ps, dp.x * playDir)
	if tdata.unitShape > 0.0:
		if not _onTheBall():
			# Without the ball a unit-shape team drops into its deep shape wherever the ball is.
			return _getDefendPos(pid)
		blerp = max(blerp, smoothstep( - 60 * Global.ps, 30 * Global.ps, dp.x * playDir) * tdata.unitShape)
	if momentum:
		var zlerp = smoothstep(0, 80 * Global.ps, abs(dp.z))
		pp1.x = lerp(formation[pid].x + 20 * playDir, formation[pid + Global.squad].x + 10.0 * playDir, smoothstep(0.0, 0.5, blerp))
		pp1.z = lerp(formation[pid].y, formation[pid + Global.squad].y, smoothstep(0.0, 0.5, blerp))
		
		pp1.x = lerp(pp1.x, formation[pid + 2 * Global.squad].x + 10 * playDir, smoothstep(0.5, 1.0, blerp))
		pp1.z = lerp(pp1.z, formation[pid + 2 * Global.squad].y, smoothstep(0.5, 1.0, blerp))
		pp1.z += zlerp * 20.0 * sign(dp.z) * approach
		return pp1
	else:
		
		pp1.x = lerp(formation[pid].x - 5.0 * playDir, formation[pid + Global.squad].x - 25.0 * playDir, smoothstep(0.0, 0.5, bias(blerp, 0.5)))
		pp1.z = lerp(formation[pid].y, formation[pid + Global.squad].y, smoothstep(0.0, 0.5, blerp))
		pp1.x = lerp(pp1.x, formation[pid + 2 * Global.squad].x - 40.0 * playDir, smoothstep(0.5, 1.0, bias(blerp, 0.3)))
		pp1.z = lerp(pp1.z, formation[pid + 2 * Global.squad].y, smoothstep(0.5, 1.0, blerp))
		
		var zlerp = smoothstep(0, 80 * Global.ps, abs(dp.z - pp1.z))
		
		pp1.z += zlerp * 12.0 * sign(dp.z - pp1.z)
	
	
		return pp1

func _getSupportPos(pid):
	return _holdForCross(_keepOnside(_crashPos(_getSupportPosRaw(pid), pid), pid), pid)

# A wide team-mate carrying the ball inside the last two grass stripes (the final ~29 units
# before the goal line) is about to cross: everyone else may run in, but only up to 12 units
# from the goal line. Once the ball is crossed nobody holds the ball, so they attack it as normal.
const CROSS_HOLD_DEPTH = 29.0
const CROSS_HOLD_WIDE = 40.0
const CROSS_HOLD_LINE = 12.0
func _playerName(pid):
	var pp = tdata.get("player" + str(pid)) if tdata else null
	return pp.get("name", "") if typeof(pp) == TYPE_DICTIONARY else ""

func _crossHoldActive():
	var c = ball.player
	if c == null or c.get("myTeam") != self:
		return false
	var toLine = 140.0 * Global.ps - c.translation.x * playDir
	return toLine < CROSS_HOLD_DEPTH * Global.ps and abs(c.translation.z) > CROSS_HOLD_WIDE * Global.ps

func _holdForCross(p, pid):
	if pid == 0 or not _crossHoldActive() or players[pid] == ball.player:
		return p
	# Attackers may keep going in, but no closer than CROSS_HOLD_LINE to the goal line: right
	# in front of the keeper for a low ball across, without running past it.
	var limit = 140.0 * Global.ps - CROSS_HOLD_LINE * Global.ps
	if p.x * playDir > limit:
		p.x = limit * playDir
	return p

func _getSupportPosRaw(pid):
	if Global.elevenMode:
		var boxRun = _boxRun(pid)
		if boxRun != null:
			return boxRun
	
	var z = zone
	if tdata.unitShape > 0.0 and _onTheBall() and z < 3 and Global.ballpos.x * playDir > - 40 * Global.ps:
		z = 3
	var posid = pid + (z - 1) * Global.squad
	
	
	
	
	if z == 1:
		var posid2 = pid + Global.squad
		var mxr = 1.0 - smoothstep(40 * Global.ps, 150 * Global.ps, abs(Global.ballpos.x))
		return (Vector3(formation[posid].x, 0, formation[posid].y) * (1.0 - mxr) + Vector3(formation[posid2].x, 0, formation[posid2].y) * mxr)
	elif z == 2:
		var posid2 = pid + 2 * Global.squad
		var mxr = 0.6 + smoothstep( - 40 * Global.ps, 40 * Global.ps, (Global.ballpos.x) * - playDir) * 0.4
		return (Vector3(formation[posid].x, 0, formation[posid].y) * mxr + Vector3(formation[posid2].x, 0, formation[posid2].y) * (1.0 - mxr))
	else:
		var posid2 = pid + Global.squad
		var mxr = 0.6 + smoothstep(40 * Global.ps, 100 * Global.ps, abs(Global.ballpos.x)) * 0.4
		return Vector3(formation[posid].x, 0, formation[posid].y) * mxr + Vector3(formation[posid2].x, 0, formation[posid2].y) * (1.0 - mxr)

func _getPosessionPos( var pid, var pos, var tforce):
	
	
	
	
	
	
	
	
	
	
	if (ptarget - pos).length_squared() < 360 or tforce:
		
		var pgoal = Vector3(playDir * 130.0 * Global.ps, 0.0, formation[pid + 2 * Global.squad].y)
		pgoal = lerp(goal * 0.8, pgoal, smoothstep(12, 32, (pos.x - pgoal.x)))
		
		
		ptarget = pos - (pos - pgoal) * 0.33
		var poff = rand_range( - 1.0, 1.0)
		poff = lerp(poff, abs(poff), approach)
		ptarget.z += sign(ptarget.z) * poff * 12
		ptarget.z = max( - 90 * Global.ps, min(ptarget.z, 90 * Global.ps))
	
	return ptarget

func _getDefendPos(pid):
	if _isMbappeWatch(pid):
		return _mbappeWatchSpot()
	
	var posid = pid + (zone - 1) * Global.squad
	var ppos
	var bp = Global.ballpos + Global.ballvel * 0.2
	if zone == 3:
		posid = pid + Global.squad
		var posid2 = posid
		var mxr = (smoothstep(100 * Global.ps, 160 * Global.ps, abs(bp.x))) * 0.25
		ppos = (Vector3(formation[posid2].x, 0, formation[posid2].y) * (1.0 - mxr) + Vector3(formation[posid].x, 0, formation[posid].y) * mxr)
	elif zone == 2:
		
		var posid2 = pid
		var mxr = smoothstep( - 40 * Global.ps, 40 * Global.ps, (bp.x) * - playDir)
		ppos = (Vector3(formation[posid].x, 0, formation[posid].y) * (1.0 - mxr)) + (Vector3(formation[posid2].x, 0.0, formation[posid2].y) * (mxr))
	else:
		
		ppos = Vector3(formation[posid].x, 0, formation[posid].y)
		
			
		
	if tdata.unitShape > 0.0:
		var unitPos = Vector3(formation[pid].x, 0, formation[pid].y)
		if tdata.midBlock > 0.0:
			unitPos = _blockByDepth(pid)
		ppos = ppos.linear_interpolate(unitPos, tdata.unitShape)
	var adjust = 10
	if sign(Global.ballpos.z) == sign(ppos.z):
		adjust = 20
	
	
	var diff = bp.z - ppos.z
	ppos.y = 0.0
	ppos.z += clamp(diff, - adjust, adjust)
	return ppos


# Where a mid-block side stands without the ball, given how far the ball is from its goal.
const BLOCK_BACK_FOUR = 4
const BLOCK_DEFENDERS_UP = 0.1
const BLOCK_OTHERS_UP = 0.3
const BLOCK_OWN_HALF = 0.52

func _blockByDepth(pid):
	var shape = tdata.def[pid - 1]
	var ballDepth = abs(Global.ballpos.x - dGoal.x)
	var far = smoothstep(80.0 * Global.ps, 200.0 * Global.ps, ballDepth) * tdata.midBlock
	var close = 1.0 - smoothstep(40.0 * Global.ps, 90.0 * Global.ps, ballDepth)
	# The four deepest in the shape (ties to whoever is listed first) are the back four.
	var deeper = 0
	for i in range(1, Global.squad):
		var other = tdata.def[i - 1].y
		if other > shape.y or (other == shape.y and i < pid):
			deeper += 1
	var up = BLOCK_DEFENDERS_UP if deeper < BLOCK_BACK_FOUR else BLOCK_OTHERS_UP
	var y = max(shape.y - up * far, BLOCK_OWN_HALF)
	y = lerp(y, y + (1.0 - y) * 0.4, close)
	var x = lerp(shape.x, 0.5 + (shape.x - 0.5) * 0.75, close)
	if playDir == 1:
		return Vector3(range_lerp(y, 0, 1, 150 * Global.ps, - 150 * Global.ps), 0, range_lerp(x, 0, 1, - 100 * Global.ps, 100 * Global.ps))
	return Vector3(range_lerp(y, 0, 1, - 150 * Global.ps, 150 * Global.ps), 0, range_lerp(x, 0, 1, 100 * Global.ps, - 100 * Global.ps))

func _getDefendFKPos(pid):
	
	var posid = pid + (zone - 1) * Global.squad
	
	if tdata.setPieceOutlet != "" and Game.resetPos.x * sign(dGoal.x) > 0.0:
		if _isOutlet(pid):
			return _outletSpot()
		if pid != 3 and pid != 4:
			return _lockdownMark(pid)
	
	if Game.fkend == playDir:
		
		match pid:
			1, 2:
				
				return _getDefendPos(pid)
				
				
			_:
				
				var cb = Game.resetPos - dGoal
				
				cb.y = 0
				return Game.resetPos - (28.0 * cb.normalized()) + (cb.normalized().cross(Vector3.UP) * 3.5 * (pid - 4.5))
	elif Game.fkend == 0:
		
		var posid2 = pid
		return Vector3(lerp(formation[posid].x, formation[posid2].x, 0.85), 0, lerp(formation[posid].y, formation[posid2].y, 0.85))
	else:
		var posid2 = pid + Global.squad
		return (Vector3(formation[posid].x, 0, formation[posid].y) * 0.25 + Vector3(formation[posid2].x, 0, formation[posid2].y) * 0.75)
	

func _getPenPosition(pid):
	# The taker is always the last player (Team._penalty sets kickTaker that way): stand behind
	# the ball. In 8v8 that's player 7, so player 6 joins the others on the edge of the box.
	# The taker stands behind the ball; if that's a designated taker, the last player takes his
	# usual spot instead.
	var taker = Global.squad - 1
	if Game.kickTaker != null and is_instance_valid(Game.kickTaker) and Game.kickTaker.get("myTeam") == self:
		taker = Game.kickTaker.myID
	if pid == taker:
		return Vector3(Game.penend * - 91 * Global.ps, 0, 0)
	if pid == Global.squad - 1:
		pid = taker
	if pid == 6:
		return Vector3(Game.penend * - 70 * Global.ps, 0, 14)
	match pid:
		1, 2:
			return _getSupportPos(pid)
		3:
			return Vector3(Game.penend * - 81 * Global.ps, 0, 25)
		4:
			return Vector3(Game.penend * - 66 * Global.ps, 0, 0)
		5:
			return Vector3(Game.penend * - 81 * Global.ps, 0, - 25)
		6:
			return Vector3(Game.penend * - 91 * Global.ps, 0, 0)
	
		_:
			return _getSupportPos(pid)
func _getPenDPosition( var pid):
	match pid:
		1:
			return Vector3(Game.penend * - 82 * Global.ps, 0, 23)
		2:
			return Vector3(Game.penend * - 67 * Global.ps, 0, 3)
		3:
			return Vector3(Game.penend * - 82 * Global.ps, 0, - 23)
		_:
			# Everyone else waits along the edge of the box, never in the way of the kick.
			var side = 1.0 if pid % 2 == 0 else - 1.0
			return Vector3(Game.penend * - 76 * Global.ps, 0, side * (42 + 8 * int((pid - 4) / 2)))

func _getShootoutPosition( var pid):
	var pt = 1.0
	if teamID == 2:
		pt = - 1.0
	return Vector3(0.0, 0.0, 10 + pid * 4.5) * pt
const LOCKDOWN_REACH = 40.0

func _closerToOurGoal(a, b):
	return a.translation.distance_squared_to(dGoal) < b.translation.distance_squared_to(dGoal)

func _lockdownMark(pid):
	var threats = []
	for i in range(1, Global.squad):
		var o = opponent.players[i]
		if o != Game.kickTaker and o.carded < 2 and not (tdata.setPieceOutlet != "" and opponent._isLastMan(i)):
			threats.append(o)
	if threats.empty():
		return _getDefendPos(pid)
	threats.sort_custom(self, "_closerToOurGoal")
	var slot = pid - 1
	var o = threats[slot % threats.size()]
	var toGoal = dGoal - o.translation
	toGoal.y = 0.0
	toGoal = toGoal.normalized()
	var spot = o.translation + toGoal * 3.5
	if slot >= threats.size():
		spot = o.translation + toGoal * 2.5 + toGoal.cross(Vector3.UP) * (2.5 if slot % 2 == 0 else - 2.5)
	var fromGoal = spot - dGoal
	fromGoal.y = 0.0
	if fromGoal.length() > LOCKDOWN_REACH:
		spot = dGoal + fromGoal.normalized() * LOCKDOWN_REACH
	spot.y = 0.0
	return spot

# --- Defending a corner ---------------------------------------------------------------------------
const CORNER_UP_MAX = 2             # nobody leaves more men than this upfield at a corner against them
const CORNER_UP_DEPTH = 12.0        # they wait this far inside our own half...
const CORNER_UP_WIDE = 24.0         # ...either side of the middle
const CORNER_LINE_ROOM = 2.0        # markers stay this far in front of the goal line
var cornerUp = []
var cornerSpare = []                # doubling up on a man somebody else already marks

# Who stays up at a corner against us: the named outlet and the men furthest forward in the shape.
# Lockdown sides bring everyone back but the named outlet.
func _pickCornerUp():
	cornerUp = []
	var ids = []
	for i in range(1, Global.squad):
		if players[i].carded > 1:
			continue
		if _isOutlet(i):
			cornerUp.append(i)
		else:
			ids.append(i)
	if tdata.cornerLockdown > 0.0:
		return
	ids.sort_custom(self, "_deeperInShape")
	while cornerUp.size() < CORNER_UP_MAX and not ids.empty():
		cornerUp.append(ids.pop_back())

func _cornerUpSpot(pid):
	if _isOutlet(pid):
		return _outletSpot()
	var side = 1.0 if cornerUp.find(pid) == 0 else - 1.0
	return Vector3(sign(dGoal.x) * CORNER_UP_DEPTH, 0.0, side * CORNER_UP_WIDE) * Global.ps

func _targetNearerOurGoal(a, b):
	return opponent.players[a].AI.target.distance_squared_to(dGoal) < opponent.players[b].AI.target.distance_squared_to(dGoal)

# Staying on halfway at their own corner: nobody follows him there.
func _staysBackAtCorner(i):
	return opponent.cornerCover.has(i) or i == opponent.mbappeWatch or opponent._isLastMan(i)

# Gives everyone who is back an attacker, the ones heading nearest our goal first and to whoever is
# closest. Once they all have a man, the spare defenders double up in the same order.
func _assignCornerMarks():
	cornerMark.clear()
	cornerSpare = []
	var threats = []
	for i in range(1, Global.squad):
		var o = opponent.players[i]
		if o != Game.kickTaker and o.carded < 2 and not _staysBackAtCorner(i):
			threats.append(i)
	threats.sort_custom(self, "_targetNearerOurGoal")
	var free = []
	for i in range(1, Global.squad):
		if players[i].carded < 2 and not cornerUp.has(i):
			free.append(i)
	if threats.empty():
		return
	var slot = 0
	while not free.empty():
		var id = threats[slot % threats.size()]
		var at = opponent.players[id].AI.target
		var best = free[0]
		for f in free:
			if players[f].translation.distance_squared_to(at) < players[best].translation.distance_squared_to(at):
				best = f
		free.erase(best)
		cornerMark[best] = id
		if slot >= threats.size():
			cornerSpare.append(best)
		slot += 1

func _cornerMarkSpot(pid):
	var o = opponent.players[cornerMark[pid]]
	var toGoal = dGoal - o.translation
	toGoal.y = 0.0
	toGoal = toGoal.normalized()
	var spot = o.translation + toGoal * 3.5
	if cornerSpare.has(pid):
		spot = o.translation + toGoal * 2.5 + toGoal.cross(Vector3.UP) * (2.5 if cornerSpare.find(pid) % 2 == 0 else - 2.5)
	var fromGoal = spot - dGoal
	fromGoal.y = 0.0
	if fromGoal.length() > LOCKDOWN_REACH:
		spot = dGoal + fromGoal.normalized() * LOCKDOWN_REACH
	spot.x = sign(dGoal.x) * min(spot.x * sign(dGoal.x), abs(dGoal.x) - CORNER_LINE_ROOM)
	spot.y = 0.0
	return spot

func _getMarkPosition( var pid):
	if _isMbappeWatch(pid):
		return _mbappeWatchSpot()
	if isCorner and not Global.elevenMode and cornerMark.has(pid):
		return _cornerMarkSpot(pid)
	
	if Global.elevenMode and isCorner:
		if cornerMark.has(pid):
			return opponent.players[cornerMark[pid]].translation + Vector3(playDir * - 4, 0, 0)
		return _getDefendPos(pid)
	
	var op = pid + 1
	
	if not isCorner:
		op = pid + 3
		
	if opponent.players[op] == Game.kickTaker or opponent.players[op].carded > 1:
		return _getDefendPos(pid)
		
	return opponent.players[op].translation + Vector3(playDir * - 4, 0, 0)
	
	
func _ballFree():
	
	pass
	
func _lostPosession( var moment):
	
	
	posession = false
	pplayer = null
	passto = null
	
	momentum = moment
	lostBallFrame = Engine.get_physics_frames()
	
	setDefend()
	

func _onPosession(id):
	
	if not Global.gameOn:
		return
		
	posession = true
	momentum = true
	passto = null
	_touched(id)
	
	Game._setCurrentPlayer(teamID, id)
	if ( not AIteam):
		_switchPControl(players[id])
	pplayer = players[id]
	closest = pplayer
	if AIteam:
		_getPosessionPos(id, pplayer.translation, true)
	setAttack()
	opponent._lostPosession(false)
	
# Is this the one player locked to you?
func _isLocked(p):
	return lockId >= 0 and p != null and p.myID == lockId

# You play for this side, whether you run all of it or just your own player.
func _isHumanSide():
	return not AIteam or lockId >= 0

func _lockPlayer(playerName):
	for i in range(1, Global.squad):
		if _nameOf(i) == playerName:
			lockId = i
			players[i].careerLock = true
			# No move assist at all, whatever the setting says.
			players[i].assist = false
			players[i].indicator.visible = true
			Game._setCurrentPlayer(teamID, i)
			return

const CALL_LOFT_MIN = 22.0      # closer than this there's no room to lift it

# A long ball for you to run on to: at your feet if you're standing, dropped short of you so it
# bounces into your path if you're running.
func _lobToStar(from):
	var me = players[lockId]
	var spot = from._lobLanding(me) if from.has_method("_lobLanding") else _safePassSpot(me.translation + me.velocity, me)
	var pd = spot - ball.translation
	pd.y = 0
	pd = me._capLob(pd)
	var hang = me._loftFlightTime(pd.length())
	ball._loftBall(ball._lobVelocity(pd, hang), from)
	# Flies like the big-pitch lobs: it clears defenders and lands where it was aimed.
	ball.passGuard = true
	ball.loftFlight = true
	ball.lobbed = true

# The keeper launches it straight to you. False if you're not open (he distributes as usual).
func _keeperLob(keeper):
	if not _starOpen(0):
		return false
	var me = players[lockId]
	passto = me
	pplayer = me
	passDir = me.translation - ball.translation
	me.AI._receivePass(ball.translation, passDir, 0)
	_lobToStar(keeper)
	opponent.pressTarget(me, true)
	posession = false
	momentum = true
	opponent.momentum = false
	return true
# Player career: the whole side plays for you. A team-mate holds the ball only this long (seconds)
# before finding you, unless you're offside.
const FEED_AFTER = 0.2
const FEED_THROW_RANGE = 70.0
var feedT = 0.0

# Can your player be passed to by squad id fromId right now?
func _starOpen(fromId):
	if lockId < 0 or fromId == lockId:
		return false
	var me = players[lockId]
	return me.carded < 2 and not _isOffsidePosition(me)

func _feedStar(delta):
	var h = pplayer
	if not (posession and h != null and h.myID > 0 and h.AI._hasBall() and _starOpen(h.myID)):
		feedT = 0.0
		return
	feedT += delta
	if feedT >= FEED_AFTER:
		feedT = 0.0
		_callForPass(players[lockId])

# You call for the ball: whoever on your side has it plays it to you.
func _callForPass(me):
	var holder = pplayer
	if not posession or holder == null or holder == me or holder.myID == 0 or not holder.AI._hasBall():
		return false
	var pd = me.translation + me.velocity * me.dSmart - holder.ball.translation
	pd.y = 0
	var dist = pd.length()
	posession = false
	passDir = pd
	pplayer = me
	passto = me
	me.AI._receivePass(holder.translation, pd, 0)
	opponent.pressTarget(me, false)
	# Kick and run: anything but a short one goes long, over the top.
	if dist > CALL_LOFT_MIN:
		_lobToStar(holder)
	else:
		holder.ball._passBall(pd * 1.5, holder)
	holder.AI._losePosession()
	return true

func _touched(id):
	if opponent:
		opponent.touches.clear()
	if touches.empty() or touches[-1] != id:
		touches.append(id)
		if touches.size() > 3:
			touches.pop_front()

# The last team-mate on the ball before the scorer, or -1 for a solo goal.
func _assistFor(scorerId):
	for i in range(touches.size() - 1, -1, -1):
		if touches[i] != scorerId:
			return touches[i]
	return -1

func _switchPControl( var p):

	if AIteam or p == null:
		return
	
	for i in range(0, Global.squad):
		if (i != p.myID):
			players[i]._loseControl()
			players[i].AI.isHuman = false

	if not Global.gameOn:
		return
	
	cplayer = p
	closest = p
	cplayer._controlMe()
	Game._setCurrentPlayer(teamID, p.myID)
	
func _goal_scored():
	
	state = teamState.GOAL
	
	wescored = true
	if scorer == null:
		scorer = ball.shooter.myID
	celeb = int(rand_range(0, 5))
	pplayer = players[scorer]
	for i in range(0, players.size()):
		players[i].AI._celebrate(pplayer)
	
	if ( not AIteam):
		_switchPControl(pplayer)
	
		
	return pplayer
	
func _goal_conceded():
	state = teamState.CONCEDED
	
	for i in range(0, Global.squad):
		players[i].AI._conceded()
	wescored = false
func _setZone(z):
	zone = z
	


func noopState():
	pass
	
func lineupState():
	var pready = 0
	if Global.teamsReady[teamID - 1]:
		return
	for i in range(0, Global.squad):
		
		# Your career player roams where he likes: nobody waits for him or takes him over.
		var yours = players[i].get("careerLock") == true and not players[i].isAI
		if yours or (players[i].translation - players[i].AI.target).length() < 6:
			pready += 1
		if not players[i].isAI and not yours and players[i] != Game.ref.offender:
			players[i]._loseControl()
		if players[i].carded > 1:
			pready += 1
		
		players[i].AI._checkLineup()
	
			
		
	if pready > Global.squad - 1:
		Global.teamsReady[teamID - 1] = true
	
	if (Game.kickTaker.translation - Game.kickTaker.AI.target).length() < 6.0:
		Global.teamsReady[teamID - 1] = true
		
	
		
		
		
	
	
func defendState():
	
	if ( not Global.gameOn) or ball._isCaught():
		return
	var close = null






	if AIteam:
		
		close = _closestDPToBall()
		
		
	elif Global.pswitch < 1:
		close = _closestPToBallDir()
	else:
		close = closest
	
	if close != closest and closest and close:
		closest.AI._forceDefend()
	closest = close
	
	if (closest) and closest != cplayer:
		if ( not AIteam):
			_switchPControl(closest)
		else:
			closest.AI._press()
	
	elif cplayer and cplayer.isAI:
		if not AIteam:
			cplayer._controlMe()
			closest = cplayer
		else:
			cplayer.AI._press()
	
	
	for i in range(1, Global.squad):
		players[i].AI._updatePosition()
		
func attackState():
	if not Global.gameOn:
		return
	for i in range(1, Global.squad):
		players[i].AI._updatePosition()
		
	if (ball._isFree()):
		var close = null
		if AIteam:
			close = _closestPToBall()
		elif Global.pswitch < 1:
			close = _closestPToBallDir()
		else:
			close = closest
		if (close != closest) and close:
			if closest and closest.myID != 0:
				closest.AI._forceAttack()
		
		closest = close
		if closest:
			if ( not AIteam):
				if closest != cplayer or closest.isAI:
					_switchPControl(closest)
			else:
				closest.AI._press()
			
func playState():
	if not Global.gameOn:
		return
	for i in range(1, Global.squad):
		players[i].AI._updatePosition()
	print("WTF!")
	if (ball._isFree()):
		var close = null
		if AIteam:
			close = _closestPToBall()
		elif Global.pswitch < 1:
			close = _closestPToBallDir()
		else:
			close = closest
		if (close != closest) and close:
			if closest and closest.myID != 0:
				closest.AI._forceAttack()
		
		closest = close
		if closest:
			if ( not AIteam):
				if closest != cplayer or closest.isAI:
					_switchPControl(closest)
			else:
				closest.AI._press()


func _halfTime():
	state = teamState.HALFTIME
	posession = false
	for player in players:
		player.AI._pause()
		# everyone comes out for the second half fresh
		if player.get("stamina") != null:
			player.stamina = 1.0
		
func _fullTime( var wewon):
	state = teamState.ENDGAME
	if wewon:
		scorer = players[0].myID
		Game.goalscorer = players[0]
		for player in players:
			player.AI._celebrate(players[0])
			player.set_process(true)
			player.set_physics_process(true)
		if not AIteam:
			_switchPControl(players[0])
			players[0]._controlMe()
		activePlayers = players.size()
	else:
		for player in players:
			player.AI._conceded()
			
func _replay():
	state = teamState.REPLAY
	for i in range(0, Global.squad):
		players[i].AI._replay()


func isPenalty( var pos):
	if abs(pos.x) > 89 and abs(pos.z) < 46.5:
		
		
		if (pos.x < 0):
			Game.penend = 1
		else:
			Game.penend = - 1
		if Game.penend == playDir:
			return true
		else:
			return false
	else:
		return false
	
func _foul( var position, var offender):
	Global.ms.foul(offender)
	if not Global.gameOn:
		return
	
	
	
	momentum = false
	isCorner = false
	Game.resetPos = position
	Game.resetPos.y = 0.25
	
	Global.gameOn = false
	if isPenalty(Game.resetPos):
		
		state = teamState.PENALTY
		opponent.state = teamState.PEN
		
		Game._penalty(opponent.AIteam, opponent.teamID)
		Global.teamsReady[teamID - 1] = false
		for i in range(0, Global.squad):
			players[i].AI._penaltyDefend()
			players[i].isAI = true
			
		offender._say(0)
		opponent._penalty()
	
		
	else:
		
		state = teamState.FOUL
		
		ball._initialize()
		ball.translation = Game.resetPos
		
		opponent.state = teamState.FOULED
		
		offender._say(0)
		
		var d2g = abs(position.x)
		
		if sign(playDir) != sign(position.x) and d2g > 40 * Global.ps:
			Game.fkend = playDir
		else:
			Game.fkend = 0
		
		Game.fkzone = zone
		
		Game._foul(Game.resetPos, opponent, offender)
		
	
		Global.teamsReady[teamID - 1] = false
		
		
		for i in range(0, Global.squad):
			
			if players[i] != Game.ref.offender:
				if i > 0 and i < 3 and Game.fkend != 0:
					players[i].AI._mark()
				else:
					players[i].AI._defendFK()
				players[i].isAI = true
			else:
				Game.ref.offender._controlMe()
		
		opponent._fouled(Game.resetPos)
		state = teamState.LINEUP

func _ballInBox():
	
	if abs(Global.ballpos.x) > 91 * Global.ps and abs(Global.ballpos.z) < 45 * Global.ps:
		return true
	return false
	

func _fouled( var position):
	
	
	momentum = true
	Global.teamsReady[teamID - 1] = false
	
	# A fouled goalkeeper (AIKeeper._fouled does nothing) leaves Game.kickTaker pointing at
	# whoever took the last restart, possibly on the other team, and the free kick never
	# gets set up. Fall back to our closest available outfield player.
	if not _isValidKickTaker(Game.kickTaker):
		Game.kickTaker = _closestFreeKickTaker()
	var specialist = _setPieceSpecialist()
	if specialist:
		Game.kickTaker = specialist
	# Far free kicks: the line-up (Game.fkRoutine) is planned once the taker is known.
	fkLineSpots.clear()
	fkRunSpots.clear()
	fkRunUntil = 0
	if Game.fkLineOn:
		Game._planFkRoutine()
		_planFkLine()
		Game._showFkPopup()
	
	for i in range(0, Global.squad):
		players[i].AI._attackFK()
		players[i].isAI = true
		
		players[i]._loseControl()
		
		
	
	
	Game.kickTaker.AI.isSP = true
	Game.kickTaker.AI.setTarget(position + dGoal * 0.06)
	state = teamState.LINEUP
	pplayer = Game.kickTaker


func _throwin( var side, var position):
	Global.teamsReady[teamID - 1] = false
	position.y = 0.1
	momentum = true
	
	Global.ballpos = position
	ball._initialize()
	for i in range(0, Global.squad):
		
		players[i].AI.target = _throwSpot(i)
		players[i].isAI = true
		players[i].AI._kickoff()
		if i > 0:
			players[i].indicator.visible = false
		
		
	ball.translation = position
	if playDir > 0:
		side = 1 - side
	if side == 0:
		Game.kickTaker = players[2]
	else:
		Game.kickTaker = players[1]
	if Game.kickTaker.carded > 1:
		Game.kickTaker = _closestPToBall()
	pplayer = Game.kickTaker
	Game.kickTaker.AI._takeThrow(position)
	state = teamState.LINEUP
	

# Where a player lines up for a throw-in. The keeper stays in his goal (a few units off his line
# towards the ball); outfield players use their normal spot. Before, the keeper was given an
# outfield spot and could wander out of his goal.
func _throwSpot(pid):
	if pid == 0:
		var toBall = Global.ballpos - dGoal
		toBall.y = 0.0
		return dGoal + toBall.normalized() * 6.0
	return _getPlayPos(pid)

func _defendThrowin():
	momentum = false
	
	Global.teamsReady[teamID - 1] = false
		
	ball._ballFree()
	for i in range(0, Global.squad):
		players[i].AI._kickoff()
		players[i].AI.target = _throwSpot(players[i].myID)
		if i < 0:
			players[i].indicator.visible = false

	state = teamState.LINEUP




func _penalty():
	
	Global.teamsReady[teamID - 1] = false
	ball._initialize()
	ball.translation = Vector3(Game.penend * - 100 * Global.ps, 1.0, 0.0)
	
	
	# Taker: a designated one on the pitch (Ronaldo), else the best shooter on the pitch (not the
	# keeper, not sent off). Chosen before anyone moves, so everyone's spot (_getPenPosition)
	# knows who it is.
	var bestShot = - 1.0
	for i in range(1, Global.squad):
		if players[i].carded < 2 and players[i].pShoot > bestShot:
			bestShot = players[i].pShoot
			Game.kickTaker = players[i]
	if bestShot < 0.0:
		Game.kickTaker = players[0]
	var star = _penStar()
	if star != null:
		Game.kickTaker = star
	for i in range(0, Global.squad):
		players[i].AI._penalty()
		players[i].isAI = true
		
		players[i]._loseControl()
	pplayer = Game.kickTaker
	# Whoever takes it stands just behind the spot.
	if pplayer != null:
		pplayer.AI.target = Vector3(Game.penend * - 91 * Global.ps, 0, 0)

func _corner( var side, var e):
	var posi = Vector3(138.0, 0.0, 88.0) * Global.ps
	ball._ballFree()
	if side == 0:
		posi.z = - 88.0 * Global.ps
	if e == 1:
		posi.x = - 138 * Global.ps
	Game.resetPos = posi
	Global.teamsReady[teamID - 1] = false
	
	for i in range(0, Global.squad):
		players[i].AI._corner(e, side)
		players[i].isAI = true
		
		players[i]._loseControl()
		if players[i].carded < 2:
			Game.kickTaker = players[i]
	
	# 11v11 sides and strong set-piece sides send their best crosser of the ball to the flag.
	if Global.elevenMode or tdata.setPieces > 0.5:
		Game.kickTaker = _bestCornerTaker(Game.kickTaker)
	var specialist = _setPieceSpecialist()
	if specialist:
		Game.kickTaker = specialist
	
	Game.kickTaker.AI.setTarget(posi + posi * 0.04)
	_pickMbappeWatch()
	_arsenalSetup()
	_pickCornerCover()
	state = teamState.LINEUP
	pplayer = Game.kickTaker

func _defendCorner():
	Global.teamsReady[teamID - 1] = false
	ball._ballFree()
	isCorner = true
	if Global.elevenMode:
		_elevenDefendCorner()
		state = teamState.LINEUP
		return
	_pickCornerUp()
	_assignCornerMarks()
	players[0].AI._defendCorner()
	for i in range(1, Global.squad):
		players[i].indicator.visible = false
		if cornerMark.has(i):
			players[i].AI._mark()
			continue
		players[i].AI._kickoff()
		if players[i].carded < 2:
			players[i].AI.target = _cornerUpSpot(i) if cornerUp.has(i) else _getDefendPos(i)
	state = teamState.LINEUP
	
func _goalkick( var side, var e):
	ball._ballFree()
	momentum = true
	var posi = Vector3(119.0, 0.0, 25.0)
	if side == 0:
		posi.z = - 25.0
	if e == 1:
		posi.x = - 119
	Game.resetPos = posi
	Global.teamsReady[teamID - 1] = false
	
	for i in range(0, Global.squad):
		players[i].AI._kickoff()
		if i > 0:
			players[i].AI.target = _getGoalKickPos(i)
		
		players[i].isAI = true
		
		players[i]._loseControl()
	
	Game.kickTaker = players[0]
	players[0].AI.setTarget(posi + Vector3( - 6, 0, 0) * playDir)
	state = teamState.LINEUP
	pplayer = Game.kickTaker
	
func _defendGoalkick():
	ball._ballFree()
	momentum = false
	for i in range(0, Global.squad):
		players[i].AI._kickoff()
		players[i].AI.target = _getPlayPos(players[i].myID) - Vector3(30.0 * Global.ps * playDir, 0, 0)
		

	state = teamState.LINEUP
func _defendCaught():
	momentum = false
	for i in range(1, Global.squad):
		players[i].AI._kickoff()
		Game.fkzone = 2
		players[i].AI.target = _getPlayPos(players[i].myID)
		

func _on_AITimer_timeout():
	
	stateFunc[state].call_func()

func _caughtBall():
	_touched(0)
	for i in range(1, Global.squad):
		players[i].AI._losePosession()
	momentum = true
	setAttack()
	opponent._defendCaught()

func _shotIncoming( var pos, var dir):
	if AIteam or Global.elevenMode:
		for i in range(1, Global.squad):
			if abs(players[i].translation.x) > abs(pos.x) and abs(players[i].translation.x) > 70 * Global.ps:
				if dir.y < 35 and players[i].isAI:
					players[i].AI._blockShot(pos, dir)
				
				

func _shot( var id, var shotV, var curl, var stype):
	
	
	
	Game.shottype = stype
	scorer = id
	opponent.players[0].AI._shotIncoming(Global.ballpos, shotV, curl, stype)
	opponent._shotIncoming(Global.ballpos, shotV)
func _pshot( var id, var shotV, var curl, var stype, var isfk):
	
	
	
	Game.shottype = stype
	scorer = id
	opponent.players[0].AI._penShotIncoming(Global.ballpos, shotV, curl, isfk)
	opponent._shotIncoming(Global.ballpos, shotV)

func _cross( var _id):
	
	
	
	pass
	
	
	
func shootoutState():
	# Only the players on the pitch line up; anyone sent off is gone and counts as ready (he
	# can't walk to the halfway line, which used to stall the shootout after a red card).
	var pready = 0
	for i in range(0, Global.squad):
		var p = players[i]
		if p.carded > 1:
			pready += 1
			continue
		if (p.translation - p.target).length() < 6:
			pready += 1
		if not p.isAI:
			p._loseControl()
		
		p.AI._checkLineup()
	if pready > Global.squad - 1:
		Global.teamsReady[teamID - 1] = true

func _shootout():
	
	Global.teamsReady[teamID - 1] = false
	ball._initialize()
	playDir = 1
	state = teamState.SHOOTOUT
	for i in range(0, Global.squad):
		players[i].AI._shootout()
		players[i].isAI = true
		
		players[i]._loseControl()
	
# Players who always take this team's penalties (first in a shootout).
const PEN_STARS = ["C Ronaldo"]
func _penStar():
	for i in range(1, Global.squad):
		var p = players[i]
		if p.carded < 2 and p.has_meta("squadSlot") and _playerName(p.get_meta("squadSlot")) in PEN_STARS:
			return p
	return null

func _shootoutKick( var kn):
	
	players[0].AI._shootout()
	var order = _shootoutOrder()
	var k = order[kn % order.size()]
	k.AI._penaltyTaker()
	return k

# Kick order: a designated taker (Ronaldo) first, then the usual order (6, 5 ... 1, then the
# rest), skipping anyone sent off so the next man up fills the gap. The keeper kicks only if
# nobody else is left.
func _shootoutOrder():
	var order = []
	var star = _penStar()
	if star != null:
		order.append(star)
	var ids = []
	for i in range(min(6, Global.squad - 1), 0, -1):
		ids.append(i)
	for i in range(7, Global.squad):
		ids.append(i)
	for i in ids:
		var p = players[i]
		if p.carded < 2 and p != star:
			order.append(p)
	if order.empty():
		order.append(players[0])
	return order
func _shootoutDefend():
	
	players[0].AI._defendPen(AIteam)
func _savedPen():
	
	yield(get_tree().create_timer(0.5), "timeout")
	Game._shootoutMissed()
	
func _ballHit():
	
	if not Global.gameOn or not ball._isFree():
		return
	
	if posession:
		_lostPosession(zone > 2)
	else:
		momentum = zone > 2
		closest = null
	
		closest = _closestPToBall()
		if closest and AIteam:
			closest.AI._press()
func _goGame():
	if not Global.penOn:
		Game.goGamePen()
	
func _defendRebound():
	
	
	momentum = false
	var p = _closestDPToBall()
	if p and AIteam:
		closest = p
		p.AI._press()
	
func _attackRebound():
	
	momentum = true
	var p = _closestPToBall()
	if p and AIteam:
		closest = p
		p.AI._press()
	
		
	
func _winners():
	for player in players:
		player.AI._winner()
	
func _rebound():
	if not Global.gameOn:
		return
	
	
	
	
	if zone > 1:
		momentum = true
		setAttack()
	else:
		momentum = false
		setDefend()
	

func _calcPositions():
	var c = 100000
	var dg = 0
	for i in range(1, Global.squad):
		p2b[i] = players[i].translation - Global.ballpos + Global.ballvel * players[i].dSmart
		d2p2b[i] = p2b[i].length_squared()
		dg = (dGoal - players[i].translation).length_squared()
		if dg < c:
			c = dg
			closestToGoal = i
func bias( var x, var a):
	return x / ((1.0 / a - 2) * (1.0 - x) + 1.0)
	
func _activateThrow( var thrower):
	var cl = 500000
	var clp = null
	for i in range(1, Global.squad):
		if d2p2b[i] < cl and players[i] != thrower:
			cl = d2p2b[i]
			clp = players[i]
	
	if clp and _starOpen(thrower.myID) and players[lockId].translation.distance_to(thrower.translation) < FEED_THROW_RANGE:
		clp = players[lockId]
	if clp:
		if not AIteam:
			clp._controlMe()
		
		throwTarget = clp
	
	
	cl = 500000
	clp = null
	for i in range(1, Global.squad):
		if opponent.d2p2b[i] < cl:
			cl = opponent.d2p2b[i]
			clp = opponent.players[i]
	if clp:
		clp.AI._markThrowtarget(throwTarget)

func _lapOfHonour():
	celebTarget.append(Vector3(135, 0, 90) * Global.ps)
	celebTarget.append(Vector3(135, 0, - 90) * Global.ps)
	celebTarget.append(Vector3( - 135, 0, - 90) * Global.ps)
	celebTarget.append(Vector3( - 135, 0, 90) * Global.ps)
	for player in players:
		player.AI._lapOfHonour()
		player.pSpeed = rand_range(5, 10)
		player.pOSpeed = player.pSpeed
	
func _getLapTarget( var i):
	return celebTarget[i]

func _updateCamChange():
	cud = 1
	clr = 0
	jflip = 1
	if Global.camrot:
		cud = 0
		clr = 1
		jflip = - 1
	for player in players:
		player.cud = cud
		player.clr = clr
		player.jflip = jflip

func _isValidKickTaker(p):
	if p == null or not is_instance_valid(p):
		return false
	if p.myTeam != self or p == players[0]:
		return false
	return p.carded < 2

# The team's named set-piece taker, if he is on the pitch and not sent off.
func _setPieceSpecialist():
	if tdata.setPieceTaker == "":
		return null
	for i in range(1, Global.squad):
		var p = players[i]
		if p.carded < 2 and _playerName(p.get_meta("squadSlot") if p.has_meta("squadSlot") else i) == tdata.setPieceTaker:
			return p
	return null

func _closestFreeKickTaker():
	var best = null
	var dist = INF
	for i in range(1, Global.squad):
		var p = players[i]
		if p.carded > 1:
			continue
		var d = (p.translation - Game.resetPos).length_squared()
		if d < dist:
			best = p
			dist = d
	if best == null:
		best = players[1]
	return best

# --- 11v11 tactics --------------------------------------------------------------------
const CORNER_MARKERS = [3, 4, 6, 8, 7, 1, 2, 5, 9, 10]
const CORNER_OUTLET_POOL = [5, 9, 10]
# Zonal spots as [distance from the goal line, distance toward the corner taker's side].
const CORNER_ZONES = [[3.0, 11.0], [3.0, - 11.0], [18.0, 0.0], [18.0, 16.0], [18.0, - 16.0], [36.0, 8.0], [36.0, - 8.0], [58.0, 14.0], [58.0, - 14.0], [46.0, 0.0]]
const COUNTER_WINDOW_MS = 6000

var wonBallAt = 0
var cornerMark = {}

# Extra pull toward the most advanced runner in the seconds after winning the ball.
func _counterBonus():
	var counter = tdata.counter + COMEBACK_COUNTER * _comebackBoost()
	if counter <= 0.0 or OS.get_ticks_msec() - wonBallAt > COUNTER_WINDOW_MS:
		return 0.0
	return counter * 2.5

# --- Possession style (tdata.possession, 0-1) -------------------------------------------------
# Arsenal, Barcelona, Man City, Real Madrid, Spain (and, going long more, PSG; Madrid break fast too): with the ball, a midfield three holds a triangle around it
# (one pivot behind, two ahead either side) so the carrier always has short options. The carrier
# plays short, safe passes to a free team-mate down a clear lane, keeps it in that three where he
# can, and only plays forward, in behind or at goal when a clear opening appears. The longer a
# move goes on, the more risk the side accepts (POSS_PATIENCE), so games don't stall.
const POSS_SHORT = 40.0          # passes up to this long carry no length penalty
const POSS_MAX = 60.0            # nothing longer (so no chipped passes), unless it's urgent
const POSS_MIN = 6.0             # team-mates closer than this aren't a pass
const POSS_FREE = 12.0           # receiver with no opponent this close is free
const POSS_TIGHT = 7.0           # an opponent this close to the receiver on the passer's side: not an option
const POSS_CONTACT = 3.0         # an opponent this close to the receiver on any side: not an option
const POSS_EDGE = 6.0            # passes stay this far inside the touchlines and goal lines
const POSS_LANE = 3.5            # opponents this close to the ball's shooting path block the shot
const POSS_RISK = 0.0            # how early a defender may be to the pass (s, see _thruRisk): 0 = clean
const POSS_RISK_PRESSED = 0.15   # ...accepted when the carrier is pressed and there's nothing clean
const POSS_PRESSED = 12.0        # an opponent this close to the carrier means he's pressed
const POSS_DANGER = 6.0          # this close: get rid of it to anyone with a clear lane
const POSS_RISK_DANGER = 0.25    # ...even if a defender could nearly get there
const POSS_PRESS_RESIST = 3.0    # extra hold score in challenges (x possession); best keep ~95%
const POSS_TOUCH = 0.1           # seconds a free carrier takes on the ball before passing
const POSS_SHIELD = 14.0         # with an opponent this close and no pass on, carry it away from him
const POSS_CARRY_BACK = 0.3      # ...but mostly sideways: at most this much of the turn is backwards
const POSS_ARRIVE = 1.25          # the ball must reach the receiver before any opponent can (x the ball's travel time)
const POSS_ARRIVE_PRESSED = 0.85  # ...relaxed to this when the carrier is pressed and nothing cleaner is on
const POSS_CARRY_BACK_HIGH = 0.85  # in the other half he may turn right round and dribble back to keep it
const POSS_CARRY_ALL = 0.5       # sides without the style: how hard a pressed carrier with no safe pass turns away
const POSS_PATIENCE = 6.0        # seconds of possession before they start forcing it
const POSS_DIRECT_HURRY = 0.35   # a side that goes long (tdata.direct 1) runs out of patience this much sooner
const POSS_MID_BONUS = 0.6       # preference for a pass into the midfield three
const POSS_FORWARD = 1.2         # weight on ground gained (more as patience runs out)
const POSS_SHOT_RANGE = 75.0     # inside this range they shoot as normal; beyond it only with a clear lane
const POSS_FINAL = 45.0          # past this far beyond halfway they go for goal: no turning back,
const POSS_FINAL_TIGHT = 0.6     # and a team-mate nearer goal may be this much tighter marked
const POSS_BETTER = 12.0         # a team-mate this much nearer goal and free is worth the extra pass
const POSS_PIVOT_BACK = 16.0     # triangle: the pivot this far behind the ball...
const POSS_PIVOT_IN = 10.0       # ...and this far nearer the middle
const POSS_TRI_AHEAD = 14.0      # the other two this far ahead of the ball...
const POSS_TRI_WIDE = 20.0       # ...and this far either side of it
const POSS_TRI_PULL = 0.75       # how far the three leave their formation spot for the triangle
const POSS_TRI_FADE = [70.0, 110.0]  # triangle fades out as the ball goes this far past halfway
var possSince = 0
var possMidIds = []
var possHolder = null
var possHeldFrom = 0
var possTriFrame = - 1
var possTriSpots = {}

func _possStyle():
	return tdata != null and tdata.possession > 0.0

# 0 at the start of a move, 1 once POSS_PATIENCE has gone by.
func _possUrgency():
	var secs = float(Engine.get_physics_frames() - possSince) / max(Engine.iterations_per_second, 1)
	return smoothstep(0.0, POSS_PATIENCE * (1.0 - POSS_DIRECT_HURRY * clamp(tdata.direct, 0.0, 1.0)), secs)

# The midfield three: the three middle players of the attacking shape, by depth.
func _possMids():
	if possMidIds.size() == 0 and tdata.get("att") != null and tdata.att.size() >= Global.squad - 1:
		var ids = []
		for pid in range(1, Global.squad):
			ids.append(pid)
		var depth = {}
		for pid in ids:
			depth[pid] = tdata.att[pid - 1].y
		# Deepest first (higher y is nearer our goal).
		for a in range(ids.size()):
			for b in range(a + 1, ids.size()):
				if depth[ids[b]] > depth[ids[a]]:
					var tmp = ids[a]
					ids[a] = ids[b]
					ids[b] = tmp
		var drop = int(ceil((ids.size() - 3) / 2.0))
		for k in range(drop, min(drop + 3, ids.size())):
			possMidIds.append(ids[k])
	return possMidIds

func _possTriangle(p, pid):
	if not _possStyle() or not Global.gameOn or isCorner or not _onTheBall():
		return p
	if not _possMids().has(pid):
		return p
	var b = Global.ballpos + Global.ballvel * 0.3
	b.y = 0.0
	var w = tdata.possession * POSS_TRI_PULL * (1.0 - smoothstep(POSS_TRI_FADE[0] * Global.ps, POSS_TRI_FADE[1] * Global.ps, b.x * playDir))
	if w <= 0.0:
		return p
	if Engine.get_physics_frames() != possTriFrame:
		possTriFrame = Engine.get_physics_frames()
		possTriSpots = _possTriSpots(b)
	if not possTriSpots.has(pid):
		return p
	var t = possTriSpots[pid]
	return Vector3(lerp(p.x, t.x, w), p.y, lerp(p.z, t.z, w))

# Spots for the three (or the two who aren't on the ball): pivot first, then the inside and
# outside spots ahead, each going to whoever makes the shortest total trip.
func _possTriSpots(b):
	var carrier = ball.player if ball.player != null and ball.player.get("myTeam") == self else null
	var mids = []
	for pid in _possMids():
		if players[pid] != carrier and players[pid].carded < 2:
			mids.append(pid)
	if mids.empty():
		return {}
	var side = sign(b.z) if abs(b.z) > 1.0 else 1.0
	var lim = 80.0 * Global.ps
	var pivot = Vector3(b.x - POSS_PIVOT_BACK * Global.ps * playDir, 0, b.z - side * min(abs(b.z), POSS_PIVOT_IN * Global.ps))
	var inside = Vector3(b.x + POSS_TRI_AHEAD * Global.ps * playDir, 0, clamp(b.z - side * POSS_TRI_WIDE * Global.ps, - lim, lim))
	var outside = Vector3(b.x + POSS_TRI_AHEAD * Global.ps * playDir, 0, clamp(b.z + side * POSS_TRI_WIDE * Global.ps, - lim, lim))
	var spots = [pivot, inside, outside].slice(0, max(mids.size() - 1, 0))
	var best = {}
	var bestCost = 1e20
	for perm in _possPerms(mids):
		var cost = 0.0
		var asg = {}
		for k in range(spots.size()):
			cost += players[perm[k]].translation.distance_to(spots[k])
			asg[perm[k]] = spots[k]
		if cost < bestCost:
			bestCost = cost
			best = asg
	return best

func _possPerms(a):
	if a.size() <= 1:
		return [a]
	var out = []
	for i in range(a.size()):
		var rest = a.duplicate()
		rest.remove(i)
		for r in _possPerms(rest):
			out.append([a[i]] + r)
	return out

func _possNearestOpp(at):
	var best = 1e9
	for o in opponent.players:
		if o.carded > 1 or not o.visible:
			continue
		var d = Vector2(o.translation.x - at.x, o.translation.z - at.z).length()
		best = min(best, d)
	return best

# Is the ball's path from a to b clear of opponents (the keeper too, unless skipKeeper)?
func _possLaneClear(a, b, width, skipKeeper = false):
	var path = Vector2(b.x - a.x, b.z - a.z)
	var D = path.length()
	if D < 0.1:
		return true
	var dir = path / D
	for i in range(0 if not skipKeeper else 1, opponent.players.size()):
		var o = opponent.players[i]
		if o.carded > 1 or not o.visible:
			continue
		var rel = Vector2(o.translation.x - a.x, o.translation.z - a.z)
		var along = rel.dot(dir)
		if along < 0.0 or along > D + width:
			continue
		var off = abs(rel.x * dir.y - rel.y * dir.x)
		# A defender further along has longer to step across.
		if off < width + along * 0.06:
			return false
	return true

# The receiver gets it before any opponent can step in: the ball's travel time (as a pass into
# feet is hit, about 80-100 units/s losing 0.55 a unit) against each opponent's run to his feet.
# Stops the short pass that's cut out just in front of him or nicked on his first touch.
func _possArrivalOk(from, tpt, share):
	if share <= 0.0:
		return true
	var D = Vector2(tpt.x - from.x, tpt.z - from.z).length()
	var v0 = clamp(D * 1.5, 80.0, 100.0)
	if D * 0.55 + 45.0 > v0:
		v0 = D * 0.55 + 45.0
	var ballT = D / ((v0 + max(v0 - D * 0.55, 20.0)) * 0.5) * share
	for o in opponent.players:
		if o.carded > 1 or not o.visible:
			continue
		var d = Vector2(o.translation.x - tpt.x, o.translation.z - tpt.z).length()
		if max(0.0, d - DEF_REACH) / DEF_SPEED + DEF_REACT < ballT:
			return false
	return true

# A pass a side without the possession style was about to play: clear lane, receiver gets there first.
func _passSafe(c, m):
	var tpt = _possLead(c.translation, m)
	return _possLaneClear(c.translation, tpt, POSS_LANE * Global.ps) and _possArrivalOk(c.translation, tpt, POSS_ARRIVE_PRESSED)

# A team-mate is an option if nobody is touch-tight on him and nobody close to him is on the
# passer's side (a marker behind him can't get to a ball played into his feet first).
func _possReceiverOk(from, tpt, need):
	var toPasser = Vector2(from.x - tpt.x, from.z - tpt.z)
	for o in opponent.players:
		if o.carded > 1 or not o.visible:
			continue
		var rel = Vector2(o.translation.x - tpt.x, o.translation.z - tpt.z)
		var d = rel.length()
		if d < POSS_CONTACT * Global.ps:
			return false
		if d < need and rel.dot(toPasser) > 0.0:
			return false
	return true

# Where a team-mate will meet a pass into feet: on his run, allowing for him checking to the ball.
const POSS_LEAD_SPEED = 75.0
const POSS_LEAD_SHARE = 0.6

func _possLead(from, m):
	var t = Vector2(m.translation.x - from.x, m.translation.z - from.z).length() / POSS_LEAD_SPEED
	return m.translation + m.velocity * clamp(t * POSS_LEAD_SHARE, 0.1, 0.5)

# Where a pass into feet is aimed: kept inside the lines.
func _possAim(spot):
	spot.x = clamp(spot.x, - (140.0 - POSS_EDGE) * Global.ps, (140.0 - POSS_EDGE) * Global.ps)
	spot.z = clamp(spot.z, - (90.0 - POSS_EDGE) * Global.ps, (90.0 - POSS_EDGE) * Global.ps)
	return spot

func _possPressed(c):
	return _possNearestOpp(c.translation) < POSS_PRESSED * Global.ps or _sprintPress(c)

# --- Beating a sprinting presser (every AI side) ----------------------------------------------
# An opponent charging at the carrier (a human pressing always sprints): the carrier plays it to a
# free team-mate with a clear lane straight away, or back to the keeper, instead of dribbling on.
# Possession sides do it from further out (scaled up by tdata.possession).
const ESCAPE_RANGE = 16.0        # presser within this...
const ESCAPE_RANGE_POSS = 8.0    # ...plus this much more for a full possession side
const ESCAPE_CLOSING = 12.0      # ...closing on the carrier at least this fast (units/s)

func _sprintPress(c):
	var range_ = (ESCAPE_RANGE + ESCAPE_RANGE_POSS * (tdata.possession if tdata else 0.0)) * Global.ps
	for i in range(1, opponent.players.size()):
		var o = opponent.players[i]
		if o.carded > 1 or not o.visible:
			continue
		var rel = Vector2(c.translation.x - o.translation.x, c.translation.z - o.translation.z)
		var d = rel.length()
		if d > range_ or d < 0.1:
			continue
		var closing = Vector2(o.velocity.x, o.velocity.z).dot(rel / d) - Vector2(c.velocity.x, c.velocity.z).dot(rel / d)
		if closing > ESCAPE_CLOSING:
			return true
	return false

# The escape pass for a side without the possession style: a free team-mate, or null.
func _escapePass(c):
	if _possStyle() or not _sprintPress(c):
		return null
	return _possBest(c, 0.0, POSS_TIGHT * 0.5, POSS_RISK_PRESSED)

# The possession pass: the best free team-mate down a clear, short lane, or null to keep the ball
# (carry it or wait for a run). fallback is the ordinary choice, used once the move is urgent.
func _possPass(c, fallback):
	possDirectSpot = null
	var now = Engine.get_physics_frames()
	if c != possHolder:
		possHolder = c
		possHeldFrom = now
	var pressed = _possPressed(c)
	var urgency = _possUrgency()
	if not pressed and float(now - possHeldFrom) / max(Engine.iterations_per_second, 1) < POSS_TOUCH:
		return null
	var direct = _possDirect(c)
	if direct != null:
		return direct
	var best = _possBest(c, urgency, POSS_TIGHT, POSS_RISK)
	if best == null and pressed:
		# Under pressure: settle for a tighter option rather than lose it.
		best = _possBest(c, urgency, POSS_TIGHT * 0.5, POSS_RISK_PRESSED)
	if best == null and _possNearestOpp(c.translation) < POSS_DANGER * Global.ps:
		# About to be tackled: a bounce pass to anyone with a clear lane beats losing it.
		best = _possBest(c, urgency, POSS_CONTACT, POSS_RISK_DANGER)
	# Out of patience: the ordinary choice, but never one that is about to be cut out.
	if best == null and urgency >= 1.0 and fallback != null and _passSafe(c, fallback) and _possReceiverOk(c.translation, _possLead(c.translation, fallback), POSS_TIGHT * Global.ps):
		return fallback
	return best

# --- Passing for every AI side --------------------------------------------------------------------
# Sides without the possession style pass by the same rules: only to a man who gets it before anyone
# can cut it out, otherwise he keeps it. They still play their own way: their usual choice goes first
# whenever it's safe, and they look forward more. Straight after winning it a low block or a
# counter-attacking side breaks: the safe pass furthest forward, or in behind if the grass is open.
const BREAK_MS = 6000
const BREAK_COUNTER = 0.3        # sides with at least this much counter break too
const BREAK_DIRECT = 0.7         # a low block on the break looks in behind like a side this direct
const PLAIN_FORWARD = 0.5        # how forward-minded their safe pass is when not breaking (0-1)
const HOLD_MAX = 0.8             # seconds on the ball before he settles for a tighter pass
const HOLD_GAP = 60              # frames without a look for a pass: that was an earlier spell on the ball
var possSeen = 0
const LONG_FREE = 18.0           # a long ball only goes to a man with this much room

func _breaking():
	return AIteam and (tactPress < 0 or tdata.counter >= BREAK_COUNTER) and OS.get_ticks_msec() - wonBallAt < BREAK_MS

func _directNow():
	return max(tdata.direct, BREAK_DIRECT) if tactPress < 0 and _breaking() else tdata.direct

func _longPassOk(c, m):
	var spot = m.translation + m.velocity * 0.4
	return not _isOffsidePosition(m) and _possNearestOpp(spot) > LONG_FREE * Global.ps

func _aiPass(c, first):
	possDirectSpot = null
	var breaking = _breaking()
	if breaking:
		var over = _possDirect(c)
		if over != null:
			return over
	elif first != null:
		var at = _possLead(c.translation, first)
		if c.translation.distance_to(first.translation) > 70.0:
			if _longPassOk(c, first):
				return first
		elif _possReceiverOk(c.translation, at, POSS_TIGHT * Global.ps) and _possLaneClear(c.translation, at, POSS_LANE * Global.ps) \
				and _possArrivalOk(c.translation, at, POSS_ARRIVE):
			return first
	var push = 1.0 if breaking else PLAIN_FORWARD
	var best = _possBest(c, push, POSS_TIGHT, POSS_RISK)
	# Pressed, or he's had it long enough: a tighter option beats being tackled.
	if best == null and (_possPressed(c) or _heldFor(c) > HOLD_MAX):
		best = _possBest(c, push, POSS_TIGHT * 0.5, POSS_RISK_PRESSED)
	if best == null and _possNearestOpp(c.translation) < POSS_DANGER * Global.ps:
		best = _possBest(c, push, POSS_CONTACT, POSS_RISK_DANGER)
	return best

# Seconds this man has been on the ball.
func _heldFor(c):
	var now = Engine.get_physics_frames()
	if c != possHolder or now - possSeen > HOLD_GAP:
		possHolder = c
		possHeldFrom = now
	possSeen = now
	return float(now - possHeldFrom) / max(Engine.iterations_per_second, 1)

# Somebody in the box to cross to. Computer sides don't whip one in to nobody.
const CROSS_BOX_DEPTH = 50.0
const CROSS_BOX_HALF = 36.0

func _crossOn(c):
	if not AIteam:
		return true
	for i in range(1, Global.squad):
		var m = players[i]
		if m == c or m.carded > 1 or _isOffsidePosition(m):
			continue
		if abs(goal.x - m.translation.x) < CROSS_BOX_DEPTH * Global.ps and abs(m.translation.z) < CROSS_BOX_HALF * Global.ps and _possNearestOpp(m.translation) > POSS_CONTACT * Global.ps:
			return true
	return false

# In our own box: no need to hoof it clear, he has time or a safe pass.
func _canPlayOut(c):
	return AIteam and (not _possPressed(c) or _possBest(c, 1.0, POSS_TIGHT * 0.5, POSS_RISK_PRESSED) != null)

# Who the keeper gives it to: a free man along the ground if there is one, otherwise a lob to the
# man with the most room to bring it down. keeperLob says which.
const KEEPER_SHORT_MIN = 12.0
const KEEPER_SHORT_MAX = 75.0
const KEEPER_LOB_MIN = 45.0
const KEEPER_LOB_MAX = 170.0
const KEEPER_LOB_LENGTH = 0.2    # room a lob must gain to be worth each extra unit of length
var keeperLob = false

func _keeperTarget(from, long = false, shortOnly = false):
	keeperLob = false
	var best = null
	var bestScore = - 1e9
	if not long:
		for i in range(1, Global.squad):
			var m = players[i]
			var at = _possLead(from, m)
			var d = Vector2(at.x - from.x, at.z - from.z).length() / Global.ps
			if m.carded > 1 or d < KEEPER_SHORT_MIN or d > KEEPER_SHORT_MAX or _isOffsidePosition(m):
				continue
			if not _possReceiverOk(from, at, POSS_FREE * Global.ps) or not _possLaneClear(from, at, POSS_LANE * Global.ps) or not _possArrivalOk(from, at, POSS_ARRIVE):
				continue
			var sc = min(_possNearestOpp(at) / Global.ps, 40.0) - d * 0.2
			if sc > bestScore:
				bestScore = sc
				best = m
	if best != null or shortOnly:
		return best
	for i in range(1, Global.squad):
		var m = players[i]
		var d = Vector2(m.translation.x - from.x, m.translation.z - from.z).length() / Global.ps
		if m.carded > 1 or d < KEEPER_LOB_MIN or d > KEEPER_LOB_MAX or _isOffsidePosition(m):
			continue
		var sc = _possNearestOpp(m.translation) / Global.ps - (0.0 if long else d * KEEPER_LOB_LENGTH)
		if sc > bestScore:
			bestScore = sc
			best = m
	keeperLob = best != null
	return best

# Carrying it with nobody to pass to: a possession side turns away from the nearest opponent
# into space instead of running into him, and waits for the next pass to open up.
func _possCarry(c, t):
	if tdata == null or c.translation.x * playDir > POSS_FINAL * Global.ps:
		return t
	if not _possStyle() and not (AIteam and _possPressed(c)):
		return t
	var near = null
	var nd = POSS_SHIELD * Global.ps
	for i in range(1, opponent.players.size()):
		var o = opponent.players[i]
		if o.carded > 1 or not o.visible:
			continue
		var d = Vector2(o.translation.x - c.translation.x, o.translation.z - c.translation.z).length()
		if d < nd:
			nd = d
			near = o
	if near == null:
		return t
	var away = c.translation - near.translation
	away.y = 0.0
	if away.length_squared() < 0.01:
		return t
	away = away.normalized()
	# In our half turn away sideways, not back towards our own goal (losing it there is how you
	# concede); in theirs he may turn right round and dribble back to keep it.
	var back = POSS_CARRY_BACK_HIGH if c.translation.x * playDir > 0.0 else POSS_CARRY_BACK
	if away.x * playDir < - back:
		away.x = - back * playDir
		away.z = sign(away.z if abs(away.z) > 0.01 else - c.translation.z + 0.01) * sqrt(1.0 - back * back)
	var safe = c.translation + away * 15.0 * Global.ps
	safe.x = clamp(safe.x, - 130.0 * Global.ps, 130.0 * Global.ps)
	safe.z = clamp(safe.z, - 82.0 * Global.ps, 82.0 * Global.ps)
	safe.y = t.y
	var w = (tdata.possession * (1.0 - _possUrgency() * 0.5) if _possStyle() else POSS_CARRY_ALL) * (1.0 - nd / (POSS_SHIELD * Global.ps))
	return t.linear_interpolate(safe, clamp(w * 1.5, 0.0, 1.0))

func _possBest(c, urgency, tight, maxRisk, betterThan = - 1.0):
	var from = c.translation
	var mids = _possMids()
	var best = null
	var bestScore = - 1e9
	var maxLen = lerp(POSS_MAX, POSS_MAX * 1.15, urgency) * Global.ps
	for i in range(1, Global.squad):
		var m = players[i]
		if m == c or m.carded > 1 or not m.visible or _isOffsidePosition(m):
			continue
		var tpt = _possLead(from, m)
		var d = Vector2(tpt.x - from.x, tpt.z - from.z).length()
		if d < POSS_MIN * Global.ps or d > maxLen:
			continue
		if abs(tpt.z) > (90.0 - POSS_EDGE) * Global.ps or abs(tpt.x) > (140.0 - POSS_EDGE) * Global.ps:
			continue
		var free = _possNearestOpp(tpt)
		var gain = (tpt.x - from.x) * playDir / Global.ps
		var need = tight
		if gain > 0.0 and from.x * playDir > POSS_FINAL * Global.ps:
			need *= POSS_FINAL_TIGHT
		if not _possReceiverOk(from, tpt, need * Global.ps):
			continue
		# Nobody standing in the ball's path, from the passer's feet on.
		if not _possLaneClear(from, tpt, POSS_LANE * Global.ps):
			continue
		if not _possArrivalOk(from, tpt, POSS_ARRIVE if need == tight and maxRisk <= POSS_RISK else (POSS_ARRIVE_PRESSED if maxRisk <= POSS_RISK_PRESSED else 0.0)):
			continue
		if betterThan >= 0.0 and (free < POSS_FREE * Global.ps or Vector2(goal.x - tpt.x, goal.z - tpt.z).length() > betterThan - POSS_BETTER * Global.ps):
			continue
		# A pass into feet: only the ball's path counts, the receiver is already on the spot.
		if _thruRisk(Vector3(tpt.x, 0.0, tpt.z), m, 0.0, true) > (maxRisk if need == tight else max(maxRisk, POSS_RISK_PRESSED)):
			continue
		var open = smoothstep(need * Global.ps, POSS_FREE * Global.ps, free)
		var sc = open * 2.0
		sc -= max(0.0, d / Global.ps - POSS_SHORT) / (POSS_MAX - POSS_SHORT) * 1.5
		if mids.has(i):
			sc += POSS_MID_BONUS
		# Forward only counts in full to a free man; going back costs a little.
		if gain > 0.0:
			sc += gain / 40.0 * lerp(POSS_FORWARD, POSS_FORWARD * 3.0, urgency) * (0.3 + 0.7 * open)
		else:
			sc += gain / 40.0 * (1.0 if from.x * playDir > POSS_FINAL * Global.ps else 0.3)
		if sc > bestScore:
			bestScore = sc
			best = m
	return best

# --- Going long (tdata.direct, 0-1, possession sides only) ----------------------------------
# Real Madrid keep the ball but their forwards stay on the last line, and when one of them has open
# grass behind it they go long at once: along the ground if the lane is clean, otherwise (direct
# above DIRECT_LOB) a lob over the top. The spot must pass _openBehind: space behind a high line,
# the runner winning the sprint against every defender and beating the keeper. The higher direct,
# the further behind the line the runner may start and the shorter the ball may be.
const DIRECT_LINE = 14.0         # a runner up to this far short of the last line (x direct) counts
const DIRECT_MIN = [70.0, 45.0]  # shortest long ball at direct 0 and at 1
const DIRECT_AHEAD = 10.0        # the runner at least this far ahead of the ball
const DIRECT_LEADS = [48.0, 40.0, 32.0, 24.0, 16.0]  # how far beyond the runner, along his run, it lands
const DIRECT_SPACE = 40.0        # at direct 1 the last line may sit this deep (DEEP_SPACE at 0)
const DIRECT_LOB = 0.5           # direct above this lobs it when the ground lane is shut
var possDirectSpot = null
var possDirectLob = false
var directBalls = 0
var directAt = - 100000

func _possDirect(c):
	possDirectSpot = null
	possDirectLob = false
	if tdata == null or _directNow() <= 0.0:
		return null
	var directness = _directNow()
	var from = c.translation
	from.y = 0.0
	var line = _onsideLine()
	var minLen = lerp(DIRECT_MIN[0], DIRECT_MIN[1], clamp(directness, 0.0, 1.0)) * Global.ps
	var best = null
	var bestScore = - 1e9
	for i in range(1, Global.squad):
		var m = players[i]
		if m == c or m.carded > 1 or not m.visible or _isOffsidePosition(m):
			continue
		var depth = m.translation.x * playDir
		if depth < line - DIRECT_LINE * directness * Global.ps or depth < from.x * playDir + DIRECT_AHEAD * Global.ps:
			continue
		var toGoal = goal - m.translation
		toGoal.y = 0.0
		var run = m.velocity
		run.y = 0.0
		var dir = toGoal.normalized()
		if run.length() > 3.0 and run.normalized().dot(Vector3(playDir, 0, 0)) > 0.3:
			dir = (run.normalized() + dir).normalized()
		for lead in DIRECT_LEADS:
			var spot = m.translation + dir * lead * Global.ps
			spot.y = 0.0
			spot.x = clamp(spot.x, - (140.0 - POSS_EDGE * 2.0) * Global.ps, (140.0 - POSS_EDGE * 2.0) * Global.ps)
			spot.z = clamp(spot.z, - (90.0 - POSS_EDGE) * Global.ps, (90.0 - POSS_EDGE) * Global.ps)
			var d = Vector2(spot.x - from.x, spot.z - from.z).length()
			if d < minLen or not _openBehind(spot, m, lerp(DEEP_SPACE, DIRECT_SPACE, clamp(directness, 0.0, 1.0))):
				continue
			var lob = _thruRisk(spot, m, 0.0, true) > DEEP_LANE_TOLERANCE
			if lob and directness <= DIRECT_LOB:
				continue
			var sc = (spot.x - from.x) * playDir / Global.ps - (10.0 if lob else 0.0) - abs(spot.z) / Global.ps * 0.2
			if sc > bestScore:
				bestScore = sc
				best = m
				possDirectSpot = spot
				possDirectLob = lob
			break
	return best

# Counted for the headless sim runner (tools/headless-sim), which also reads directAt.
func _directPlayed():
	directBalls += 1
	directAt = Engine.get_physics_frames()

# A through ball for a possession side only when the spot is open and the lane is clean.
func _possThroughOk(from, mate):
	if not _possStyle() and not AIteam:
		return true
	var spot = mate.translation - (mate.translation - goal) * 0.3
	spot.y = 0.0
	return _possNearestOpp(spot) > POSS_FREE * Global.ps and _thruRisk(spot, mate) <= POSS_RISK_PRESSED

# Shooting: possession sides take the shot when it's on (in range, clear lane), otherwise they
# work it to someone better placed unless the move has gone on long enough to force it.
func _possHoldShot(c):
	if not _possStyle() or _possUrgency() >= 1.0:
		return false
	var g = goal
	g.y = 0.0
	var gd = Vector2(g.x - c.translation.x, g.z - c.translation.z).length()
	if gd < POSS_SHOT_RANGE * Global.ps or _possLaneClear(c.translation, g, POSS_LANE * Global.ps, true):
		return false
	return _possBest(c, _possUrgency(), POSS_TIGHT, POSS_RISK, gd) != null

# Instead of a cross (better: a cut-back to a free man nearer goal) or a clearance (any safe ball),
# a possession side keeps it on the ground, unless the move has gone on long enough to force it.
func _possKeepItShort(c, cross = false):
	if cross and not _crossOn(c):
		return true
	if not (_possStyle() or (cross and AIteam)) or _possUrgency() >= 1.0:
		return false
	var gd = Vector2(goal.x - c.translation.x, goal.z - c.translation.z).length() if cross else - 1.0
	return _possBest(c, _possUrgency(), POSS_TIGHT, POSS_RISK, gd) != null

# --- Poachers -----------------------------------------------------------------------------
# Vini and Mbappe don't track back: without the ball they sit right on the other side's last
# line (just onside) in their own channel, waiting to pounce

# --- Crashing the box (8v8) ----------------------------------------------------------------
# When a team-mate carries the ball wide near the byline, these forwards sprint into the box
# instead of drifting in: the one on the ball's side attacks the near post, the one from the
# far flank arrives at the back post for the tap-in.
const BOX_CRASHERS = ["O Dembele", "K Kvaratskhelia", "D Doue"]
const CRASH_DEPTH = 70.0        # carrier within this of the byline...
const CRASH_WIDE = 26.0         # ...and this far out wide
const CRASH_NEAR = [13.0, 7.0]  # [distance off the goal line, towards the ball's side]
const CRASH_FAR = [12.0, - 11.0]
var crashSide = 0.0

func _isCrasher(pid):
	if pid == 0 or Global.elevenMode or players.size() <= pid or players[pid] == ball.player:
		return false
	var pl = players[pid]
	var slot = pl.get_meta("squadSlot") if pl.has_meta("squadSlot") else pid
	return _playerName(slot) in BOX_CRASHERS

func _crashActive():
	if not Global.gameOn or isCorner or not posession:
		return false
	var c = ball.player
	if c != null and c.get("myTeam") == self:
		var toLine = 140.0 * Global.ps - c.translation.x * playDir
		if toLine < CRASH_DEPTH * Global.ps and abs(c.translation.z) > CRASH_WIDE * Global.ps:
			crashSide = sign(c.translation.z)
			return true
		crashSide = 0.0
		return false
	# Keep attacking the box while the cross is in the air.
	return crashSide != 0.0 and ball._isCrossing()

func _boxCrashing(pl):
	return _isCrasher(pl.myID) and _crashActive()

func _crashPos(p, pid):
	if not _isCrasher(pid) or not _crashActive():
		return p
	var pl = players[pid]
	# Near post for the runner furthest towards the ball's side, back post for the others.
	var near = true
	for i in range(1, Global.squad):
		if i != pid and _isCrasher(i) and players[i].translation.z * crashSide > pl.translation.z * crashSide:
			near = false
	var slot = CRASH_NEAR if near else CRASH_FAR
	return Vector3((140.0 - slot[0]) * Global.ps * playDir, p.y, crashSide * slot[1] * Global.ps)

# on a ball over the top. Only the last-two-minutes lockdown when winning brings them back.
const POACHERS = ["Vini Jr", "K Mbappe"]
var outletLockdown = false

func _isPoacher(pid):
	if pid == 0 or outletLockdown or _parkedBus():
		return false
	var p = players[pid]
	return _playerName(p.get_meta("squadSlot") if p.has_meta("squadSlot") else pid) in POACHERS

func _poacherPos(p, pid):
	if not Global.gameOn or isCorner or not _isPoacher(pid):
		return p
	if _onTheBall():
		# A side that goes long (tdata.direct) keeps them on the last line on the ball too, so the
		# ball over the top is always on; the carrier himself is left alone.
		if not _possStyle() or tdata.direct <= DIRECT_LOB or players[pid] == ball.player:
			return p
		var line = (_onsideLine() - ONSIDE_MARGIN) * playDir
		return Vector3(line, p.y, p.z) if line * playDir > p.x * playDir else p
	return Vector3((_onsideLine() - ONSIDE_MARGIN) * playDir, p.y, p.z)

# --- Outlet winger -------------------------------------------------------------------------
# Diomande is Madrid's counter outlet: he stays high on the right (still behind the last defender)
# whatever the score, and only drops back in the last-two-minutes lockdown when winning.
const OUTLET_PLAYER = "Y Diomande"
const OUTLET_DEF = Vector2(0.82, 0.3)
const OUTLET_MID = Vector2(0.84, 0.2)
const PROTECT_DEF = Vector2(0.72, 0.74)
const PROTECT_MID = Vector2(0.8, 0.5)

# Shape coordinates (0-1 across, 0-1 from the attacked goal) to this team's pitch position.
func _shapeToPitch(v):
	if playDir == 1:
		return Vector2(range_lerp(v.y, 0, 1, 150 * Global.ps, - 150 * Global.ps), range_lerp(v.x, 0, 1, - 100 * Global.ps, 100 * Global.ps))
	return Vector2(range_lerp(v.y, 0, 1, - 150 * Global.ps, 150 * Global.ps), range_lerp(v.x, 0, 1, 100 * Global.ps, - 100 * Global.ps))

# Last two minutes and winning by any margin: every winger (Mbappe included) drops to 74% depth to see it out.
const LOCKDOWN_WINGERS = ["Vini Jr", "K Mbappe", "Y Diomande", "Rodrygo"]
const LOCKDOWN_DEF_DEPTH = 0.74
const LOCKDOWN_MID_DEPTH = 0.6

# margin: this team's goals minus the opponent's; lastMinute: the last two minutes with the opponent on the ball.
func _setOutlet(margin, lastMinute = false):
	if tdata == null or formation.size() < 2 * Global.squad:
		return
	var lockdown = lastMinute and margin >= 1
	outletLockdown = lockdown
	for pid in range(1, Global.squad):
		var pp = tdata.get("player" + str(pid))
		if typeof(pp) != TYPE_DICTIONARY:
			continue
		var nm = pp.get("name", "")
		if nm in LOCKDOWN_WINGERS and nm != OUTLET_PLAYER:
			var d0 = tdata.def[pid - 1]
			var m0 = tdata.mid[pid - 1]
			formation[pid] = _shapeToPitch(Vector2(d0.x, LOCKDOWN_DEF_DEPTH) if lockdown else d0)
			formation[Global.squad + pid] = _shapeToPitch(Vector2(m0.x, LOCKDOWN_MID_DEPTH) if lockdown else m0)
		elif nm == OUTLET_PLAYER:
			var d = tdata.def[pid - 1]
			var m = tdata.mid[pid - 1]
			# Pure counter-attacking outlet: he stays high on the right whatever the score; only
			# the last-two-minutes lockdown (when winning) brings him back.
			if lockdown:
				d = Vector2(d.x, LOCKDOWN_DEF_DEPTH)
				m = Vector2(m.x, LOCKDOWN_MID_DEPTH)
			else:
				d = OUTLET_DEF
				m = OUTLET_MID
			formation[pid] = _shapeToPitch(d)
			formation[Global.squad + pid] = _shapeToPitch(m)

# --- Real Madrid remontada --------------------------------------------------------------
# Losing with under 20% of the match left: every player gets aggression 10, +1 speed and +1 shooting
# (capped at 10). Switched off again as soon as the side is level or ahead.
const REMONTADA_SPEED = 0.6     # +1 speed rating (pSpeed = 23 + speed * 0.6)
const REMONTADA_SHOOT = 0.1     # +1 shooting rating
var remontada = false

func _setRemontada(on):
	if on == remontada:
		return
	remontada = on
	for p in players:
		if on:
			var shoot = min(p.pShoot + REMONTADA_SHOOT, 1.0) - p.pShoot
			p.set_meta("remontada", [p.pAggression, shoot])
			p.pAggression = 1.0
			p.pShoot += shoot
			for k in ["pSpeed", "pOSpeed", "pDSpeed", "pBurst", "dBurst"]:
				p.set(k, p.get(k) + REMONTADA_SPEED)
		elif p.has_meta("remontada"):
			var before = p.get_meta("remontada")
			p.pAggression = before[0]
			p.pShoot -= before[1]
			for k in ["pSpeed", "pOSpeed", "pDSpeed", "pBurst", "dBurst"]:
				p.set(k, p.get(k) - REMONTADA_SPEED)
			p.remove_meta("remontada")

# --- Comeback ---------------------------------------------------------------------------
const COMEBACK_PRESS = 0.3      # team aggression rises by up to 0.3 (on a 0-1 scale)
const COMEBACK_TACKLE = 0.3     # each player's tackling eagerness rises by up to 0.3
const COMEBACK_COUNTER = 0.6    # the counter-attack setting rises by up to 0.6

# 0 when level or ahead, 0.5 one goal down, 1 when two or more down.
func _comebackBoost():
	if tdata.get("comeback") == null or tdata.comeback <= 0.0 or Game == null or Game.get("score") == null:
		return 0.0
	var mine = Game.score.x if teamID == 1 else Game.score.y
	var theirs = Game.score.y if teamID == 1 else Game.score.x
	return tdata.comeback * min(max(theirs - mine, 0.0), 2.0) * 0.5

func _aggressionNow():
	return min(aggression + COMEBACK_PRESS * _comebackBoost(), 1.0)

# Best delivery among the players not assigned to the box.
func _bestCornerTaker(fallback):
	var best = null
	for i in range(1, Global.squad):
		var p = players[i]
		if p.carded < 2 and tdata.cor[i - 1].y >= 0.2 and (best == null or p.pCurl > best.pCurl):
			best = p
	return best if best else fallback

func _cornerOutletIds():
	var pool = []
	for id in CORNER_OUTLET_POOL:
		if players[id].carded < 2:
			pool.append(id)
	pool.sort_custom(self, "_fasterFirst")
	var up = min(tdata.cornerOutlets, CORNER_UP_MAX)
	return pool.slice(0, up - 1) if up > 0 else []

func _fasterFirst(a, b):
	return players[a].pSpeed > players[b].pSpeed

func _elevenDefendCorner():
	var attackers = []
	for i in range(1, Global.squad):
		var o = opponent.players[i]
		if o != Game.kickTaker and o.carded < 2 and opponent.tdata.cor[i - 1].y < 0.2 and not _staysBackAtCorner(i):
			attackers.append(i)
	var outlets = _cornerOutletIds()
	cornerUp = []
	var inward = - sign(dGoal.x)
	var kickSide = sign(Game.resetPos.z)
	var zone = 0
	var outlet = 0
	cornerMark.clear()
	players[0].AI._defendCorner()
	for pid in CORNER_MARKERS:
		var p = players[pid]
		p.indicator.visible = false
		if outlets.has(pid):
			p.AI._kickoff()
			p.AI.target = Vector3(sign(dGoal.x) * 8.0, 0.0, 40.0 * (1 - 2 * outlet))
			p.AI.atarget = p.AI.target
			outlet += 1
		elif attackers.size() > 0:
			cornerMark[pid] = attackers.pop_front()
			p.AI._mark()
		else:
			p.AI._kickoff()
			if zone < CORNER_ZONES.size():
				p.AI.target = Vector3(dGoal.x + inward * CORNER_ZONES[zone][0] * Global.ps / Global.ELEVEN_DESIGN_SCALE, 0.0, kickSide * CORNER_ZONES[zone][1])
			else:
				p.AI.target = _getDefendPos(pid)
			p.AI.atarget = p.AI.target
			zone += 1

# --- 11v11 crossing -------------------------------------------------------------------
# [distance from the goal line, distance toward the ball's side] for players attacking a cross.
const BOX_RUN_SLOTS = [[14.0, 10.0], [18.0, - 2.0], [16.0, - 12.0], [34.0, 4.0], [40.0, - 12.0]]

var boxRunFrame = - 1
var boxRunners = []

func _boxRunActive():
	if tdata.crossing < 0.35 or not posession or zone != 3:
		return false
	return abs(Global.ballpos.z) > 38.0 * Global.ps or ball._isCrossing()

func _aerialFirst(a, b):
	return a.pAerial > b.pAerial

func _boxRun(pid):
	if pid == 0 or players.size() <= pid or not _boxRunActive():
		return null
	var frame = Engine.get_idle_frames()
	if frame != boxRunFrame:
		boxRunFrame = frame
		boxRunners.clear()
		for i in range(1, Global.squad):
			if players[i] != pplayer and players[i].carded < 2:
				boxRunners.append(players[i])
		boxRunners.sort_custom(self, "_aerialFirst")
		boxRunners.resize(min(boxRunners.size(), int(round(lerp(2.0, 5.0, tdata.crossing)))))
	var slot = boxRunners.find(players[pid])
	if slot < 0:
		return null
	var inward = - sign(goal.x)
	return Vector3(goal.x + inward * BOX_RUN_SLOTS[slot][0], 0.0, sign(Global.ballpos.z) * BOX_RUN_SLOTS[slot][1])

# Picks the best header of the ball in the box; better teams find him more often.
func _crossTarget(crosser, low = false, setPiece = false):
	var quality = lerp(0.25, 0.95, max(tdata.crossing, tdata.setPieces))
	# Set pieces are rehearsed: even ordinary sides find their man most of the time.
	if setPiece:
		quality = max(quality, lerp(0.65, 0.95, tdata.setPieces))
	# The set-piece specialist finds his man nearly every time, right on his head.
	var specialist = setPiece and crosser == _setPieceSpecialist()
	if specialist:
		quality = max(quality, 0.99)
	# Career: crosses are for you whenever you're in the box.
	if _starOpen(crosser.myID):
		var me = players[lockId]
		if abs(me.translation.x - goal.x) < 53.0 * Global.ps and abs(me.translation.z) < 50.0 * Global.ps:
			return me
	if randf() > quality:
		return null
	var best = null
	for i in range(1, Global.squad):
		var p = players[i]
		if p == crosser or p.carded > 1 or _isOffsidePosition(p):
			continue
		if abs(p.translation.x - goal.x) < 53.0 * Global.ps and abs(p.translation.z) < 50.0 * Global.ps:
			if best == null:
				best = p
			elif low and p.translation.distance_squared_to(goal) < best.translation.distance_squared_to(goal):
				best = p
			elif not low and p.pAerial > best.pAerial:
				best = p
	if best == null:
		return null
	var miss = lerp(9.0, 2.5, max(tdata.crossing, tdata.setPieces))
	if specialist:
		miss = min(miss, 1.0)
	return best.translation + Vector3(rand_range( - miss, miss), 0.0, rand_range( - miss, miss))

# Crosses don't always drop into the box: with a team-mate open just outside it (or an open man in
# it) the ball can go to him instead. Returns the team-mate to aim at, or null for the usual drop.
const OPEN_CROSS_CHANCE = 0.55
const OPEN_CROSS_MIN_DEPTH = 16.0      # off the goal line
const OPEN_CROSS_MAX_DEPTH = 92.0      # about 45 beyond the edge of the box
const OPEN_CROSS_HALF_WIDTH = 62.0
const OPEN_CROSS_MIN_DIST = 24.0       # from the crosser
const OPEN_CROSS_FREE = 11.0           # nearest opponent at least this far: he is open
func _openCrossMate(crosser, _low):
	if randf() > OPEN_CROSS_CHANCE:
		return null
	var ps = Global.ps
	var cdepth = abs(goal.x - crosser.translation.x)
	var best = null
	var bestScore = - 1000.0
	var bestFree = 0.0
	for i in range(1, Global.squad):
		var p = players[i]
		if p == crosser or p.carded > 1 or _isOffsidePosition(p):
			continue
		var depth = abs(goal.x - p.translation.x)
		if depth < OPEN_CROSS_MIN_DEPTH * ps or depth > OPEN_CROSS_MAX_DEPTH * ps or depth > cdepth + 10.0 * ps:
			continue
		if abs(p.translation.z) > OPEN_CROSS_HALF_WIDTH * ps:
			continue
		var dist = Vector2(p.translation.x - crosser.translation.x, p.translation.z - crosser.translation.z).length()
		if dist < OPEN_CROSS_MIN_DIST * ps:
			continue
		var free = 40.0
		for j in range(1, Global.squad):
			var o = opponent.players[j]
			if o.carded > 1:
				continue
			free = min(free, Vector2(p.translation.x - o.translation.x, p.translation.z - o.translation.z).length())
		if free < OPEN_CROSS_FREE * ps:
			continue
		var score = min(free, 30.0) + (1.0 - depth / (OPEN_CROSS_MAX_DEPTH * ps)) * 14.0 - dist * 0.1
		if depth < 48.0 * ps:
			score += 6.0
		score += rand_range(0.0, 6.0)
		if score > bestScore:
			bestScore = score
			best = p
			bestFree = free
	return best

# --- 11v11 offside --------------------------------------------------------------------
# Supporting attackers stay level with the second-last opponent, or the ball if it is further
# forward. Runs onto a pass use their own states, so through balls can still beat the line.
const ONSIDE_MARGIN = 3.5
const LINE_LOOKAHEAD = 0.6
const OFFSIDE_RETREAT = 4.0

var onsideFrame = - 1
var onsideLine = 0.0

func _onsideLine():
	var frame = Engine.get_idle_frames()
	if frame != onsideFrame:
		onsideFrame = frame
		# Read the line where it is about to be: a high line stepping up drags it back, so
		# runners pull back with it instead of being caught offside.
		var depths = []
		for oi in range(0, Global.squad):
			var o = opponent.players[oi]
			if o.carded < 2:
				var d = o.translation.x * playDir
				var v = o.velocity.x * playDir if o.velocity is Vector3 else 0.0
				depths.append(min(d, d + v * LINE_LOOKAHEAD))
		depths.sort()
		var secondLast = depths[depths.size() - 2]
		onsideLine = max(max(secondLast, Global.ballpos.x * playDir), 0.0)
	return onsideLine

func _keepOnside(p, pid):
	if not Global.gameOn or players[pid] == pplayer:
		return p
	var limit = _onsideLine() - ONSIDE_MARGIN
	# Already caught beyond the line: drop back further so he is onside quickly.
	if players[pid].translation.x * playDir > _onsideLine():
		limit -= OFFSIDE_RETREAT
	if p.x * playDir > limit:
		p = Vector3(limit * playDir, p.y, p.z)
	return p

# Offside position, judged when the ball is played: in the opponents' half, ahead of the
# ball, and ahead of the second-last opponent.
func _isOffsidePosition(p):
	var depth = p.translation.x * playDir
	if depth <= 0.0 or depth <= ball.translation.x * playDir:
		return false
	var depths = []
	for oi in range(0, Global.squad):
		var o = opponent.players[oi]
		if o.carded < 2:
			depths.append(o.translation.x * playDir)
	depths.sort()
	return depths.size() >= 2 and depth > depths[depths.size() - 2]

# The offside line at the instant the ball is played: the second-last defender (keeper
# counted), but never behind the ball or the halfway line. Being level counts as onside.
const OFFSIDE_LEVEL = 0.4
var kickLine = 0.0

func _kickOffsideLine():
	var depths = []
	for oi in range(0, Global.squad):
		var o = opponent.players[oi]
		if o.carded < 2:
			depths.append(o.translation.x * playDir)
	depths.sort()
	var line = depths[depths.size() - 2] if depths.size() >= 2 else 1000.0
	return max(max(line, ball.translation.x * playDir), 0.0)

func _offsidePlayers(kicker):
	var flagged = {}
	kickLine = _kickOffsideLine()
	for i in range(1, Global.squad):
		var p = players[i]
		if p != kicker and p.carded < 2 and p.translation.x * playDir > kickLine + OFFSIDE_LEVEL:
			flagged[p] = true
	return flagged

func _offsideCalled(offender):
	if not Global.gameOn:
		return
	momentum = false
	isCorner = false
	Game.resetPos = offender.translation
	Game.resetPos.y = 0.25
	Global.gameOn = false
	state = teamState.FOUL
	ball._initialize()
	ball.translation = Game.resetPos
	opponent.state = teamState.FOULED
	Game.fkend = playDir if sign(playDir) != sign(Game.resetPos.x) and abs(Game.resetPos.x) > 40 * Global.ps else 0
	Game.fkzone = zone
	Game._offsideCall(opponent)
	Global.teamsReady[teamID - 1] = false
	for i in range(0, Global.squad):
		players[i].AI._defendFK()
		players[i].isAI = true
	opponent._fouled(Game.resetPos)
	state = teamState.LINEUP
