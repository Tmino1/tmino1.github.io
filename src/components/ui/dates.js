// "2026-12-18" → "Dec 18, 2026", read as a calendar day (no time zone shift)
export function formatDay(value) {
  const [year, month, day] = String(value).split('-').map(Number)
  if (!year || !month) return value
  const date = new Date(year, month - 1, day || 1)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: day ? 'numeric' : undefined,
    year: 'numeric',
  })
}
