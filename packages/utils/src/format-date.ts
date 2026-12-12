/** Formats an ISO 8601 timestamp for display, e.g. "Jan 31, 2026". */
export function formatDate(iso: string, locale = "en-US", timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone }).format(new Date(iso));
}
