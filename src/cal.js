// Calendar math without Date surprises: everything works on UTC dates and ISO strings.
export const iso = (d) => d.toISOString().slice(0, 10);
export const parse = (s) => new Date(s + 'T00:00:00Z');
export const addDays = (s, n) => { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
export const daysInMonth = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
export const weekday = (s) => parse(s).getUTCDay(); // 0 = Sunday

export function monthGrid(y, m, weekStart = 1) {
  const first = iso(new Date(Date.UTC(y, m, 1)));
  const offset = (weekday(first) - weekStart + 7) % 7, start = addDays(first, -offset);
  const rows = Math.ceil((offset + daysInMonth(y, m)) / 7);
  return Array.from({ length: rows }, (_, r) => Array.from({ length: 7 }, (_, c) => {
    const date = addDays(start, r * 7 + c), d = parse(date);
    return { date, day: d.getUTCDate(), inMonth: d.getUTCMonth() === m };
  }));
}
// ISO 8601 week number and week-year.
export function isoWeek(s) {
  const d = parse(s), day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const year = d.getUTCFullYear(), jan4 = new Date(Date.UTC(year, 0, 4));
  const week = 1 + Math.round(((d - jan4) / 86400000 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
  return { year, week };
}
export function easter(y) { // anonymous Gregorian algorithm
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(new Date(Date.UTC(y, month - 1, day)));
}
// nth weekday of a month (n = 1..5), or the last one with n = -1.
export function nthWeekday(y, m, wd, n) {
  if (n > 0) { const first = iso(new Date(Date.UTC(y, m, 1))); return addDays(first, (wd - weekday(first) + 7) % 7 + (n - 1) * 7); }
  const last = iso(new Date(Date.UTC(y, m, daysInMonth(y, m)))); return addDays(last, -((weekday(last) - wd + 7) % 7));
}
export function rangeDays(a, b) { if (a > b) [a, b] = [b, a]; return Math.round((parse(b) - parse(a)) / 86400000) + 1; }
export function businessDays(a, b) {
  if (a > b) [a, b] = [b, a];
  let n = 0; for (let d = a; d <= b; d = addDays(d, 1)) { const w = weekday(d); if (w !== 0 && w !== 6) n++; } return n;
}
