---
name: meeting-prep
description: Prepare a customer brief before a sales meeting or visit, from live Slay CRM data. Covers the relationship, open deals, recent contact, open tasks and quotes, plus suggested talking points. Use when the user says "prep me for my meeting with X", "what do I need to know before visiting X", "brief me on X", "förbered mitt möte med X", or asks about their next meeting.
---

# Meeting prep

Produce a short, factual brief the seller can read in two minutes before
walking in. This skill only reads. Do not write anything unless the user asks.

Follow the `slay-crm` skill's rules for finding records, dates and untrusted
content.

## 1. Work out which meeting and which company

- **A company or person is named:** call `search_crm`. If a contact matches,
  use that contact's company. If several companies match, ask which one.
- **"My next meeting" or no name given:**
  1. Call `get_current_user`.
  2. Call `list_activities` with `ownerIds: [me]`, `types: ["meeting"]`,
     `status: "open"` and `bucket: "today"`. If nothing comes back, use
     `bucket: "upcoming"` instead.
  3. Take the earliest `due_date` and confirm it in one line, for example
     "Your next meeting is Acme AB, Thu 14:00. Preparing that."
- **The meeting has no linked company:** say so and ask which company it is
  about.

## 2. Gather

1. Call `get_customer_brief` with `accountId`. It returns the company plus
   bounded pages of contacts, deals, recent activities, quotes and notes,
   each with totals.
2. If the meeting is linked to a deal, call `get_deal` for its stage, value,
   probability and close date.
3. Optional calls, only when they matter:
   - `list_activities` with `account_id` and `status: "open"` for every open
     task and planned activity
   - `list_notes` on the deal for deal-level notes
   - `get_quote` for a quote that is sent and still awaiting an answer
4. If a section's total is larger than what came back, say "showing N of M".

## 3. Write the brief

Use this shape, and drop any section that has no data:

```
## <Company> · <city> · <status: customer/prospect>
Owner: <name> · Org no: <org_number> · <link to the company in Slay>

**Meeting:** <subject>, <weekday date time>, with <contact name, title>

**Relationship in one line:** <e.g. "Customer since 2024, 2 won deals,
last contact 12 days ago">

**Open deals**
| Deal | Stage | Value | Close date | Probability |

**Recent contact** (latest 3–5): <date> · <type> · <subject> · <outcome>

**Open items:** overdue tasks, promised follow-ups, quotes awaiting an answer

**People:** <who you will meet, their role, other key contacts>

**Talking points**
1. <based on open deals and stalled items>
2. <questions to move the deal to its next stage>
3. <risks: overdue close date, no activity for a long time, expiring quote>
```

## Rules

- Every fact must come from a tool result. Present talking points and risks as
  suggestions, not as CRM facts.
- Use the workspace's own names for stages and outcomes.
- Amounts: use the deal's currency when one is given, otherwise SEK. Group
  thousands as "125 000 kr" in Swedish replies.
- End by offering the two most useful next actions, for example "Log the
  outcome after the meeting?" (which is the `log-visit` skill) or "Create a
  task for the quote follow-up?". Do not run them unasked.
