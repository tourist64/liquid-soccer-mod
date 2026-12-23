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

    def test_ai_uses_high_and_low_only_for_the_situation(self):
        body = self.body("_aiMentality")
        self.assertIn("var press = 0", body)
        self.assertIn("tactPress = press", body)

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
