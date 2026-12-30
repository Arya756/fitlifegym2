import { DAY_NAMES, hours, type OpenWindow } from "../data/gym";

/** "6", "6:45" */
function clock(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const h12 = ((h + 11) % 12) + 1;
  return m ? `${h12}:${String(m).padStart(2, "0")}` : `${h12}`;
}

const meridiem = (min: number) => (min < 720 ? "AM" : "PM");

/** "6 AM", "6:45 PM" */
export function fmtTime(min: number) {
  return `${clock(min)} ${meridiem(min)}`;
}

/** "6 – 7 AM", "11 AM – 1 PM" */
export function fmtRange(start: number, end: number) {
  const a = meridiem(start);
  const b = meridiem(end);
  return a === b ? `${clock(start)} – ${clock(end)} ${b}` : `${clock(start)} ${a} – ${clock(end)} ${b}`;
}

/* ── "Now" at the gym. Always India time, wherever the visitor is. ── */

export type IstNow = { day: number; minutes: number; year: number; month: number; date: number };

const istFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function istNow(d = new Date()): IstNow {
  const parts: Record<string, string> = {};
  for (const p of istFormat.formatToParts(d)) parts[p.type] = p.value;
  return {
    day: Math.max(0, WEEKDAYS.indexOf(parts.weekday)),
    minutes: (Number(parts.hour) % 24) * 60 + Number(parts.minute),
    year: Number(parts.year),
    month: Number(parts.month),
    date: Number(parts.day),
  };
}

export function openStatus(now: IstNow) {
  const today = hours[now.day];
  const current = today.find((w) => now.minutes >= w.start && now.minutes < w.end);
  if (current) return { open: true, text: "Open now", detail: `until ${fmtTime(current.end)}` };

  const later = today.find((w) => w.start > now.minutes);
  if (later) return { open: false, text: "Closed", detail: `opens ${fmtTime(later.start)}` };

  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (now.day + offset) % 7;
    const nextWindow = hours[nextDay][0];
    if (nextWindow) {
      const dayLabel = offset === 1 ? "tomorrow" : DAY_NAMES[nextDay];
      return { open: false, text: "Closed", detail: `opens ${fmtTime(nextWindow.start)} ${dayLabel}` };
    }
  }

  return { open: false, text: "Closed", detail: "check hours" };
}

/* ── Bookable / enquiry days ── */

export type DayOption = {
  key: string; // YYYY-MM-DD
  day: number; // 0 = Sunday
  dateNum: number;
  isToday: boolean;
  short: string; // "Sat, 14 Jun"
  long: string; // "Saturday, 14 June"
};

/** A visit enquiry can be made until 30 minutes before the doors close. */
const CUTOFF = 30;

export function windowsFor(option: DayOption, now: IstNow): OpenWindow[] {
  return hours[option.day].filter((w) => !(option.isToday && now.minutes >= w.end - CUTOFF));
}

export function upcomingDays(now: IstNow, count = 14): DayOption[] {
  const base = Date.UTC(now.year, now.month - 1, now.date);
  const result: DayOption[] = [];

  for (let i = 0; result.length < count && i < 30; i++) {
    const d = new Date(base + i * 86_400_000);
    const day = d.getUTCDay();
    const isToday = i === 0;
    const valid = hours[day].some((w) => !(isToday && now.minutes >= w.end - CUTOFF));
    if (!valid) continue;

    result.push({
      key: d.toISOString().slice(0, 10),
      day,
      dateNum: d.getUTCDate(),
      isToday,
      short: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }),
      long: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }),
    });
  }

  return result;
}
