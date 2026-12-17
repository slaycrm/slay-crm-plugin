---
name: log-visit
description: Record what happened at a customer meeting or visit in Slay CRM. Marks the meeting done with an outcome, saves a summary note, updates the deal and schedules the follow-up, all in one confirmed step. Use when the user says "log my meeting with X", "the visit went well, they want a quote by Friday", "update the CRM after my meeting", "logga besöket hos X", or dictates notes after a visit.
---

# Log a visit

Turn the seller's free-form debrief, often dictated in the car, into correct
CRM updates. Show one proposal, get one confirmation, then write.

Follow the `slay-crm` skill's rules for finding records, writing and dates.

## 1. Understand the debrief

From the user's words, pull out:

- which company or contact, and when the meeting was (default: today)
- how it went, which becomes the outcome
- a summary worth keeping as a note: decisions, needs, objections, names
- deal changes: new stage, value, close date or probability
- next steps: what, who and when

If the user gave almost nothing, ask one compact question that covers the
gaps. Do not interrogate field by field.

## 2. Find the records

1. Find the company with `search_crm`.
2. Find the meeting with `list_activities`, using `account_id`,
   `types: ["meeting"]` and `status: "open"`, with `dateFrom` and `dateTo`
   around the meeting date. If there is exactly one match, use it.
   - **No open meeting:** propose `create_activity` (type `meeting`, linked to
     the company, contact and deal, `due_date` = when it happened). You record
     the outcome on it afterwards.
   - **Several:** ask which one.
3. Find the deal: the meeting's `deal_id`, or `list_deals` with `account_id`
   and `statuses: ["open"]`. If the company has several open deals and the
   debrief does not say which, ask.
4. Read the catalogs you need:
   - `list_activity_outcomes`: map "went well / they want a quote / not
     interested" to an outcome key. If none fits clearly, offer the two
     closest.
   - `list_deal_stages`, only if the stage changes.

## 3. Propose: one message, then wait

```
I'll save this in Slay:

1. Meeting "<subject>" (<date>) → done, outcome: <outcome label>
2. Note on the meeting: "<2–6 line summary in the user's words>"
3. Deal "<name>": stage <old> → <new>; close date <old> → <new>
4. Follow-up: <type> "<subject>", <weekday date time> (owner: <name>)

OK to save? (yes / change something)
```

- For deal field changes other than stage, call `preview_proposed_changes`
  and show its before and after.
- Never write before the user confirms. If they adjust, show only the changed
  lines and confirm again.

## 4. Write, in this order

1. `record_meeting_outcome` with `id` and the `outcome` key. Use it only for
   meetings. For a call, use `complete_activity` with `done: true` and the
   `outcome`.
2. `create_note` with `entity_type: "activity"`, the meeting id and the
   summary as `content`. Put it on the deal (`entity_type: "deal"`) if the
   user asks for that.
3. `move_deal_stage` with `id` and `stageId` if the stage changed. Use
   `update_deal` with `id` and `patch` for value, close date or probability.
   If the deal was won or lost, use `close_deal` instead of a stage move.
4. `schedule_follow_up` with `activityId` (the meeting), `subject`,
   `activity_type` (`call`, `email`, `meeting` or `task`) and `due_date` as
   an ISO timestamp with a `+01:00` or `+02:00` offset. The follow-up
   inherits the meeting's company, contact, deal and owner.

## 5. Report

List what was saved, with links to the company and deal. If a step failed,
say which step and why, and say that the earlier steps were saved. Do not
retry a create blindly. Check with `get_activity` or `list_activities`
whether it landed.

## Rules

- "Next week" or "in two weeks" without a time: propose 09:00 local time and
  show it in the proposal.
- A follow-up date the user never mentioned is a guess. Ask for it or mark it
  in the proposal.
- No invitations or calendar events are sent. Say so if the user expects
  their customer to get one.
