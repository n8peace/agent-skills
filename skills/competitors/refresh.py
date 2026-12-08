#!/usr/bin/env python3
"""Refresh public US App Store ratings and approximate shared-term ranks."""

import datetime
import json
import sys
import urllib.parse
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
BASE = "https://itunes.apple.com"


def fetch(path, params):
    url = BASE + path + "?" + urllib.parse.urlencode(params)
    request = urllib.request.Request(url, headers={"User-Agent": "competitors-refresh/1.0"})
    with urllib.request.urlopen(request, timeout=25) as response:
        payload = json.load(response)
    results = payload.get("results")
    if not isinstance(results, list):
        raise ValueError("Apple response has no results list")
    return results


def rank(results, track_id):
    for position, item in enumerate(results, 1):
        if item.get("trackId") == track_id:
            return position
    return None


def main():
    if len(sys.argv) != 2 or not sys.argv[1].replace("-", "").isalnum():
        raise SystemExit("usage: python3 -I refresh.py <product>")
    product = sys.argv[1].lower()
    path = DATA / (product + ".json")
    state = json.loads(path.read_text(encoding="utf-8"))
    if state.get("product") != product or state.get("country") != "us":
        raise ValueError("product or country mismatch")
    rivals = state["top_five"]
    ids = [state["our_app"]["track_id"]] + [r["track_id"] for r in rivals]
    if len(rivals) != 5 or len(set(ids)) != 6 or any(not isinstance(i, int) or i <= 0 for i in ids):
        raise ValueError("replace template IDs with six distinct positive App Store track IDs")
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    found = {x["trackId"]: x for x in fetch("/lookup", {"country": "us", "id": ",".join(map(str, ids))}) if "trackId" in x}
    for app in [state["our_app"]] + rivals:
        item = found.get(app["track_id"])
        app["rating"] = item.get("averageUserRating") if item else None
        app["rating_count"] = item.get("userRatingCount") if item else None
        app["rating_source"] = BASE + "/lookup?" + urllib.parse.urlencode({"country": "us", "id": app["track_id"]})
        app["rank_by_term"] = {}
    for term in state["shared_terms"]:
        results = fetch("/search", {"country": "us", "entity": "software", "limit": 200, "term": term})
        for app in [state["our_app"]] + rivals:
            app["rank_by_term"][term] = rank(results, app["track_id"])
    state["date"] = now[:10]
    state["last_refreshed_at"] = now
    snapshot = {
        "at": now,
        "product": product,
        "country": "us",
        "whitespace_moves_shipped_by_quarter": state["whitespace_moves_shipped_by_quarter"],
        "our_rank_by_term": state["our_app"]["rank_by_term"],
        "rivals": [{"name": r["name"], "rating": r["rating"], "rating_count": r["rating_count"], "rank_by_term": r["rank_by_term"]} for r in rivals],
    }
    log_path = DATA / "log.jsonl"
    previous = []
    if log_path.exists():
        for line in log_path.read_text(encoding="utf-8").splitlines():
            entry = json.loads(line)
            if entry.get("product") == product:
                previous.append(entry)
    def metric_key(entry):
        return (entry.get("whitespace_moves_shipped_by_quarter"), entry.get("our_rank_by_term"),
                [(r.get("name"), r.get("rank_by_term")) for r in entry.get("rivals", [])])
    snapshot["metric_flat_three_reads"] = (
        len(previous) >= 2 and
        metric_key(previous[-2]) == metric_key(previous[-1]) == metric_key(snapshot)
    )
    # Only persist a complete read. A failed request leaves both files untouched.
    temp = path.with_suffix(".json.tmp")
    temp.write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temp.replace(path)
    with log_path.open("a", encoding="utf-8") as log:
        log.write(json.dumps(snapshot, separators=(",", ":"), ensure_ascii=False) + "\n")
    print(json.dumps(snapshot, indent=2, ensure_ascii=False))
    if snapshot["metric_flat_three_reads"]:
        print("Metrics flat for three reads: change the skill or selected moves.", file=sys.stderr)


if __name__ == "__main__":
    main()
