extends Control











func setVals( var dat, var r, var id):
	$ColorRect / Name.text = dat.name
	$ColorRect / Played.text = str(r)
	$ColorRect / Won.text = str(dat.w)
	$ColorRect / Drawn.text = str(dat.d)
	$ColorRect / Lost.text = str(dat.l)
	$ColorRect / For.text = str(dat.gf)
	$ColorRect / Against.text = str(dat.ga)
	$ColorRect / Points.text = str(dat.pts)
	if id % 2 == 0:
		$ColorRect.color.a = 0.8

func setWCVals( var dat, var r, var id):
	var mine = Global.teams[Global.tTeam].teamname == dat.name
	$ColorRect / Name.modulate = Color(0.12, 0.96, 0.51) if mine else Color(1, 1, 1)
	$ColorRect / Name.text = dat.name
	$ColorRect / Played.text = str(r)
	$ColorRect / For.text = str(dat.gf)
	$ColorRect / Against.text = str(dat.ga)
	$ColorRect / Points.text = str(dat.pts)
	if id % 2 == 0:
		$ColorRect.color.a = 0.8
	



