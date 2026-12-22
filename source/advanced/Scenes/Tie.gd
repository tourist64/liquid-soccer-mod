extends Control

const OWN = Color(0.12, 0.96, 0.51)











func _setTie( var t1, var t2, var s1, var s2, var isP, var isP2):
	$T1.text = t1
	$T2.text = t2
	$S1.text = str(s1)
	$S2.text = str(s2)
	# Your own team is the green one.
	$T1.modulate = OWN if isP else Color(1, 1, 1)
	$T2.modulate = OWN if isP2 else Color(1, 1, 1)
