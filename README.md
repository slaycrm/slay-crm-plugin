# Slay CRM plugin

Official plugin for [Slay CRM](https://www.slaycrm.eu), the mobile-first CRM
for field sales teams, by KenDev AB. It connects your AI assistant to your
Slay workspace and adds three sales workflows on top of it.

| Skill | What it does |
|---|---|
| `meeting-prep` | A two-minute customer brief before a meeting. It covers the relationship, open deals, recent contact, open tasks and quotes, and suggested talking points. |
| `log-visit` | Turns your debrief after a visit into CRM updates: meeting outcome, summary note, deal stage or close date, and the follow-up. You confirm once, then it saves. |
| `weekly-pipeline` | Pipeline by stage, Slay's weighted forecast, deals closing soon, and deals that are overdue or have no next step. |
| `slay-crm` | Ground rules for everything else: finding records, safe writes and Swedish time zones. |

Try asking:

- "Prep me for my next customer meeting."
- "Give me a customer brief for Nordvik Logistik AB."
- "Log my visit at Acme. They want a quote by Friday, call them Monday."
- "How's my pipeline this week? Which deals are stuck?"

## How it works

The plugin bundles the hosted Slay CRM MCP server
(`https://www.slaycrm.eu/api/mcp`, Streamable HTTP with OAuth sign-in). The
assistant acts as you, with your Slay permissions. It proposes every change
and asks before saving, and the CRM records every change in its history.
Nothing runs on your computer.

You need a Slay CRM account in a workspace with assistant access turned on.
If the assistant reports `mcp_not_enabled`, ask your workspace administrator
or [contact us](https://www.slaycrm.eu/support).

## Install

**Claude (claude.ai, Desktop, Cowork):** add Slay CRM from the plugin
directory, then connect it under Connectors on the plugin page.

**Claude Code:** if you added Slay CRM on claude.ai, it is already in Claude
Code with the same sign-in. Without a claude.ai account, install it from
this repository:

```
/plugin marketplace add slaycrm/slay-crm-plugin
/plugin install slay-crm@slaycrm
```

Then sign in as described for Claude Code at https://www.slaycrm.eu/en/mcp.

**ChatGPT and Codex:** use the official Slay CRM app in the ChatGPT and
Codex plugin directory.

Full setup for every assistant: https://www.slaycrm.eu/en/mcp

## Privacy and support

- Privacy policy: https://www.slaycrm.eu/en/privacy
- Terms: https://www.slaycrm.eu/en/terms
- Support: https://www.slaycrm.eu/support
- Security reports: see [SECURITY.md](SECURITY.md)

## Licence

The plugin files are MIT licensed; see [LICENSE](LICENSE). "Slay" and
"Slay CRM" are trademarks of KenDev AB and are not covered by that licence.
