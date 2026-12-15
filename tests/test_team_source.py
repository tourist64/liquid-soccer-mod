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

    def test_close_range_finishing_is_read_from_squad_and_only_mbappe_has_it(self):
        source = SOURCE.read_text(encoding="utf-8")
        self.assertIn('p.set("pCloseRange", pp.get("closeRange", 0.0))', source)
        player = (SOURCE.parent / "Player.gd").read_text(encoding="utf-8")
        body = player[player.index("func shoot("):player.index("func _fkPower")]
        self.assertIn("pCloseRange", body)
        teams = SOURCE.parents[1] / "Teams"
        owners = set()
        for f in teams.rglob("*.tres"):
            lines = f.read_text(encoding="utf-8").splitlines()
            for i, line in enumerate(lines):
                if line.startswith('"closeRange"'):
                    owners.add(lines[i + 1])
        self.assertEqual(owners, {'"name": "K Mbappe",'})


if __name__ == "__main__":
    unittest.main()
