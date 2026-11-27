// PriceProof board: hash routing, search, filters and sorting.
//
// Routes: #/ is the board, #/deal/<id> is one deal. Board filters travel in
// the hash query so a filtered board is a linkable view (and a screenshot can
// open it directly): #/?q=airpods&cat=Audio&store=Amazon&disc=25
// &verdict=NEW+LOW&sort=best. Filtering always runs over the same data.js
// list, so the counts on the page are the counts of the data, never typed
// by hand. All HTML comes from views.js; this file only decides what to
// show and keeps the hash in sync with the form.
//
// window.__shotReady is false while a render is in flight and true once the
// page is on screen, so a screenshot script knows when to capture.

import { COMPARED_IDS, deals, dealScore, discountPercent } from './data.js';
import { dealCard, dealDetail, emptyBoard, notFound, toolbar, topStrip } from './views.js';

const app = document.getElementById('app');

// One table drives both reading and writing the board state, so a filter
// can never be read one way and written another.
const PARAMS = [
  { key: 'q', read: (v) => v || '', write: (s) => s.q },
  { key: 'cat', read: (v) => v || '', write: (s) => s.cat },
  { key: 'store', read: (v) => v || '', write: (s) => s.store },
  { key: 'disc', read: (v) => Number(v || 0), write: (s) => (s.disc ? String(s.disc) : '') },
  { key: 'verdict', read: (v) => v || '', write: (s) => s.verdict },
  { key: 'sort', read: (v) => (SORTS[v] ? v : 'best'), write: (s) => (s.sort === 'best' ? '' : s.sort) },
];

const SORTS = {
  best: { fn: (a, b) => dealScore(b) - dealScore(a) || b.price - a.price },
  pct: { fn: (a, b) => discountPercent(b) - discountPercent(a) || dealScore(b) - dealScore(a) },
  low: { fn: (a, b) => a.price - b.price || dealScore(b) - dealScore(a) },
  high: { fn: (a, b) => b.price - a.price || dealScore(b) - dealScore(a) },
};

function readState() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = raw.split('?');
  const params = new URLSearchParams(query);
  const state = { path: path || '' };
  for (const p of PARAMS) state[p.key] = p.read(params.get(p.key));
  return state;
}

function writeState(state) {
  const params = new URLSearchParams();
  for (const p of PARAMS) {
    const value = p.write(state);
    if (value) params.set(p.key, value);
  }
  const query = params.toString();
  location.hash = '#/' + (query ? `?${query}` : '');
}

function applyFilters(list, state) {
  const q = state.q.trim().toLowerCase();
  const byText = (d) => !q || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q);
  const byCategory = (d) => !state.cat || d.category === state.cat;
  const byStore = (d) => !state.store || d.store === state.store;
  const byDiscount = (d) => !state.disc || discountPercent(d) >= state.disc;
  const byVerdict = (d) => !state.verdict || d.verdict === state.verdict;
  return list
    .filter(byText)
    .filter(byCategory)
    .filter(byStore)
    .filter(byDiscount)
    .filter(byVerdict)
    .sort(SORTS[state.sort].fn);
}

function board(state) {
  const shown = applyFilters(deals, state);
  const cards = shown.map(dealCard).join('');
  return `${topStrip(deals)}
${toolbar(state, shown.length, deals.length, COMPARED_IDS.length)}
<div class="grid">${cards || emptyBoard()}</div>`;
}

function render() {
  window.__shotReady = false;
  const state = readState();
  const match = state.path.match(/^deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Deal not found'} | PriceProof`;
    app.innerHTML = found ? dealDetail(found, deals) : notFound();
  } else {
    document.title = 'PriceProof — 54 Black Friday deals checked 27 Nov 2026';
    app.innerHTML = board(state);
    const form = document.getElementById('filters');
    form.addEventListener('input', () => {
      const data = new FormData(form);
      writeState({
        q: data.get('q') || '',
        cat: data.get('cat') || '',
        store: data.get('store') || '',
        disc: Number(data.get('disc') || 0),
        verdict: data.get('verdict') || '',
        sort: data.get('sort') || 'best',
      });
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
