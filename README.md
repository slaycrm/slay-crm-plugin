# Slay CRM plugin

Official plugin for [Slay CRM](https://www.slaycrm.eu), the mobile-first CRM
for field sales teams, by KenDev AB. It connects Claude to your Slay
workspace so you can find and update companies, contacts, deals, activities,
notes, quotes and projects, get a customer brief before a meeting, record the
outcome and schedule a follow-up, and ask for pipeline, forecast and activity
reports.

## How it works

The plugin adds the hosted Slay CRM connector
(`https://www.slaycrm.eu/api/mcp`, Streamable HTTP with OAuth sign-in). It
is the same connector as the Slay CRM listing in the Claude directory, so you
see one set of tools even if you have both. Claude acts as you, with your
Slay permissions, and every change is recorded in the CRM's history. Nothing
runs on your computer.

You need a Slay CRM account in a workspace with AI assistants enabled. If
Claude reports `mcp_not_enabled`, ask your workspace administrator or
[contact us](https://www.slaycrm.eu/support).

## Install

**Claude (claude.ai, Desktop, Cowork):** add Slay CRM from the directory,
then connect it under Connectors on the plugin page.

**Claude Code:** if you added Slay CRM on claude.ai, it is already in Claude
Code with the same sign-in. Otherwise install it from this repository:

```
/plugin marketplace add slaycrm/slay-crm-plugin
/plugin install slay-crm@slaycrm
```

Then sign in as described for Claude Code at https://www.slaycrm.eu/en/mcp.

**ChatGPT and Codex:** use the official Slay CRM app in the ChatGPT and
Codex plugin directory.

## Privacy and support

- Privacy policy: https://www.slaycrm.eu/en/privacy
- Terms: https://www.slaycrm.eu/en/terms
- Support: https://www.slaycrm.eu/support
- Security reports: see [SECURITY.md](SECURITY.md)

## Licence

The plugin files are MIT licensed; see [LICENSE](LICENSE). "Slay" and
"Slay CRM" are trademarks of KenDev AB and are not covered by that licence.
