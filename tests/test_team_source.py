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

    def test_ai_corner_keeps_a_man_on_mbappe(self):
        source = SOURCE.read_text(encoding="utf-8")
        corner = source[source.index("func _corner( var side, var e):"):source.index("func _defendCorner():")]
        self.assertIn("_pickMbappeWatch()", corner)
        pick = source[source.index("func _pickMbappeWatch():"):source.index("func _isMbappeWatch(pid):")]
        self.assertIn("not AIteam", pick)
        self.assertIn("Game.kickTaker", pick)
        for func in ("func _getPlayPos(pid):", "func _getDefendPos(pid):", "func _getMarkPosition( var pid):"):
            body = source[source.index(func):]
            body = body[:body.index("\nfunc ", 1)]
            self.assertIn("_isMbappeWatch(pid)", body, func)


if __name__ == "__main__":
    unittest.main()
