# Slay CRM plugin

Official plugin for [Slay CRM](https://www.slaycrm.eu), the mobile-first CRM
for field sales teams, by KenDev AB. It connects Claude to your Slay
workspace so you can find and update companies, contacts, deals, activities,
notes, quotes and projects, get a customer brief before a meeting, record the
outcome and schedule a follow-up, and ask for pipeline, forecast and activity
reports.

## How it works

The plugin adds the hosted Slay CRM connector
(`https://www.slaycrm.eu/api/mcp`, Streamable HTTP with OAuth sign-in). If
you also add Slay CRM as a connector on claude.ai, you see one set of tools.
Every change is recorded in the CRM's history. Nothing runs on your computer.

## What Claude can do in your name

Claude acts as you, within your Slay CRM permissions. Besides reading your
CRM data and, if you connected one, the messages in your own Gmail or
Microsoft 365 mailbox (without marking them as read), the connector's tools
can:

- **Create and update records:** companies, contacts, deals (including
  moving a stage and closing as won or lost), activities, notes, quotes and
  their line items, deal line items, projects and buildings. Administrators
  can also manage shared quote templates. Logging an email in the CRM history
  only records it and sends nothing.
- **Notify colleagues:** Claude can assign a record or activity to a
  colleague, or @mention a colleague in a note. Slay may then notify that
  colleague in the app and by email.
- **Send email:** with your mailbox connected in Slay, Claude can send new
  emails, replies and forwards from it when you explicitly ask. Claude first
  prepares the exact recipients and text (a forward includes the original
  message and its attachments), and only that prepared message can be sent,
  once.
- **Delete:** deleting a company, contact, deal or activity only works if
  you are a workspace administrator, and Claude must show you the record and
  get your confirmation first. The record goes to the recycle bin, where an
  administrator can restore it. Removing a deal or quote line item is
  permanent. Copying a quote's lines onto its deal replaces all of the deal's
  existing line items, and editing a draft quote can remove its text and
  priced rows. Removing a company or contact from a project only unlinks it.

The connector cannot make payments or publish anything. It cannot invite
users, assign seats, change anyone's role or access, or empty the recycle
bin. Marking a quote as sent records the status and expiry date, and can
move the deal to another stage. It does not email the quote to anyone.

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
