import math
import re
import unittest
from pathlib import Path

SOURCE = (Path(__file__).resolve().parents[1] / "source/advanced/Scenes/MatchStats.gd").read_text(encoding="utf-8")
C = {k: float(v) for k, v in re.findall(r"const (\w*XG\w*) = ([\d.]+)", SOURCE)}
HALF_GOAL = 3.66


def xg(metres, blockers=0, pressed=False, beaten=False, aerial=False):
    z = C["XG_BASE"] + C["XG_VIEW"] * math.log(2 * math.atan(HALF_GOAL / metres))
    z -= C["XG_BLOCKER"] * min(blockers, 3) + C["XG_PRESSED"] * pressed + C["XG_HEADER"] * aerial
    z += C["XG_KEEPER_BEATEN"] * beaten
    return min(max(1 / (1 + math.exp(-z)), 0.01), 0.97)


class ExpectedGoalsTests(unittest.TestCase):
    def test_big_chances_are_worth_a_lot(self):
        self.assertGreater(xg(5), 0.65)
        self.assertGreater(xg(11), 0.4)
        self.assertGreater(xg(11, beaten=True), 0.8)

    def test_long_shots_and_crowded_ones_are_not(self):
        self.assertLess(xg(28), 0.1)
        self.assertLess(xg(16, blockers=3), 0.12)
        self.assertLess(xg(8, aerial=True), xg(8))

    def test_dead_balls_count_and_shootouts_do_not(self):
        body = SOURCE.split("func shot(", 1)[1].split("\nfunc ", 1)[0]
        self.assertIn("Global.isPenalties", body)
        self.assertNotIn("not Global.gameOn", body)
        self.assertIn("PENALTY_XG", body)


if __name__ == "__main__":
    unittest.main()
