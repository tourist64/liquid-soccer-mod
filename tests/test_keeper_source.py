from pathlib import Path
import unittest


SCENES = Path(__file__).resolve().parents[1] / "source/advanced/Scenes"


def _body(source, name):
    start = source.index("func %s(" % name)
    end = source.find("\nfunc ", start + 1)
    return source[start:end if end != -1 else len(source)]


class KeeperSourceTests(unittest.TestCase):
    def test_human_keeper_kick_buttons_release_ball_at_feet(self):
        body = _body((SCENES / "Keeper.gd").read_text(encoding="utf-8"), "checkInput")
        self.assertIn("AI._ballAtFeet()", body)
        for action in ("cshoot", "cthru", "cchip"):
            self.assertIn("Input.is_action_pressed(%s)" % action, body)
        self.assertIn("AI._footPass(passD)", body)

    def test_keeper_ai_has_foot_helpers(self):
        source = (SCENES / "AIKeeper.gd").read_text(encoding="utf-8")
        self.assertIn("ball._isTrapped()", _body(source, "_ballAtFeet"))
        foot = _body(source, "_footPass")
        self.assertIn("_passBall", foot)
        self.assertIn("_clearBall()", foot)

    def test_ai_keeper_boots_ball_at_feet_whatever_his_state(self):
        source = (SCENES / "AIKeeper.gd").read_text(encoding="utf-8")
        update = _body(source, "_update")
        self.assertIn("_ballAtFeet()", update)
        self.assertIn("_clearBall()", update)
        # Checked before the state function runs, so ACTIVE/DEFEND can't leave him holding it.
        self.assertLess(update.index("_clearBall()"), update.index("stateFunc[state]"))

    def test_keeper_does_not_parry_his_own_clearance(self):
        kick = _body((SCENES / "AIKeeper.gd").read_text(encoding="utf-8"), "_kickBall")
        self.assertIn("ball.player == myPlayer", kick)
        self.assertLess(kick.index("myPlayer.canSave = false"), kick.index("tryLongPass()"))
        self.assertIn("myPlayer.canSave = true", kick)


if __name__ == "__main__":
    unittest.main()
