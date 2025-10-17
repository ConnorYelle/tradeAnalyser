import requests
from bs4 import BeautifulSoup
import json

teams = [
	# American League East
	"yankees", "redsox", "bluejays", "rays", "orioles",
	# American League Central
	"tigers", "guardians", "whitesox", "royals", "twins",
	# American League West
	"astros", "angels", "mariners", "athletics", "rangers",
    # National League East
    "mets", "phillies", "braves", "nationals", "marlins",
    # National League Central
    "cubs", "cardinals", "brewers", "pirates", "reds",
    # National League West
    "dodgers", "giants", "padres", "rockies", "dbacks"
]
def get_roster(team):
    url = f"https://www.mlb.com/{team}/roster/depth-chart/"
    res = requests.get(url)
    soup = BeautifulSoup(res.text, "html.parser")

    players = []

    for row in soup.select("table.roster__table tbody tr"):
        img_tag = row.select_one(".player-thumb__back img")
        name_tag = row.select_one(".info a")
        if img_tag and name_tag:
            players.append({
                "name": name_tag.text.strip(),
                "headshot": img_tag["src"]
            })

    return players

if __name__ == "__main__":
	all_teams_data = {team: get_roster(team) for team in teams}

	with open("mlb_rosters.json", "w") as f:
		json.dump(all_teams_data, f, indent=2)

