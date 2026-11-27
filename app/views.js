// HTML builders for PriceProof. All HTML the site shows lives here, so app.js
// only decides what to show. Every value from the data is escaped before it
// reaches the page, and every number is computed from data.js through
// discountPercent() and dealScore() — nothing is typed twice, so the badge,
// the score chip, the discount bar and the sort order can never disagree.

import { CATEGORIES, STORES, dealScore, discountPercent, newLows, relatedDeals } from './data.js';

export const VERDICT_CLASS = {
  'NEW LOW': 'v-new',
  STRONG: 'v-strong',
  ROUTINE: 'v-routine',
  INFLATED: 'v-inflated',
};

export const VERDICT_MARK = {
  'NEW LOW': '\u25B2 NEW LOW',
  STRONG: '\u25CF STRONG',
  ROUTINE: '\u25CB ROUTINE',
  INFLATED: '\u2715 INFLATED',
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function usd(amount) {
  return `$${Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function checkTime(iso) {
  const date = new Date(iso);
  return `${date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  })} UTC`;
}

function initials(title) {
  return title
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(' ')
    .filter((w) => w.length > 0)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function verdictLine(deal, big = false) {
  const cls = VERDICT_CLASS[deal.verdict] || 'v-routine';
  const score = big ? `Score ${dealScore(deal)} / 100` : `Score ${dealScore(deal)}`;
  return `<p class="verdict"><span class="badge ${cls}">${VERDICT_MARK[deal.verdict]}</span> <span class="score" title="Deal score out of 100">${score}</span></p>`;
}

function priceLine(deal, big = false) {
  const pct = discountPercent(deal);
  return `<p class="price${big ? ' big' : ''}"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="pct">&minus;${pct}%</span></p>`;
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const cls = VERDICT_CLASS[deal.verdict] || 'v-routine';
  return `<article class="card ${cls}" data-id="${escapeHtml(deal.id)}">
  <div class="thumb" aria-hidden="true">${escapeHtml(initials(deal.title))}</div>
  <div class="card-body">
    <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
    <p class="meta">${escapeHtml(deal.store)} &middot; ${escapeHtml(deal.category)}</p>
    ${priceLine(deal)}
    <p class="bar"><span style="width:${pct}%"></span></p>
    ${verdictLine(deal)}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <p class="checked">Checked ${checkTime(deal.checked)} &middot; ${escapeHtml(deal.source)}</p>
    <p class="cta"><a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} &rarr;</a></p>
  </div>
</article>`;
}

export function topStrip(allDeals) {
  const items = newLows(allDeals)
    .map(
      (d) =>
        `<li><a href="#/deal/${encodeURIComponent(d.id)}" title="${escapeHtml(d.title)}"><strong>${escapeHtml(d.title)}</strong> ${usd(d.price)} <s>${usd(d.was)}</s> <span class="pct">&minus;${discountPercent(d)}%</span> <span class="at">${escapeHtml(d.store)}</span></a></li>`,
    )
    .join('');
  return `<section class="topstrip" aria-label="Top new lows">
  <h2>Top 5 new lows today</h2>
  <ol>${items}</ol>
