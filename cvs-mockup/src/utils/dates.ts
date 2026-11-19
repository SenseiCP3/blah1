const HOUR_MS = 60 * 60 * 1000;

// "Nov 13" in the viewer's local timezone.
export function formatMonthDay(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// "Nov 27, 2026" in the viewer's local timezone.
export function formatMonthDayYear(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// "Nov 27, 2026, 2:30 PM" in the viewer's local timezone.
export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Parses a "YYYY-MM-DD" calendar date as local midnight, so it doesn't shift
// to the previous day in negative-offset timezones.
export function parseCalendarDate(ymd: string): Date {
  const [year, month, day] = ymd.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Within the last 24 hours: "20m ago" / "12h ago". Otherwise: "Nov 13".
export function formatLastUpdate(iso: string, now: Date = new Date()): string {
  const then = new Date(iso);
  const diffMs = now.getTime() - then.getTime();

  if (diffMs >= 0 && diffMs < 24 * HOUR_MS) {
    if (diffMs < HOUR_MS) {
      return `${Math.floor(diffMs / 60000)}m ago`;
    }
    return `${Math.floor(diffMs / HOUR_MS)}h ago`;
  }

  return formatMonthDayYear(then);
}
