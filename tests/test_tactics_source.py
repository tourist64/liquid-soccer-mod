from pathlib import Path
import unittest

TEAM = Path(__file__).resolve().parents[1] / "source" / "advanced" / "Scenes" / "Team.gd"


class TacticsSourceTests(unittest.TestCase):
    def setUp(self):
        self.team = TEAM.read_text(encoding="utf-8")

    def body(self, name):
        return self.team.split("func " + name + "(", 1)[1].split("\nfunc ", 1)[0]

    def test_balanced_leaves_the_sides_own_shape_alone(self):
        self.assertIn("(tactMentality == 0 and tactLine == 0 and tactPress == 0) or not Global.gameOn:\n\t\treturn p",
                      self.body("_tactShift"))

    def test_ai_managers_follow_the_score(self):
        body = self.body("_aiMentality")
        self.assertIn("tactLine = 1 if diff > 0 else 0", body)
        self.assertIn("tactPress = -1 if diff <= - AI_LOW_BLOCK_BEHIND else 0", body)
        self.assertIn("const AI_LOW_BLOCK_BEHIND = 3", self.team)
        # Every side, Arsenal included.
        self.assertNotIn("arsenal", body.lower())

    def test_at_most_two_stay_up_when_defending_a_corner(self):
        self.assertIn("const CORNER_UP_MAX = 2", self.team)
        self.assertIn("cornerUp.size() < CORNER_UP_MAX", self.body("_pickCornerUp"))
        self.assertIn("min(tdata.cornerOutlets, CORNER_UP_MAX)", self.body("_cornerOutletIds"))
        self.assertIn("_assignCornerMarks()", self.body("_defendCorner"))
        # They keep their men once it's struck, and nobody follows a man who stayed on halfway.
        self.assertIn("cornerMark.has(pid)", self.body("_getPlayPos"))
        self.assertIn("_staysBackAtCorner(i)", self.body("_assignCornerMarks"))

    def test_two_men_stay_back_on_our_corners(self):
        self.assertIn("_pickCornerCover()", self.body("_corner"))
        self.assertIn("_isCornerCover(pid)", self.body("_getPlayPos") + self.body("_getPlayPosRaw"))

    def test_kickoff_uses_separate_lines(self):
        # The defending shape clamped to one line stood high-defending sides in a flat row.
        self.assertIn("tdata.mid", self.body("_kickoffSpot"))
        for name in ("_resetTeam", "_lineup"):
            self.assertIn("_kickoffSpot(i)", self.body(name))

    def test_corner_camera_fits_goal_and_box(self):
        cam = TEAM.with_name("Camera.gd").read_text(encoding="utf-8")
        self.assertIn("game._cornerView()", cam)
        self.assertEqual(cam.count("if _cornerStep(delta):"), 1)

    def test_shifts_are_limited(self):
        body = self.body("_tactShift")
        for limit in ("TACT_MAX_SHIFT", "TACT_MAX_LINE_UP", "TACT_LINE_CEILING", "TACT_FLOOR"):
            self.assertIn(limit, body)
        self.assertIn("HIGH_PRESS_MAX", self.body("_counterPresser"))

    def test_deep_and_low_press_parks_everyone(self):
        self.assertIn("tactPress < 0 and (tactLine < 0 or tactMentality < 0)", self.body("_parked"))
        # Nothing may pull a man out of the banks: outlets, poachers, pressers or distant marks.
        for name in ("_isStayUp", "_isPoacher", "_trackPresser", "_trackBackSpot", "_markable", "_getPlayPos"):
            self.assertIn("_parkedBus()", self.body(name), name)
        self.assertIn("_parkHold(", self.body("_getPlayPos"))
        # The wall stays in front of the keeper and gets in the way of the shot.
        self.assertIn("_keeperFront()", self.body("_inFrontOfKeeper"))
        self.assertIn("_parkShotWall(", self.body("_parkPlan"))


if __name__ == "__main__":
    unittest.main()
