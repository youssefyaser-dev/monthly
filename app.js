import { monthGrid, isoWeek, rangeDays, businessDays, iso } from './src/cal.js';
import { holidays, sample } from './src/events.js';

const $ = (id) => document.getElementById(id), root = document.documentElement;
const NOW = '2026-11-28', MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
let y = 2026, m = 10, ws = 1, pick = [];
const DOW = (w) => ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((_, i) => ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][(i + w) % 7]);

function render() {
  $('title').textContent = `${MONTHS[m]} ${y}`;
  const hol = new Map(holidays(y).concat(m === 0 ? holidays(y - 1).filter(h => h.date.startsWith(y)) : [], m === 11 ? holidays(y + 1).filter(h => h.date.startsWith(y)) : []).map(h => [h.date, h]));
  const ev = sample(y).filter(e => e.date.slice(5, 7) === '11');
  const evBy = new Map(ev.map(e => [e.date, e]));
  const [a, b] = pick.length === 2 ? [...pick].sort() : [pick[0], pick[0]];
  let h = '<div></div>' + DOW(ws).map(d => `<div class="dow">${d}</div>`).join('');
  for (const row of monthGrid(y, m, ws)) {
    h += `<div class="wk">${isoWeek(row[3].date).week}</div>`;
    for (const c of row) {
      const cls = ['day', c.inMonth ? '' : 'out', c.date === NOW ? 'today' : '', a && c.date >= a && c.date <= b ? 'in' : '', c.date === a || c.date === b ? 'edge' : ''].join(' ');
      const hh = hol.get(c.date), e = m === 10 && y === 2026 ? evBy.get(c.date) : null;
      h += `<button class="${cls}" data-d="${c.date}"><b>${c.day}</b>${hh ? `<span class="tag hol">${hh.name}</span>` : ''}${e ? `<span class="tag ${e.tag}">${e.title}</span>` : ''}</button>`;
    }
  }
  $('grid').innerHTML = h;
  $('hy').textContent = y;
  $('hl').innerHTML = holidays(y).map(x => `<li><time>${new Date(x.date + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })}</time><i style="background:var(--hol)"></i>${x.name}</li>`).join('');
  $('ev').innerHTML = (m === 10 && y === 2026 ? ev : []).map(x => `<li><time>${x.date.slice(8)} Nov</time><i style="background:${x.tag === 'work' ? 'var(--a)' : '#22c58b'}"></i>${x.title}</li>`).join('') || '<li class="muted">Nothing planned.</li>';
  const r = $('range');
  r.innerHTML = pick.length === 2 ? `<h3>Range</h3><div class="big">${rangeDays(a, b)} <small>days</small></div><p>${businessDays(a, b)} business days, ${a} to ${b}</p>` : '<h3>Range</h3><p class="muted">Pick two days to count them.</p>';
}
$('grid').onclick = (e) => { const d = e.target.closest('.day')?.dataset.d; if (!d) return; pick = pick.length === 1 ? [pick[0], d] : [d]; render(); };
const go = (n) => { m += n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } render(); };
$('prev').onclick = () => go(-1); $('next').onclick = () => go(1); $('today').onclick = () => { y = 2026; m = 10; render(); };
document.querySelectorAll('#ws button').forEach(b => b.onclick = () => { ws = +b.dataset.w; document.querySelectorAll('#ws button').forEach(x => x.classList.toggle('on', x === b)); render(); });
$('theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; };
window.__pick = (a, b) => { pick = [a, b]; render(); };
render(); window.__ready = true;
