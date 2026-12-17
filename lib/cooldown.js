/**
 * Per-account "usable again" bookkeeping for upstream rate limits.
 *
 * The WorkBuddy upstream answers a spent free-model allowance with a
 * `soft_rate` refusal whose body carries the moment the allowance resets, e.g.
 *   usage exceeds frequency limit ... reset at 2026-12-18 00:26:23 UTC+8 ...
 *   "resetAt":1797524783
 * The shim sees that body first-hand and records the moment against the
 * account that was active for the request. A user can also paste the error (or
 * just the time) into the card; both paths land in the same store.
 *
 * This module is deliberately passive: a recorded time is shown next to the
 * account and is NEVER used to block requests. The upstream limit is per model
 * and per account, and other models may still answer.
 *
 * Records live in `<stateDir>/rate-limits.json` — NOT inside `accounts/`,
 * whose directory listing is the credential store's account index.
 *
 * @module dsh-workbuddy-connect/cooldown
 */
import { readJsonFile, writeJsonAtomic } from './auth.js'

/** On-disk document version this writer produces. */
const FORMAT_VERSION = 1

/** A timestamp before this is treated as a parser artifact, not a reset. */
const MIN_RESET_MS = Date.UTC(2020, 0, 1)

/** Accept a timestamp up to this far in the future (guards against seconds/ms confusion). */
const MAX_AHEAD_MS = 366 * 24 * 60 * 60 * 1000

/**
 * Parse a reset moment out of an upstream error body or a pasted message.
 *
 * Returns epoch milliseconds, or `undefined` when nothing usable is found.
 * Recognised, in order:
 *  - JSON `"resetAt": <epoch seconds or milliseconds>` (also `reset_at`), either
 *    at the top level or inside an `extra` object, or embedded in an escaped
 *    JSON string inside a larger error message;
 *  - `reset at 2026-12-18 00:26:23 UTC+8` (also "resets at", "reset time is"),
 *    with optional `UTC±H[:MM]` / `GMT±H` / `Z` suffix; a bare datetime is
 *    read in the local time zone;
 *  - ISO-8601 (`2026-12-18T00:26:23+08:00`, `...Z`).
 */
export function parseResetTime(text, nowMs = Date.now()) {
  if (typeof text !== 'string' || text.trim() === '') return undefined
  const maxMs = nowMs + MAX_AHEAD_MS
  const valid = ms => typeof ms === 'number' && Number.isFinite(ms) && ms >= MIN_RESET_MS && ms <= maxMs

  // 1. Epoch fields. The body may be JSON, or a message that embeds escaped JSON
  //    (the plugin's own 429 wrapper quotes the upstream body as a string).
  const epochPattern = /\\?"reset_?at\\?"\s*:\s*\\?"?(\d{10,13})\b/gi
  for (const match of text.matchAll(epochPattern)) {
    const raw = Number(match[1])
    const ms = raw > 1e12 ? raw : raw * 1000
    if (valid(ms)) return ms
  }

  // 2. Human datetime, optionally with a zone suffix.
  const dtPattern = /(\d{4})[-/](\d{1,2})[-/](\d{1,2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*(Z|[+-]\d{1,2}(?::?\d{2})?|UTC\s*[+-]\s*\d{1,2}(?::?\d{2})?|GMT\s*[+-]\s*\d{1,2}(?::?\d{2})?)?/i
  const match = dtPattern.exec(text)
  if (match !== null) {
    const [year, month, day, hour, minute] = match.slice(1, 6).map(Number)
    const second = Number(match[6] ?? '0')
    const zone = match[7]
    if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) return undefined
    let offsetMinutes = -new Date(year, month - 1, day, hour, minute, second).getTimezoneOffset()
    if (zone !== undefined) {
      if (/^Z$/i.test(zone)) offsetMinutes = 0
      else {
        const zoneMatch = /([+-])\s*(\d{1,2})(?::?(\d{2}))?/.exec(zone)
        if (zoneMatch === null) return undefined
        const sign = zoneMatch[1] === '-' ? -1 : 1
        const zh = Number(zoneMatch[2])
        const zm = Number(zoneMatch[3] ?? '0')
        if (zh > 14 || zm > 59) return undefined
        offsetMinutes = sign * (zh * 60 + zm)
      }
    }
    const ms = Date.UTC(year, month - 1, day, hour, minute, second) - offsetMinutes * 60_000
    // Reject calendar overflow such as 02-31.
    const check = new Date(ms + offsetMinutes * 60_000)
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return undefined
    return valid(ms) ? ms : undefined
  }

  // 3. ISO-8601 with an explicit zone (covered by dtPattern too; kept as a
  //    fallback for forms like `2026-12-18T00:26:23.123+0800`).
  const isoPattern = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})/i
  const iso = isoPattern.exec(text)
  if (iso !== null) {
    const ms = Date.parse(iso[0])
    if (valid(ms)) return ms
  }
  return undefined
}

