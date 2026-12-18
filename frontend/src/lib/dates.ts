const TIMEZONE = 'Asia/Kuala_Lumpur'
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/

const dateTimeFormatter = new Intl.DateTimeFormat('en-MY', {
  timeZone: TIMEZONE,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

const dateFormatter = new Intl.DateTimeFormat('en-MY', {
  timeZone: TIMEZONE,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function parseDate(value?: string | null): Date | undefined {
  if (!value) return undefined
  const trimmed = value.trim()
  if (!trimmed) return undefined
  const candidate = DATE_ONLY_PATTERN.test(trimmed) ? `${trimmed}T12:00:00Z` : trimmed
  const parsed = new Date(candidate)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}

/** Formats an ISO-8601 timestamp in Asia/Kuala_Lumpur, returning '—' when absent or invalid. */
export function formatDateTime(iso?: string | null): string {
  const parsed = parseDate(iso)
  if (!parsed) return iso?.trim() ? iso : '—'
  return dateTimeFormatter.format(parsed)
}

/** Formats an ISO date or timestamp into a Malaysia calendar date, returning '—' when absent or invalid. */
export function formatDate(value?: string | null): string {
  const parsed = parseDate(value)
  if (!parsed) return value?.trim() ? value : '—'
  return dateFormatter.format(parsed)
}

/** Returns today's YYYY-MM string in Asia/Kuala_Lumpur for dynamic billing-month defaults. */
export function currentBillingMonth(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(now)
  const year = parts.find((part) => part.type === 'year')?.value ?? '2026'
  const month = parts.find((part) => part.type === 'month')?.value ?? '01'
  return `${year}-${month}`
}

/** Returns a YYYY-MM-DD due date offset from today in Asia/Kuala_Lumpur. */
export function defaultDueDate(daysAhead = 14, now = new Date()): string {
  const target = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000)
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(target)
}
