import { easter, nthWeekday, addDays } from './cal.js';
// Public holidays of an imaginary country, computed per year.
export function holidays(y) {
  const e = easter(y);
  return [
    { date: `${y}-01-01`, name: 'New Year', kind: 'fixed' },
    { date: nthWeekday(y, 1, 1, 3), name: 'Founders Day', kind: 'rule' },
    { date: addDays(e, -2), name: 'Good Friday', kind: 'easter' },
    { date: e, name: 'Easter', kind: 'easter' },
    { date: addDays(e, 1), name: 'Easter Monday', kind: 'easter' },
    { date: `${y}-05-01`, name: 'Labour Day', kind: 'fixed' },
    { date: nthWeekday(y, 4, 1, -1), name: 'Spring Holiday', kind: 'rule' },
    { date: nthWeekday(y, 10, 4, 4), name: 'Harvest Thursday', kind: 'rule' },
    { date: `${y}-12-25`, name: 'Winter Holiday', kind: 'fixed' },
  ].sort((a, b) => (a.date < b.date ? -1 : 1));
}
export const sample = (y) => [
  { date: `${y}-11-03`, title: 'Design review', tag: 'work' }, { date: `${y}-11-07`, title: 'Dentist', tag: 'life' },
  { date: `${y}-11-12`, title: 'Release freeze', tag: 'work' }, { date: `${y}-11-19`, title: 'Quarterly planning', tag: 'work' },
  { date: `${y}-11-21`, title: 'Anna birthday', tag: 'life' }, { date: `${y}-11-28`, title: 'Dinner at Noor', tag: 'life' },
];
