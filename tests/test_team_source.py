from pathlib import Path
import unittest


SOURCE = Path(__file__).resolve().parents[1] / "source/advanced/Scenes/Team.gd"


class TeamSourceTests(unittest.TestCase):
    def test_setup_formation_resets_both_formation_buffers(self):
        source = SOURCE.read_text(encoding="utf-8")
        start = source.index("func setupFormation():")
        body = source[start:source.index("func setPlayerParams", start)]
        self.assertIn("formation.clear()", body)
        self.assertIn("cformation.clear()", body)

    def test_man_marking_leaves_keeper_and_outlets_alone(self):
        source = SOURCE.read_text(encoding="utf-8")
        start = source.index("func _canManMark(p):")
        body = source[start:source.index("func _markable", start)]
        self.assertIn("id == 0", body)
        self.assertIn("_isStayUp(id)", body)
        self.assertIn("p == closest", body)

    def test_playing_state_uses_man_marks(self):
        ai = (SOURCE.parent / "AI.gd").read_text(encoding="utf-8")
        start = ai.index("func playingState():")
        body = ai[start:ai.index("func supportState", start)]
        self.assertIn("myTeam._manMarkAllSpot(myPlayer)", body)


if __name__ == "__main__":
    unittest.main()
