import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "source" / "advanced"


def squads(folder):
    for path in sorted((ROOT / "Teams" / folder).glob("*.tres")):
        text = path.read_text(encoding="utf-8")
        players = [m.group(1) for m in re.finditer(r"player\d+ = \{(.*?)\n\}", text, re.S)]
        yield path, text, players


def stat(player, key):
    found = re.search(r'"%s": ([\d.]+)' % key, player)
    return float(found.group(1)) if found else None


class FcStatsSourceTests(unittest.TestCase):
    def test_modded_squads_hold_ratings_out_of_100(self):
        # A squad with FC pace but no statScale puts every player at the top speed.
        for folder in ("5", "6", "7"):
            for path, text, players in squads(folder):
                self.assertIn("statScale = 100.0", text, path)
                for player in players:
                    for key in ("speed", "shoot", "curl", "agility", "smart", "aggression"):
                        self.assertGreater(stat(player, key), 12, (path, key))

    def test_typical_player_moves_at_the_original_games_pace(self):
        curve = re.search(r'"speed": (\[\[.*?\]\])', (ROOT / "Team.gd").read_text(encoding="utf-8")).group(1)
        points = eval(curve, {"__builtins__": {}})

        def pace(v):
            for (x0, y0), (x1, y1) in zip(points, points[1:]):
                if v <= x1:
                    return y0 + (max(v, x0) - x0) * (y1 - y0) / (x1 - x0)
            return points[-1][1]

        paces = [pace(stat(p, "speed")) for _, _, ps in squads("5") for p in ps[1:]]
        self.assertLess(sum(paces) / len(paces), 6.0)
        self.assertLess(max(paces), 9.0)

    def test_modded_modes_use_the_original_lob_and_pass_cap(self):
        ball = (ROOT / "Scenes" / "SmartBall.gd").read_text(encoding="utf-8")
        player = (ROOT / "Scenes" / "Player.gd").read_text(encoding="utf-8")
        self.assertIn("if Global.originalPasses() and not keepPace:\n\t\tmaxSpeed = 0.0", ball)
        # Long lobs go up like a keeper's kick and keep their own pace.
        self.assertIn("_highLob(myTeam.passDir)", player)
        self.assertIn("self, LOB_MAX_PACE, true)", player)
        self.assertIn("myTeam.passDir + Vector3(0, lift * 30.0, 0)) * 0.8", player)


if __name__ == "__main__":
    unittest.main()
