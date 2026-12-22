from pathlib import Path
import re
import unittest

SCENES = Path(__file__).resolve().parents[1] / "source" / "advanced" / "Scenes"


def members(name):
    text = (SCENES / name).read_text(encoding="utf-8")
    return set(re.findall(r"^(?:func|(?:export[^\n]*? )?var|const|enum)\s+(\w+)", text, re.M))


def code(name):
    lines = (SCENES / name).read_text(encoding="utf-8").splitlines()
    return "\n".join(line for line in lines if not line.lstrip().startswith("#"))


class TutorialSourceTests(unittest.TestCase):
    """The tutorial's stand-in team must have everything players use on a real one.

    The web build stops dead on a missing function, and the tutorial is the first thing a new
    player sees.
    """

    def test_stand_in_team_has_everything_players_use(self):
        team, stand_in = members("Team.gd"), members("PracticePlayers.gd")
        for name in ("Player.gd", "AI.gd", "SmartBall.gd"):
            used = set(re.findall(r"\bmyTeam\.(?:opponent\.)?(\w+)", code(name)))
            self.assertEqual(set(), (used & team) - stand_in, name)

    def test_tutorial_has_everything_players_use_on_the_match(self):
        match, tutorial = members("Game.gd"), members("training.gd")
        used = set(re.findall(r"\bmyTeam\.Game\.(\w+)", code("Player.gd")))
        self.assertEqual(set(), (used & match) - tutorial)


if __name__ == "__main__":
    unittest.main()
