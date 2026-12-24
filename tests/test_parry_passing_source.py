"""Parries follow the shot, possession sides keep the ball, attackers sprint forward."""
import re
import unittest
from pathlib import Path

SCENES = Path(__file__).resolve().parents[1] / "source/advanced/Scenes"


def func(name, file):
    text = (SCENES / file).read_text()
    m = re.search(r"^func %s\(.*?(?=^func |\Z)" % name, text, re.S | re.M)
    assert m, name
    return m.group(0)


class ParryPassing(unittest.TestCase):
    def test_parry_uses_the_shot(self):
        body = func("_parryVelocity", "SmartBall.gd")
        for need in ("linear_velocity", "shotV", ".bounce(", "lastPlayer.translation"):
            self.assertIn(need, body)
        self.assertNotIn("sign(ddir)", body)
        self.assertIn("_parryVelocity(", func("_reflectSaved", "SmartBall.gd"))

    def test_only_computer_players_are_slipped_past(self):
        self.assertIn("o.isAI", func("_startSlips", "SmartBall.gd"))
        self.assertIn("_keepShare(tm) <= 0.0", func("_startSlips", "SmartBall.gd"))
        self.assertIn("if tm.AIteam else tm.tdata.possession", func("_keepShare", "SmartBall.gd"))
        self.assertIn("_endSlips()", func("_ballTrapped", "SmartBall.gd"))

    def test_forced_pass_is_checked(self):
        self.assertIn("_passSafe(c, fallback)", func("_possPass", "Team.gd"))

    def test_attackers_sprint(self):
        body = func("_attackSprint", "AI.gd")
        self.assertIn("_onTheBall()", body)
        self.assertIn("stamina", body)
        for state in ("supportState", "playingState"):
            self.assertIn("_attackSprint(", func(state, "AI.gd"))

    def test_every_ai_side_only_plays_passes_that_arrive(self):
        self.assertIn("myTeam._aiPass(myPlayer, bestplayer)", func("findPass", "AI.gd"))
        body = func("_aiPass", "Team.gd")
        for need in ("_possReceiverOk(", "_possLaneClear(", "_possArrivalOk(", "_longPassOk(", "_breaking()"):
            self.assertIn(need, body)
        self.assertIn("PASS_ERR_AI", func("_passError", "SmartBall.gd"))
        self.assertIn("_keeperTarget(", func("_pickOut", "AIKeeper.gd"))

    def test_receiver_watches_the_ball_every_frame(self):
        self.assertIn("AI._collecting()", func("_process", "Player.gd"))
        self.assertIn("_takePass()", func("pcollectState", "AI.gd"))
        # Only computer sides get the help.
        self.assertIn("not myTeam.AIteam", func("_takePass", "AI.gd"))


if __name__ == "__main__":
    unittest.main()
