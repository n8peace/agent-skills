# Queue statuses and ledger fields

First matching queue rule wins: `parked`, `no_route`, `nothing_to_send`, `banned`, `costs_money`, `human_only`, `needs_owner_account`, `needs_account`, `unverified`, `ai_rule`, `after_date`, `ready`, `done`.

A pair is `ready` only when the place's own terms were read, the route is free, no new account is needed, agent submission is allowed, no exclusivity is required, and the product is not parked.

Each ledger line has `date`, `place`, `product`, `sent`, `link`, and `status`. Status is exactly `submitted`, `live`, `rejected`, or `pulled`. `sent` records what was sent and who sent it. If an agent did not see the form, say so. Refuse a duplicate pair unless its prior line is `pulled`.

Your terms file here: keep links and short summaries of each directory's own submission and account rules. Recheck before sending.
