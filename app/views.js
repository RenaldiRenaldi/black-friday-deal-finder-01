import { sources } from './data.js';
import { boardStats } from './filters.js';
import { verdictGuide, verdictClass, comparisonOffers } from './verdicts.js';
import { categoryIcon } from './icons.js';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
export const money = (value) => '$' + value.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 });
const discount = (deal) => deal.discount.toFixed(1).replace(/\.0$/, '') + '%';
const dateLabel = (value) => new Date(value).toISOString().slice(0, 10) + ' · ' + new Date(value).toISOString().slice(11, 16) + ' UTC';
const sourceShort = (deal) => deal.source.split(' · ')[0];

function badge(deal) {
  const verdict = verdictGuide[deal.verdict];
  return `<span class="verdict ${verdict.className}"><span aria-hidden="true">${verdict.symbol}</span> ${verdict.label}</span>`;
}

function storeLink(offer, className = '') {
  return `<a class="${className}" href="${escapeHtml(offer.url)}" target="_blank" rel="noopener noreferrer">Shop ${escapeHtml(offer.store)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens store in a new tab)</span></a>`;
}

function optionList(values, selected, allLabel) {
  return `<option value="All">${allLabel}</option>` + values.map((value) => `<option value="${escapeHtml(value)}" ${value === selected ? 'selected' : ''}>${escapeHtml(value)}</option>`).join('');
}

