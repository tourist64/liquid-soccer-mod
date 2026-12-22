from pathlib import Path
import unittest


SCENES = Path(__file__).resolve().parents[1] / "source/advanced/Scenes"


class ManMarkingSourceTests(unittest.TestCase):
    def test_man_marking_leaves_keeper_outlets_and_presser_alone(self):
        source = (SCENES / "Team.gd").read_text(encoding="utf-8")
        start = source.index("func _canManMark(p):")
        body = source[start:source.index("func _markable", start)]
        self.assertIn("id == 0", body)
        self.assertIn("_isStayUp(id)", body)
        self.assertIn("p == closest", body)

    def test_playing_state_uses_man_marks(self):
        ai = (SCENES / "AI.gd").read_text(encoding="utf-8")
        start = ai.index("func playingState():")
        body = ai[start:ai.index("func supportState", start)]
        self.assertIn("myTeam._manMarkAllSpot(myPlayer)", body)

    def test_marking_comes_back_after_a_corner(self):
        team = (SCENES / "Team.gd").read_text(encoding="utf-8")
        body = team.split("func _cornerTick(delta):", 1)[1].split("\nfunc ", 1)[0]
        self.assertIn("isCorner = false", body)
        game = (SCENES / "Game.gd").read_text(encoding="utf-8")
        for side in ("team1", "team2"):
            self.assertIn(side + "._cornerTick(delta)", game)


if __name__ == "__main__":
    unittest.main()
