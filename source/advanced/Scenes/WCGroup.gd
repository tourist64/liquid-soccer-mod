extends Control


var league = null
var table = []
var myG = null
var ties = []
var ctie = 0
var isPlayerGroup = false

func _ready():
	
	
	var t = $TextureRect / TeamEntry
	table.append(t)
	t = $TextureRect / TeamEntry2
	table.append(t)
	t = $TextureRect / TeamEntry3
	table.append(t)
	t = $TextureRect / TeamEntry4
	table.append(t)
	league = Global.tournament
	_fcLayout()

const FCUI = preload("res://Scenes/FCUI.gd")
var fcBack = null

func _fcLayout():
	$TextureRect.texture = null
	$TextureRect2.texture = null
	fcBack = FCUI.panel(self, 0, 0, 420, 372)
	move_child(fcBack, 0)
	FCUI.text($TextureRect / Label, 28, FCUI.TXT, Label.ALIGN_CENTER)

func _initGroup( var g):
	ties = $Ties.get_children()
	
	$TextureRect / Label.text = g.groupName
	_fcHeads()
	myG = g
	_updateTable()
	var chk = 3
	if Global.tType == 4:
		chk = 6
	if Global.tournament.cr < chk:
		_updateFixtures(g)
	_hideEmpty()
		
	
func _updateTable():
	
	for i in range(0, 4):
		table[i].setWCVals(myG.table[i], Global.tournament.cr, i)
	
	var f = 0
	var e = 3
	if Global.tType == 4:
		if Global.tournament.cr > 2:
			e = 6
			f = 3
	for _j in range(f, min(Global.tournament.cr, e)):
		var t1 = myG.teams[myG.games[f]]
		var t2 = myG.teams[myG.games[f + 1]]
		var t1p = false
		var t2p = false
		if t1 == Global.tTeam:
				t1p = true
		elif t2 == Global.tTeam:
				t2p = true
		if t1p or t2p:
			isPlayerGroup = true
			fcBack.add_stylebox_override("panel", FCUI.box(FCUI.PANEL, 2, FCUI.ACC))
		ties[ctie]._setTie(Global.teams[t1].teamname, Global.teams[t2].teamname, myG.cround[ctie].x, myG.cround[ctie].y, t1p, t2p)
		t1 = myG.teams[myG.games[f + 2]]
		t2 = myG.teams[myG.games[f + 3]]
		t1p = false
		t2p = false
		if t1 == Global.tTeam:
				t1p = true
		elif t2 == Global.tTeam:
				t2p = true
		ties[ctie + 1]._setTie(Global.teams[t1].teamname, Global.teams[t2].teamname, myG.cround[ctie + 1].x, myG.cround[ctie + 1].y, t1p, t2p)
		f += 4
		ctie += 2

func _updateFixtures( var g):
	
	var r = Global.tournament.cr * 4
	var t1 = g.teams[g.fixtures[r]]
	var t2 = g.teams[g.fixtures[r + 1]]
	var t1p = false
	var t2p = false
	if t1 == Global.tTeam:
			t1p = true
	elif t2 == Global.tTeam:
			t2p = true
	ties[ctie]._setTie(Global.teams[t1].teamname, Global.teams[t2].teamname, 0, 0, t1p, t2p)
	t1 = g.teams[g.fixtures[r + 2]]
	t2 = g.teams[g.fixtures[r + 3]]
	t1p = false
	t2p = false
	if t1 == Global.tTeam:
			t1p = true
	elif t2 == Global.tTeam:
			t2p = true
	ties[ctie + 1]._setTie(Global.teams[t1].teamname, Global.teams[t2].teamname, 0, 0, t1p, t2p)

# Small headings over the standings, lined up with the first row's own numbers.
func _fcHeads():
	var row = $TextureRect / TeamEntry
	for h in [["Played", "P"], ["For", "F"], ["Against", "A"], ["Points", "PTS"]]:
		var n = row.get_node("ColorRect/" + h[0])
		var at = (row.rect_position + (row.get_node("ColorRect").rect_position + n.rect_position) * row.rect_scale) * $TextureRect.rect_scale
		FCUI.label(self, h[1], at.x - 9, 18, 40, 20, 15, FCUI.DIM, Label.ALIGN_LEFT, false)
	$TextureRect / Label.align = Label.ALIGN_LEFT
	$TextureRect / Label.rect_position.x = row.rect_position.x

# Rounds that have not been drawn yet have no names, so leave their rows out.
func _hideEmpty():
	for t in ties:
		t.visible = t.get_node("T1").text.strip_edges() != ""
