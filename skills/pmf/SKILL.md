---
name: pmf
description: Score product-market fit on a 0 to 100 scale from counted behavior and choose one small test for the weakest signal.
---

# Product-market fit score

Ads can bring first visits. This score asks whether people return, build a habit, arrive without paid traffic, commit, and say they would miss the product. Count from a database, store report, or analytics. Never estimate. Exclude team accounts, test devices, and bots. Below a signal's minimum sample, score it 0 and say `not enough users to know`.

## Five signals, 20 points each

| Signal | Count | Minimum | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|---|---|
| Come back | Of first-time users from 4 to 8 weeks ago, share active in week 4. For a slower cycle, share returning next cycle. | 30 new users | under 5% | 5 to 10% | 10 to 20% | 20 to 30% | 30% or more with a flat retention curve |
| Habit | Share of weekly active users who hit the product's defined north-star bar. | 20 weekly active users | under 10% | 10 to 25% | 25 to 40% | 40 to 60% | 60% or more |
| Pull | Unpaid new users per week over four weeks and the trend. | 4 full weeks | none or falling | some, flat | growing 5% per week | growing 10% per week | growing 15% per week, or 30% from shares or referrals |
| Pay | Of people who started at least 30 days ago, share now paying. For a free product, use a defined costly step such as account creation. | 30 starters | under 1% | 1 to 2% | 2 to 5% | 5 to 10% | 10% or more with continued use |
| Love | Share answering `very disappointed` to `How would you feel if you could no longer use this?` Ask after the third use, once per person. | 15 answers | under 10% | 10 to 20% | 20 to 30% | 30 to 40% | 40% or more |

If Come back scores under 10, cap the total at 39. Exclude paid traffic from Pull and report it beside the score.

| Total | Stage | Action |
|---|---|---|
| 0 to 19 | Searching | Find the few who returned and learn why. Hold ad increases. |
| 20 to 39 | Glimmer | Narrow to the group and job that work. |
| 40 to 59 | Early fit | Build for the group that returns. |
| 60 to 79 | Fit forming | Fix the weakest signal. |
| 80 to 100 | Fit | Test larger growth channels with a budget decision. |

## Run it weekly

1. Count using read-only access. Do not export personal user records.
2. Put the five inputs and score in a small project script. Add a fixed-sample test for the math.
3. Recount one signal by a second method. Resolve any difference before reporting.
4. Record a dated score and inputs in the project's roadmap or metrics log. If the method changes, restate the prior score with the new method.
5. Report product, score and stage, previous score, each signal with numerator and denominator, paid arrivals separately, weakest signal, one next test, and its read date.

## Search loop

Find the few who came back and what they share. Write one bet: `<person> will <return, pay, or share> if <one change>`. Ship the smallest test within days, with a read date within two weeks and a number that could prove it wrong. On that date mark it kept, changed, or killed. If three tests do not move the score, reconsider the target user or core job. Do not answer a flat score by adding ads or features without evidence.

Never tune counting to lift the score. Do not incentivize survey answers or count agent and API use as people. This skill does not approve spending. Under 40, the default ad advice is to hold or cut.
