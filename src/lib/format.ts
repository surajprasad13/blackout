const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Formats a whole-dollar price with thousands separators, identically on server and client. */
export function formatPrice(value: number): string {
  const rounded = Math.round(value);
  return `$${String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

/** Parses YYYY-MM-DD as a local calendar date so it never shifts across time zones. */
function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatEventDate(isoDate: string) {
  const date = parseLocalDate(isoDate);
  return {
    weekday: WEEKDAYS[date.getDay()],
    weekdayShort: WEEKDAYS[date.getDay()].slice(0, 3),
    day: String(date.getDate()).padStart(2, "0"),
    month: MONTHS[date.getMonth()],
    full: `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`,
  };
}

/** "22:00" -> "10 PM", "21:30" -> "9:30 PM" */
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Formats a Date as YYYY-MM-DD using local calendar fields. */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const EVENT_TYPE_LABEL = {
  dj_night: "DJ Night",
  theme_party: "Theme Party",
  live: "Live Performance",
} as const;
