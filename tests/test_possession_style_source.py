from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1] / "source/advanced"
TEAM = ROOT / "Scenes/Team.gd"
AI = ROOT / "Scenes/AI.gd"
TEAM_RES = ROOT / "Team.gd"

POSSESSION_TEAMS = [
    "Teams/5/Arsenal.tres",
    "Teams/5/Barcelona.tres",
    "Teams/5/Barcelona 2011.tres",
    "Teams/5/Man City.tres",
    "Teams/6/Arsenal.tres",
    "Teams/6/Barcelona.tres",
    "Teams/6/Man City.tres",
    "Teams/7/Arsenal.tres",
    "Teams/7/Barcelona.tres",
    "Teams/7/Man City.tres",
    "Teams/1/Barca.tres",
    "Teams/1/Barcelona.tres",
    "Teams/0/Espana.tres",
]


class PossessionStyleSourceTests(unittest.TestCase):
    def test_team_resource_has_possession_field_defaulting_off(self):
        self.assertIn("export (float) var possession = 0.0", TEAM_RES.read_text(encoding="utf-8"))

    def test_possession_teams_opt_in(self):
        for rel in POSSESSION_TEAMS:
            text = (ROOT / rel).read_text(encoding="utf-8")
            m = re.search(r"^possession = ([0-9.]+)$", text, re.M)
            self.assertIsNotNone(m, rel)
            self.assertGreater(float(m.group(1)), 0.0, rel)

    def test_other_teams_unchanged(self):
        for rel in ["Teams/5/Real Madrid.tres", "Teams/5/Liverpool.tres", "Teams/7/PSG.tres", "Teams/0/Brazil.tres"]:
            self.assertNotIn("possession =", (ROOT / rel).read_text(encoding="utf-8"), rel)

    def test_ai_hooks_are_gated_on_possession_style(self):
        ai = AI.read_text(encoding="utf-8")
        body = ai[ai.index("func findPass():"):ai.index("func _backPassToKeeper")]
        self.assertIn("if myTeam._possStyle():", body)
        self.assertIn("myTeam._possPass(myPlayer, bestplayer)", body)
        self.assertIn("myTeam._possHoldShot(myPlayer)", ai)
        self.assertIn("myTeam._possKeepItShort(myPlayer, true)", ai)
        team = TEAM.read_text(encoding="utf-8")
        self.assertIn("return tdata != null and tdata.possession > 0.0", team)
        self.assertIn("_possTriangle(_getPlayPosRaw(pid), pid)", team)
        # Short passes only: the longest possession pass stays under the 70-unit chip threshold.
        max_len = float(re.search(r"^const POSS_MAX = ([0-9.]+)", team, re.M).group(1))
        self.assertLess(max_len * 1.15, 70.0)



class PossessionPassSafetySourceTests(unittest.TestCase):
    def test_pass_choice_skips_pressed_receivers_and_blocked_lanes(self):
        team = TEAM.read_text(encoding="utf-8")
        body = team[team.index("func _possBest("):team.index("# A through ball for a possession side")]
        self.assertIn("_possReceiverOk(from, tpt, need * Global.ps)", body)
        self.assertIn("_possLaneClear(from, tpt, POSS_LANE * Global.ps)", body)
        self.assertIn("POSS_EDGE", body)

    def test_possession_pass_aim_stays_inside_the_pitch(self):
        ai = AI.read_text(encoding="utf-8")
        self.assertIn("myTeam._possAim(myTeam._possLead(pos, bestplayer))", ai)

    def test_no_forced_pass_when_nothing_is_on(self):
        ai = AI.read_text(encoding="utf-8")
        body = ai[ai.index("if myTeam._possStyle():"):ai.index("if bestplayer != null:", ai.index("if myTeam._possStyle():"))]
        self.assertIn("_backPassToKeeper()", body)
        self.assertIn("return", body)
        team = TEAM.read_text(encoding="utf-8")
        self.assertIn("if best == null and urgency >= 1.0 and fallback != null and _passSafe(c, fallback) and _possReceiverOk(", team)



class SprintPressEscapeSourceTests(unittest.TestCase):
    def test_every_ai_side_escapes_a_sprinting_presser(self):
        ai = AI.read_text(encoding="utf-8")
        body = ai[ai.index("func findPass():"):ai.index("func _backPassToKeeper")]
        # Computer sides look for the safe ball every time, tighter when pressed.
        self.assertIn("myTeam._aiPass(myPlayer, bestplayer)", body)
        self.assertIn("myTeam._escapePass(myPlayer)", body)
        team = TEAM.read_text(encoding="utf-8")
        self.assertIn("func _sprintPress(c):", team)
        self.assertIn("_possPressed(c)", team.split("func _aiPass(", 1)[1].split("\nfunc ", 1)[0])
        self.assertIn("return _possNearestOpp(c.translation) < POSS_PRESSED * Global.ps or _sprintPress(c)", team)


if __name__ == "__main__":
    unittest.main()
