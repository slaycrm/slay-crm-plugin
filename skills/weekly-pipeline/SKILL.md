---
name: weekly-pipeline
description: Weekly pipeline and forecast review from live Slay CRM data. Covers pipeline by stage, weighted forecast, deals closing soon, overdue close dates and stalled deals with no next step, plus the week's activity. Use for "how's my pipeline", "weekly review", "forecast for this quarter", "which deals are stuck", "veckogenomgång", or before a sales meeting with a manager.
---

# Weekly pipeline review

A one-screen review that tells the seller, or their manager, where to spend
this week. This skill only reads. Offer to create tasks, but do not create
them unasked.

Follow the `slay-crm` skill's rules for owners, dates and paging.

## 1. Scope

- **Default:** the signed-in user's own deals. Get the id from
  `get_current_user`.
- **"The team", "everyone" or a named colleague:** resolve the people with
  `list_users` and pass their `ownerIds`.

## 2. Gather

1. `pipeline_summary` with `ownerIds`: open deal count and value per stage.
2. `forecast` with `ownerIds`: weighted forecast for the month, quarter and
   year, plus the open pipeline.
3. `list_deal_stages`: stage order, probabilities and which stages are
   closed.
4. `list_deals` with `ownerIds` and `statuses: ["open"]`, `limit: 100`. Page
   with `offset` until you have all of them, or stop at 300 deals and say so.
5. Next steps: `list_activities` with `ownerIds`, `allOwners: false` and
   `status: "open"`. Collect the `deal_id`s that have a planned activity.
6. Recent contact: `list_activities` with `ownerIds`, `allOwners: false`,
   `status: "completed"`, and `dateFrom` set 30 days back. Note each deal's
   latest completed activity.
7. The week: `week_summary` with this week's Monday as `localDate` (own user
   only). For the team, use `activity_report` for the same range.
8. Optional: `won_revenue` from the first day of the month to today.

## 3. Flag

Use today's date. Flag a deal when any of these hold:

- **Overdue:** `close_date` is before today and the deal is still open.
- **No next step:** no open activity is linked to the deal.
- **Stalled:** no completed activity in 30 days and no next step.
- **Closing soon:** `close_date` is within 14 days.
- **Missing data:** no `deal_value` or no `close_date`.

## 4. Write the review

```
## Pipeline · <owner or team> · week <ISO week>, <date>

**Open pipeline:** <N> deals · <value> · weighted <value>
**Forecast:** month <v> · quarter <v> · year <v>   (from Slay's forecast)
**This week so far:** <completed activities> activities, <booked meetings> meetings booked

| Stage | Deals | Value |
|---|---|---|

### Needs attention (max 10, biggest value first)
| Deal | Company | Value | Close date | Problem | Suggested action |

### Closing in the next 14 days
| Deal | Stage | Value | Close date | Next step |

### Won this month: <value> (if fetched)
```

## Rules

- Totals and forecast figures come from `pipeline_summary` and `forecast`.
  Do not recompute them yourself, and do not mix in your own probability
  maths.
- The flags are your analysis of CRM data. Label them that way and keep each
  "Problem" to a few words.
- If paging was cut short or a total exceeds what you fetched, say the flags
  cover only part of the pipeline.
- Close by offering concrete actions, for example "Create follow-up tasks for
  the 4 deals with no next step?" or "Move the close date on the 3 overdue
  deals?". On a yes, follow the `slay-crm` skill's write rules and propose
  each change before you save it.
