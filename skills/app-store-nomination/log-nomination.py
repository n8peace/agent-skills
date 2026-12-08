#!/usr/bin/env python3
"""Nomination log. Stdlib only, no model. One nomination = one --id; the newest row per id wins.

  log-nomination.py --id sample-app-2027-01-15 --app "Sample App" --type APP_ENHANCEMENTS \
      --publish-date 2027-01-15 --filed no --notes "draft"
  log-nomination.py --id sample-app-2027-01-15 --app "Sample App" --type APP_ENHANCEMENTS \
      --publish-date 2027-01-15 --filed yes --filed-date 2027-01-01 --featured pending
  log-nomination.py --id sample-app-2027-01-15 --app "Sample App" --type APP_ENHANCEMENTS \
      --publish-date 2027-01-15 --filed yes --filed-date 2027-01-01 \
      --featured yes --featured-dates 2027-01-15 --impressions 0 --installs 0
  log-nomination.py --report    # featured / decided per app, plus reads that are due
  Add --dry-run to print the row without writing it.
  The log defaults to ./nominations.jsonl; set NOMINATION_LOG_PATH to choose another path.
"""
import argparse, json, datetime, pathlib, os

LOG = pathlib.Path(os.environ.get("NOMINATION_LOG_PATH", "nominations.jsonl"))
READ_AFTER_DAYS = 14  # no featured notice this long after the publish date counts as "no"

def latest():
    rows = {}
    if LOG.exists():
        for line in LOG.read_text().splitlines():
            if line.strip():
                r = json.loads(line)
                rows[r.get("id") or f'{r["app"]}-{r["date"]}'] = r
    return rows

def report():
    today = datetime.date.today()
    apps, due = {}, []
    for nid, r in latest().items():
        if r.get("filed") != "yes":
            continue
        a = apps.setdefault(r["app"], {"filed": 0, "yes": 0, "no": 0, "pending": 0, "imp": 0, "inst": 0})
        a["filed"] += 1
        state = r.get("featured") if r.get("featured") in ("yes", "no") else "pending"
        a[state] += 1
        a["imp"] += r.get("impressions") or 0
        a["inst"] += r.get("installs") or 0
        pub = r.get("publish_date")
        if state == "pending" and pub and today > datetime.date.fromisoformat(pub) + datetime.timedelta(days=READ_AFTER_DAYS):
            due.append(nid)
    if not apps:
        print("no filed nominations yet")
    for app, a in apps.items():
        print(f'{app}: {a["yes"]}/{a["filed"]} featured ({a["pending"]} pending, {a["no"]} not featured); '
              f'featured-window prod impressions {a["imp"]}, prod installs {a["inst"]}')
    for nid in due:
        print(f"READ DUE: {nid} (log --featured yes or no)")

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--report", action="store_true")
    p.add_argument("--dry-run", action="store_true")
    p.add_argument("--id", help="stable key, e.g. sample-app-2027-01-15")
    p.add_argument("--app"); p.add_argument("--type")
    p.add_argument("--publish-date", default="", help="YYYY-MM-DD")
    p.add_argument("--filed", choices=["yes", "no"], default="no")
    p.add_argument("--filed-date", default="", help="YYYY-MM-DD")
    p.add_argument("--featured", choices=["yes", "no", "pending", "na"], default="na")
    p.add_argument("--featured-dates", default="")
    p.add_argument("--impressions", type=int, help="prod only, featured window")
    p.add_argument("--installs", type=int, help="prod only, featured window")
    p.add_argument("--notes", default="")
    a = p.parse_args()
    if a.report:
        return report()
    if not (a.id and a.app and a.type):
        p.error("--id, --app and --type are required")
    for d in (a.publish_date, a.filed_date):
        if d:
            datetime.date.fromisoformat(d)
    row = {"id": a.id, "date": datetime.date.today().isoformat(), "app": a.app, "type": a.type,
           "publish_date": a.publish_date, "filed": a.filed, "filed_date": a.filed_date,
           "featured": a.featured, "featured_dates": a.featured_dates,
           "impressions": a.impressions, "installs": a.installs, "notes": a.notes}
    if a.dry_run:
        return print("dry run, not written:", json.dumps(row))
    with LOG.open("a") as f:
        f.write(json.dumps(row) + "\n")
    print("logged", a.id, a.filed, a.featured)

main()
