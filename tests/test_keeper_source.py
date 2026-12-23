from pathlib import Path
import unittest


SCENES = Path(__file__).resolve().parents[1] / "source/advanced/Scenes"


def _body(source, name):
    start = source.index("func %s(" % name)
    end = source.find("\nfunc ", start + 1)
    return source[start:end if end != -1 else len(source)]


class KeeperSourceTests(unittest.TestCase):
    def test_human_keeper_boots_ball_at_feet_without_a_button(self):
        body = _body((SCENES / "Keeper.gd").read_text(encoding="utf-8"), "checkInput")
        self.assertIn("AI._ballAtFeet()", body)
        self.assertIn("AI._bootFirstTouch()", body)
        # Checked before any button, so he never dribbles it.
        self.assertLess(body.index("AI._bootFirstTouch()"), body.index("Input.is_action_pressed(cchip)"))
        self.assertNotIn("_footPass", body)
        # Kick buttons still send away a ball in his hands.
        for action in ("cshoot", "cthru", "cchip"):
            self.assertIn("Input.is_action_pressed(%s)" % action, body)

    def test_ai_keeper_boots_ball_at_feet_whatever_his_state(self):
        source = (SCENES / "AIKeeper.gd").read_text(encoding="utf-8")
        update = _body(source, "_update")
        self.assertIn("_ballAtFeet()", update)
        self.assertIn("_bootFirstTouch()", update)
        # Checked before the state function runs, so ACTIVE/DEFEND can't leave him holding it.
        self.assertLess(update.index("_bootFirstTouch()"), update.index("stateFunc[state]"))

    def test_ai_keeper_never_traps_a_pass_back(self):
        meet = _body((SCENES / "AIKeeper.gd").read_text(encoding="utf-8"), "_meetingPass")
        self.assertNotIn("_ballTrapped", meet)
        self.assertIn("_bootFirstTouch()", meet)

    def test_first_touch_boot_leaves_when_the_foot_meets_it(self):
        source = (SCENES / "AIKeeper.gd").read_text(encoding="utf-8")
        boot = _body(source, "_bootFirstTouch")
        # Swing first, wait for the foot, then the ball goes.
        swing = boot.index('start("kick")')
        contact = boot.index("create_timer(KICK_CONTACT / pace)")
        self.assertLess(swing, contact)
        self.assertLess(contact, boot.index("tryLongPass("))
        self.assertLess(boot.index("myPlayer.canSave = false"), boot.index("tryLongPass("))
        self.assertIn("if booting and Global.gameOn and _ballAtFeet():", boot)
        self.assertIn("_bootFirstTouch(true)", _body(source, "_bootBall"))
        # With nobody to aim at, a long ball goes up the pitch, never along a stale passDir.
        self.assertIn("BOOT_LENGTH", _body(source, "tryLongPass"))

    def test_weak_balls_are_booted_strong_shots_saved(self):
        weak = _body((SCENES / "AIKeeper.gd").read_text(encoding="utf-8"), "_isWeakBall")
        self.assertIn("WEAK_BALL_PACE", weak)
        self.assertIn("Global.penOn", weak)
        save = _body((SCENES / "Keeper.gd").read_text(encoding="utf-8"), "doSave")
        self.assertLess(save.index("AI._isWeakBall()"), save.index("ball._ballCaught(self)"))

    def test_keeper_does_not_parry_his_own_clearance(self):
        kick = _body((SCENES / "AIKeeper.gd").read_text(encoding="utf-8"), "_kickBall")
        self.assertIn("ball.player == myPlayer", kick)
        self.assertLess(kick.index("myPlayer.canSave = false"), kick.index("tryLongPass()"))
        self.assertIn("myPlayer.canSave = true", kick)


if __name__ == "__main__":
    unittest.main()
