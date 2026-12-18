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

## What Claude can do in your name

Besides reading your CRM data, the connector's tools can make these changes
as you:

- **Create and change records:** companies, contacts, deals (including
  moving stage and closing as won or lost), activities, notes, quotes and
  quote lines, deal lines, projects and buildings, and, for administrators,
  shared quote templates.
- **Send email:** if you have connected your Gmail or Microsoft mailbox in
  Slay, Claude can send a new email, reply to a message, or forward a
  message from your mailbox. Claude first shows you a preview of the exact
  recipients and text. Only that previewed message can be sent, and only
  once.
- **Delete:** administrators can delete companies, contacts, deals and
  activities. Claude must confirm the exact record, and the record goes to
  the recycle bin, where it can be restored. Quote lines, deal lines and
  project memberships can also be removed.

The connector cannot make payments, publish anything, or change who has
access to your workspace or what their roles are. Marking a quote as sent
only records its status. It does not email the quote.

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