</section>`;
}

function selectField(name, label, current, choices) {
  const options = choices
    .map(([value, text]) => `<option value="${escapeHtml(value)}"${value === current ? ' selected' : ''}>${escapeHtml(text)}</option>`)
    .join('');
  return `<label>${escapeHtml(label)} <select name="${name}">${options}</select></label>`;
}

export function toolbar(state, shown, total, compared) {
  return `<form id="filters" class="toolbar" action="#/" onsubmit="return false">
  <label class="search">Search <input type="search" name="q" value="${escapeHtml(state.q)}" placeholder="AirPods, TV, laptop&hellip;" aria-label="Search deals"></label>
  ${selectField('cat', 'Category', state.cat, [['', 'All categories'], ...CATEGORIES.map((c) => [c, c])])}
  ${selectField('store', 'Store', state.store, [['', 'All stores'], ...STORES.map((s) => [s, s])])}
  ${selectField('disc', 'Discount', String(state.disc), [['0', 'Any discount'], ['25', '25% off or more'], ['40', '40% off or more'], ['50', '50% off or more']])}
  ${selectField('verdict', 'Verdict', state.verdict, [['', 'Any verdict'], ['NEW LOW', 'NEW LOW'], ['STRONG', 'STRONG'], ['ROUTINE', 'ROUTINE'], ['INFLATED', 'INFLATED']])}
  ${selectField('sort', 'Sort', state.sort, [['best', 'Best deal first'], ['pct', 'Biggest % off'], ['low', 'Price: low to high'], ['high', 'Price: high to low']])}
  <a class="clear" href="#/">Clear</a>
</form>
<p class="count" aria-live="polite">Showing <strong>${shown}</strong> of <strong>${total}</strong> deals &middot; checked 27 Nov 2026 &middot; ${compared} products compared across stores</p>`;
}

function compareTable(deal) {
  if (!deal.compare || deal.compare.length === 0) return '';
  const rows = [{ store: deal.store, price: deal.price }, ...deal.compare]
    .slice()
    .sort((a, b) => a.price - b.price);
  const best = rows[0];
  const worst = rows[rows.length - 1];
  const saving = Math.round((worst.price - best.price) * 100) / 100;
  const body = rows
    .map(
      (r, i) =>
        `<tr${i === 0 ? ' class="best"' : ''}><td>${escapeHtml(r.store)}${i === 0 ? ' <span class="best-tag">BEST</span>' : ''}</td><td class="num">${usd(r.price)}</td><td class="num">${i === 0 ? '&mdash;' : `+${usd(r.price - best.price)}`}</td></tr>`,
    )
    .join('');
  const note =
    saving > 0
      ? `<p class="compare-note">Buy at <strong>${escapeHtml(best.store)}</strong> and save <strong>${usd(saving)}</strong> vs ${escapeHtml(worst.store)}.</p>`
      : `<p class="compare-note">Same price at every store we checked.</p>`;
  return `<section class="compare">
  <h2>Same product, every store we checked</h2>
  <table>
    <thead><tr><th>Store</th><th class="num">Price</th><th class="num">vs best</th></tr></thead>
    <tbody>${body}</tbody>
  </table>
  ${note}
</section>`;
}

function relatedSection(deal, allDeals) {
  const others = relatedDeals(deal, allDeals, 3);
  if (others.length === 0) return '';
  const cards = others.map(dealCard).join('');
  return `<section class="related">
  <h2>More ${escapeHtml(deal.category)} deals</h2>
  <div class="grid">${cards}</div>
</section>`;
}

export function dealDetail(deal, allDeals) {
  const cls = VERDICT_CLASS[deal.verdict] || 'v-routine';
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail ${cls}">
  <div class="thumb big" aria-hidden="true">${escapeHtml(initials(deal.title))}</div>
  <div>
    <h1>${escapeHtml(deal.title)}</h1>
    <p class="meta">${escapeHtml(deal.store)} &middot; ${escapeHtml(deal.category)}</p>
    ${priceLine(deal, true)}
    <p class="bar"><span style="width:${discountPercent(deal)}%"></span></p>
    ${verdictLine(deal, true)}
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <dl class="facts">
      <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
      <dt>Checked</dt><dd>${checkTime(deal.checked)}</dd>
      <dt>Read in</dt><dd>${escapeHtml(deal.source)}</dd>
    </dl>
    <p class="cta"><a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">Buy it at ${escapeHtml(deal.store)} &rarr;</a></p>
  </div>
</article>
${compareTable(deal)}
${relatedSection(deal, allDeals)}`;
}

export function emptyBoard() {
  return `<p class="empty">No deal matches these filters. <a href="#/">Clear the filters</a>.</p>`;
}

export function notFound() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
