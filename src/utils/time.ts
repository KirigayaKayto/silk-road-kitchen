// Dates are "YYYY-MM-DD" strings and times are "HH:MM" strings
// (see specs/tech-stack.md: no date library).

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "19:30" -> 1170 (minutes after midnight)
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

// 1170 -> "19:30"
export function fromMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// A Date (local time) -> "2026-12-25"
export function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// "2026-12-25" -> a Date at midnight, local time
export function parseDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Today and the next days: ["2026-12-20", "2026-12-21", ...]
export function nextDays(count: number): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    days.push(toDateString(day));
  }
  return days;
}

// "2026-12-25" -> "Fri 25 Dec"
export function formatDate(date: string): string {
  const d = parseDate(date);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

// "Today", "Tomorrow" or "Fri 25 Dec"
export function dayLabel(date: string): string {
  const [today, tomorrow] = nextDays(2);
  if (date === today) return 'Today';
  if (date === tomorrow) return 'Tomorrow';
  return formatDate(date);
}

// 0 = Sunday ... 5 = Friday, 6 = Saturday
export function weekday(date: string): number {
  return parseDate(date).getDay();
}

// Minutes from now until this date and time (negative if it is in the past).
export function minutesUntil(date: string, time: string): number {
  const start = parseDate(date);
  start.setMinutes(toMinutes(time));
  return Math.round((start.getTime() - Date.now()) / 60000);
}

export const FIRST_BOOKING_TIME = '12:00';
export const LAST_BOOKING_TIME = '21:00';

// Times a guest can book on this date: every 30 minutes from 12:00 to 21:00;
// today only times at least 1 hour from now.
export function bookingTimes(date: string): string[] {
  const times: string[] = [];
  for (let m = toMinutes(FIRST_BOOKING_TIME); m <= toMinutes(LAST_BOOKING_TIME); m += 30) {
    const time = fromMinutes(m);
    if (minutesUntil(date, time) >= 60) {
      times.push(time);
    }
  }
  return times;
}
