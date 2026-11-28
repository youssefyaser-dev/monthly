import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, isLeap, daysInMonth, weekday, monthGrid, isoWeek, easter, nthWeekday, rangeDays, businessDays } from '../src/cal.js';
import { holidays } from '../src/events.js';

test('leap years and month lengths', () => {
  assert.ok(isLeap(2000) && isLeap(2024) && !isLeap(1900) && !isLeap(2026));
  assert.equal(daysInMonth(2024, 1), 29); assert.equal(daysInMonth(2026, 1), 28); assert.equal(daysInMonth(2026, 10), 30);
});
test('addDays crosses month and year ends', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01'); assert.equal(addDays('2024-03-01', -1), '2024-02-29');
});
test('weekday', () => { assert.equal(weekday('2026-11-28'), 6); assert.equal(weekday('2000-01-01'), 6); });
test('monthGrid is Monday first and covers the month', () => {
  const g = monthGrid(2026, 10, 1);
  assert.equal(g[0][0].date, '2026-10-26'); assert.equal(g.length, 6);
  assert.equal(g.flat().filter(c => c.inMonth).length, 30);
  assert.ok(g.every(r => r.length === 7));
});
test('monthGrid with Sunday start and a six row month', () => {
  const g = monthGrid(2026, 7, 0);
  assert.equal(g[0][0].date, '2026-07-26'); assert.equal(g.length, 6);
});
test('isoWeek handles year boundaries', () => {
  assert.deepEqual(isoWeek('2026-01-01'), { year: 2026, week: 1 });
  assert.deepEqual(isoWeek('2027-01-01'), { year: 2026, week: 53 });
  assert.deepEqual(isoWeek('2024-12-30'), { year: 2025, week: 1 });
  assert.deepEqual(isoWeek('2026-11-28'), { year: 2026, week: 48 });
});
test('easter dates', () => {
  assert.equal(easter(2024), '2024-03-31'); assert.equal(easter(2025), '2025-04-20'); assert.equal(easter(2026), '2026-04-05'); assert.equal(easter(2038), '2038-04-25');
});
test('nthWeekday', () => {
  assert.equal(nthWeekday(2026, 10, 4, 4), '2026-11-26');
  assert.equal(nthWeekday(2026, 4, 1, -1), '2026-05-25');
  assert.equal(nthWeekday(2026, 1, 1, 3), '2026-02-16');
});
test('range and business days', () => {
  assert.equal(rangeDays('2026-11-23', '2026-11-29'), 7); assert.equal(rangeDays('2026-11-29', '2026-11-23'), 7);
  assert.equal(businessDays('2026-11-23', '2026-11-29'), 5);
});
test('holidays are sorted and unique', () => {
  const h = holidays(2026);
  assert.equal(h.length, 9);
  assert.deepEqual(h.map(x => x.date), [...h.map(x => x.date)].sort());
  assert.equal(new Set(h.map(x => x.date)).size, 9);
  assert.equal(h.find(x => x.name === 'Good Friday').date, '2026-04-03');
});