/** Normalize a stored entry; undefined when unusable. */
function normalizeEntry(value) {
  if (typeof value !== 'object' || value === null) return undefined
  const resetAtMs = Number(value.resetAtMs)
  if (!Number.isFinite(resetAtMs) || resetAtMs < MIN_RESET_MS) return undefined
  return {
    resetAtMs,
    source: value.source === 'manual' ? 'manual' : 'auto',
    updatedAtMs: Number.isFinite(Number(value.updatedAtMs)) ? Number(value.updatedAtMs) : resetAtMs,
    ...typeof value.model === 'string' && value.model !== '' ? { model: value.model } : {},
  }
}

/**
 * Per-variant rate-limit store. Reads the file on every call (small JSON, one
 * writer) so an account switch in another part of the host is seen at once.
 */
export class WorkBuddyCooldownStore {
  constructor(path) {
    this.path = path
  }

  /** All records: `{ [provider]: { [accountHash]: entry } }`; empty when absent. */
  readAll() {
    const doc = readJsonFile(this.path)
    const out = {}
    if (typeof doc !== 'object' || doc === null || typeof doc.providers !== 'object' || doc.providers === null) return out
    for (const [provider, accounts] of Object.entries(doc.providers)) {
      if (typeof accounts !== 'object' || accounts === null) continue
      const clean = {}
      for (const [hash, entry] of Object.entries(accounts)) {
        const normalized = normalizeEntry(entry)
        if (normalized !== undefined) clean[hash] = normalized
      }
      out[provider] = clean
    }
    return out
  }

  /** One provider's records, or `{}`. */
  forProvider(provider) {
    return this.readAll()[provider] ?? {}
  }

  /** One account's record, or undefined. */
  get(provider, hash) {
    return this.forProvider(provider)[hash]
  }

  /** Write the whole document atomically. */
  writeAll(providers) {
    writeJsonAtomic(this.path, { version: FORMAT_VERSION, providers })
  }

  /** Set or replace one account's reset time. */
  set(provider, hash, entry) {
    if (typeof provider !== 'string' || provider === '' || typeof hash !== 'string' || hash === '') return undefined
    const normalized = normalizeEntry(entry)
    if (normalized === undefined) return undefined
    const all = this.readAll()
    all[provider] = { ...(all[provider] ?? {}), [hash]: normalized }
    this.writeAll(all)
    return normalized
  }

  /** Remove one account's record; a no-op when it has none. */
  clear(provider, hash) {
    const all = this.readAll()
    if (all[provider] === undefined || all[provider][hash] === undefined) return false
    delete all[provider][hash]
    if (Object.keys(all[provider]).length === 0) delete all[provider]
    this.writeAll(all)
    return true
  }
}

/**
 * Keep one variant's records consistent with its account list: drop records
 * for accounts that no longer exist, and forget expired records so a stale
 * time is never shown. Returns the remaining records.
 */
export function pruneCooldowns(store, provider, accountHashes, nowMs = Date.now()) {
  const current = store.forProvider(provider)
  const known = new Set(accountHashes)
  let changed = false
  for (const [hash, entry] of Object.entries(current)) {
    if (!known.has(hash) || entry.resetAtMs <= nowMs) {
      delete current[hash]
      changed = true
    }
  }
  if (changed) store.writeAll({ ...store.readAll(), [provider]: current })
  return current
}