export function boardShell(deals, state) {
  const stats = boardStats(deals);
  const categories = [...new Set(deals.map((deal) => deal.category))];
  const stores = [...new Set(deals.map((deal) => deal.store))].sort();
  return `<section class="hero" aria-labelledby="board-heading">
    <div class="hero-copy"><p class="eyebrow"><span class="status-dot"></span> EVERY PRICE CHECKED IN-SESSION <span class="edition-divider">/</span> NOV 27, 2026</p>
      <h1 id="board-heading">Good deals.<br> <em>Better evidence.</em></h1>
      <p class="hero-description">The price is only half the story. We check the cut, name the source,<br class="desktop-break"> and tell you when a “deal” is just the usual sale.</p>
    </div>
    <div class="hero-right"><p class="sale-window">BLACK FRIDAY → CYBER MONDAY<span>NOV 27 — 30, 2026</span></p>
      <div class="board-stats"><div><strong>${stats.count}</strong><span>checked deals</span></div><div><strong>${stats.lows}<sup>↘</sup></strong><span>reported lows</span></div><div><strong>${stats.average}<small>%</small></strong><span>avg. reference cut</span></div></div>
      <p class="snapshot-note">A hand-checked snapshot, not a live price feed.</p>
    </div>
  </section>
  <section class="browse" aria-label="Find deals">
    <aside class="filter-panel"><div class="filter-title">MAKE IT YOURS <button type="button" class="text-button" data-action="reset">Reset</button></div>
      <label class="field-label" for="category">Category</label><select id="category" name="category">${optionList(categories, state.category, 'All categories')}</select>
      <label class="field-label" for="store">Store <span>${stats.stores} checked</span></label><select id="store" name="store">${optionList(stores, state.store, 'All stores')}</select>
      <fieldset class="discount-options"><legend>Minimum discount</legend><div class="discount-buttons">${[0, 20, 40, 50].map((amount) => `<button type="button" data-minimum="${amount}" aria-pressed="${Number(state.minimum) === amount}">${amount ? amount + '%+' : 'Any'}</button>`).join('')}</div></fieldset>
      <label class="field-label" for="verdict">Price verdict</label><select id="verdict" name="verdict">${optionList(Object.keys(verdictGuide), state.verdict, 'All verdicts')}</select>
      <div class="trust-note"><span class="tiny-label">THE CUTLINE STANDARD</span><h2>Honesty over hype.</h2><p>${stats.cautions} offers carry a caution.<br>We keep the ordinary sales in view, too.</p><div class="mini-legend"><span class="legend-dot low"></span> Reported low<span class="legend-dot strong"></span> Strong cut<span class="legend-dot routine"></span> Repeat price<span class="legend-dot inflated"></span> Raised reference</div><a href="#/method">How we check <span aria-hidden="true">↗</span></a></div>
    </aside>
    <div class="board-main"><div class="search-row"><label class="search-box"><span class="search-symbol" aria-hidden="true">⌕</span><span class="sr-only">Search product, store or category</span><input id="search" type="search" autocomplete="off" placeholder="Find a product, store, or category…" value="${escapeHtml(state.query)}"><kbd>/</kbd></label><span class="offline-label"><span class="status-dot"></span> Works offline</span></div>
      <nav class="category-tabs" aria-label="Quick categories">${['All', 'Audio', 'Computing', 'Home', 'Kitchen', 'Gaming'].map((category) => `<button type="button" data-category="${category}" aria-pressed="${state.category === category}">${category === 'All' ? 'All deals' : category}${category === 'All' ? `<span>${stats.count}</span>` : ''}</button>`).join('')}</nav>
      <div class="results-toolbar"><div><h2 id="results-count" aria-live="polite"></h2><p id="active-filters"></p></div><label class="sort-label" for="sort">Sort by<select id="sort" name="sort">${[['best', 'Best deal first'], ['discount', 'Biggest discount'], ['price', 'Lowest price'], ['saving', 'Highest $ saving']].map(([value, label]) => `<option value="${value}" ${state.sort === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label></div>
      <div class="deal-grid" id="deal-grid"></div>
      <p class="board-disclaimer">Every price read in-session on Nov 27, 2026 (UTC). Reference prices are quoted regular / comparable values; they are not proof of what people usually paid. Check stock, shipping and final price at the store.</p>
    </div>
  </section>`;
}

export function dealCards(deals) {
  if (!deals.length) return `<section class="empty-state"><span aria-hidden="true">⌕</span><h3>No deals in this cut.</h3><p>Try a broader search or remove a filter.</p><button type="button" data-action="reset" class="primary-button">Show all deals</button></section>`;
  return deals.map((deal) => `<article class="deal-card ${verdictClass(deal)}">
    <div class="card-top">${badge(deal)}<span class="category-name">${escapeHtml(deal.category)}</span></div>
    <div class="product-line"><div class="product-icon">${categoryIcon(deal.category)}</div><div><span class="store-name">${escapeHtml(deal.store)}</span><h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3><p class="product-subtitle">${escapeHtml(deal.subtitle)}</p></div></div>
    <div class="price-line"><strong>${money(deal.price)}</strong><span class="reference-price"><span>${escapeHtml(deal.referenceLabel || 'Was')}</span> <s>${money(deal.was)}</s></span><span class="discount-pill">−${discount(deal)}</span></div>
    <div class="saving-line">Save ${money(deal.saved)}${deal.comparison ? `<a href="#/deal/${deal.id}">Compare ${deal.comparison.length + 1} stores ↗</a>` : '<span>USD · before tax</span>'}</div>
    <p class="evidence-line">${escapeHtml(deal.evidence)}</p>
    <div class="card-bottom"><div class="check-details"><time datetime="${deal.checked}" title="${dateLabel(deal.checked)}">✓ Nov 27 · ${deal.checked.slice(11, 16)} UTC</time><span>Read: ${escapeHtml(sourceShort(deal))}</span></div>${storeLink(deal, 'shop-link')}</div>
  </article>`).join('');
}

export function dealDetail(deal, backHash) {
  const offers = comparisonOffers(deal);
  const lowest = offers[0].price;
  const difference = offers.at(-1).price - lowest;
  return `<div class="detail-page"><a class="back-link" href="${escapeHtml(backHash)}">← Back to the board</a><div class="detail-heading"><span class="eyebrow">THE PRICE RECEIPT / ${escapeHtml(deal.category.toUpperCase())}</span>${badge(deal)}</div>
    <div class="detail-layout"><section class="detail-visual"><div class="detail-art">${categoryIcon(deal.category)}<span class="art-caption">${escapeHtml(deal.category.toUpperCase())} / ${deal.id.toUpperCase()}</span></div><div class="receipt-price"><span>CHECKED CASH PRICE</span><strong>${money(deal.price)}</strong><div><s>${money(deal.was)}</s><span>−${discount(deal)} · Save ${money(deal.saved)}</span></div></div>${storeLink(deal, 'primary-button')}<p>Opens the store. Stock and final price can change.</p></section>
      <section class="detail-information"><h1>${escapeHtml(deal.title)}</h1><p class="detail-subtitle">${escapeHtml(deal.subtitle)}</p><div class="verdict-explanation"><span class="tiny-label">IS IT REALLY A DEAL?</span><h2>${escapeHtml(deal.evidence)}</h2><p>${escapeHtml(deal.note)}</p></div>
      ${offers.length > 1 ? `<section class="comparison-section"><div class="section-title"><h2>Same model. Different receipts.</h2><span>${difference ? 'Up to ' + money(difference) + ' apart' : 'A price tie'}</span></div><div class="comparison-table" role="table" aria-label="Store price comparison"><div class="comparison-row table-head" role="row"><span role="columnheader">Store / condition</span><span role="columnheader">Price</span><span role="columnheader">Difference</span></div>${offers.map((offer) => `<div class="comparison-row ${offer.price === lowest ? 'cheapest' : ''}" role="row"><div role="cell"><strong>${escapeHtml(offer.store)} ${offer.price === lowest ? '<small>BEST PRICE</small>' : ''}</strong><p>${escapeHtml(offer.condition)}</p></div><div role="cell">${money(offer.price)}</div><div role="cell">${offer.price === lowest ? '—' : '+' + money(offer.price - lowest)}</div></div>`).join('')}</div><p class="comparison-note">Prices before tax / shipping. Color differences are noted; reference-price percentages are not directly comparable.</p><div class="comparison-links">${offers.map((offer) => storeLink(offer, 'text-store-link')).join('')}</div></section>` : ''}
      <section class="source-receipt"><div class="section-title"><h2>Where the numbers came from</h2><span class="verified-label">✓ CHECKED IN-SESSION</span></div><dl><div><dt>Price read</dt><dd>${dateLabel(deal.checked)}</dd></div><div><dt>Source</dt><dd>${escapeHtml(deal.source)}</dd></div><div><dt>Reference</dt><dd>${money(deal.was)} · ${escapeHtml(deal.referenceLabel || 'quoted usual / regular price')}</dd></div></dl><p class="source-url">${escapeHtml(deal.sourceUrl)}</p>${deal.comparison ? deal.comparison.map((offer) => `<p class="secondary-source">${escapeHtml(offer.store)} comparison: ${escapeHtml(sources[offer.sourceKey].name)} · ${dateLabel(sources[offer.sourceKey].checked)}<br><span class="source-url">${escapeHtml(offer.url)}</span></p>`).join('') : ''}${deal.history ? `<p class="secondary-source">Historical context only (not today’s price check):<br><span class="source-url">${escapeHtml(deal.history)}</span></p>` : ''}</section>
    </section></div></div>`;
}

export function methodology() {
  return `<article class="method-page"><a href="#/" class="back-link">← Back to the board</a><p class="eyebrow">THE CUTLINE STANDARD</p><h1>A discount needs<br><em>a little context.</em></h1><p class="method-intro">Every price on this board was read during this build on November 27, 2026. This is a dated, static US shopping snapshot. It never quietly pretends to refresh.</p><div class="method-grid">${Object.entries(verdictGuide).map(([verdict, guide]) => `<section><span class="verdict ${guide.className}">${guide.symbol} ${verdict}</span><p>${guide.description}</p></section>`).join('')}</div><h2>Read the receipt</h2><p>Each detail page names the source, its exact address and the UTC check time. Some prices were read directly from stores; others came from Tom’s Guide’s November 27 board naming the store. A reported low is attributed, not independently reconstructed from a complete price history.</p><h2>Reference prices are not transaction histories</h2><p>“Was” means the reference quoted by that store or source. Costco references are calculated as price plus its advertised dollar saving. Best Buy’s “comparable value” is labeled explicitly. Discounts use 100 × (reference − price) ÷ reference; we display one decimal place. Dollar savings are rounded to cents.</p><h2>The cash price comes first</h2><p>All prices are USD, before tax and shipping. Costco membership is required for its offers; warehouse and online prices may differ. Rewards, vouchers and future-use gift cards are not deducted. Store links have no affiliate tracking added by Cutline. Availability can change after the check.</p><h2>What was left off</h2><p>The sold-out Amazon AirPods Pro 3 offer, an unconfirmed LEGO Cantina price, a slow cooker without an unambiguous current price, and a MacBook Neo listing with conflicting prices were excluded. A smaller checked board is more useful than a longer uncertain one.</p></article>`;
}

export function notFound() {
  return `<section class="empty-state"><h1>This receipt isn’t on the board.</h1><p>The deal address may be incomplete.</p><a href="#/" class="primary-button">See all deals</a></section>`;
}
