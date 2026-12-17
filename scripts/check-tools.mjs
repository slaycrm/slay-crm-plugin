#!/usr/bin/env node
// Fails when a skill references a Slay CRM MCP tool that the hosted endpoint no
// longer advertises. Source of truth: the public tool list on
// https://www.slaycrm.eu/en/mcp.md ("What the assistant can use"), which needs
// no sign-in (tools/list itself requires OAuth).
//
// Usage: node scripts/check-tools.mjs [--source <url-or-file>]
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const DEFAULT_SOURCE = 'https://www.slaycrm.eu/en/mcp.md'
const args = process.argv.slice(2)
const flag = args.indexOf('--source')
const source = flag >= 0 && args[flag + 1] ? args[flag + 1] : DEFAULT_SOURCE

// Backticked identifiers with these prefixes are treated as tool references.
const TOOL_PREFIX =
  /^(get|list|search|create|update|delete|move|close|record|schedule|complete|reschedule|preview|pipeline|forecast|week|won|booked|activity_report|check|set|mark|apply)(_|$)/
// Field names that share a tool prefix.
const NOT_TOOLS = new Set(['close_date', 'closed_at'])

async function loadPage(src) {
  if (/^https?:\/\//.test(src)) {
    const res = await fetch(src, { headers: { 'user-agent': 'slaycrm-plugin-ci' } })
    if (!res.ok) throw new Error(`${src} -> HTTP ${res.status}`)
    return res.text()
  }
  return readFile(src, 'utf8')
}

function liveTools(markdown) {
  const start = markdown.indexOf('## What the assistant can use')
  if (start < 0) throw new Error('tool section not found on the MCP page; page layout changed')
  const end = markdown.indexOf('\n## ', start + 5)
  const section = markdown.slice(start, end < 0 ? undefined : end)
  const tools = new Set()
  for (const line of section.split('\n')) {
    if (!line.startsWith('- ')) continue
    for (const part of line.split(/(?:Read|Change):/).slice(1)) {
      const list = part.split('.')[0]
      for (const name of list.split(',')) {
        const t = name.trim()
        if (/^[a-z][a-z0-9_]+$/.test(t)) tools.add(t)
      }
    }
  }
  if (tools.size < 20) throw new Error(`only ${tools.size} tools parsed; page layout changed`)
  return tools
}

async function skillReferences() {
  const refs = new Map()
  const dir = 'skills'
  for (const skill of await readdir(dir)) {
    const file = join(dir, skill, 'SKILL.md')
    let text
    try { text = await readFile(file, 'utf8') } catch { continue }
    for (const [, token] of text.matchAll(/`([a-z][a-z0-9_]+)`/g)) {
      if (!TOOL_PREFIX.test(token) || NOT_TOOLS.has(token)) continue
      if (!refs.has(token)) refs.set(token, new Set())
      refs.get(token).add(file)
    }
  }
  return refs
}

const live = liveTools(await loadPage(source))
const refs = await skillReferences()
const missing = [...refs].filter(([tool]) => !live.has(tool))
console.log(`${live.size} live tools; skills reference ${refs.size}.`)
if (missing.length) {
  for (const [tool, files] of missing)
    console.error(`MISSING: ${tool} (used in ${[...files].join(', ')})`)
  process.exit(1)
}
console.log('All referenced tools exist.')
