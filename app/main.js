import { deals } from './data.js';
import { defaultFilters, selectDeals, readFilters, filterHash } from './filters.js';
import { boardShell, dealCards, dealDetail, methodology, notFound } from './views.js';

const content = document.getElementById('content');
let state = readFilters(location.hash);
let lastBoardHash = filterHash(state);

function refreshResults() {
  const shown = selectDeals(deals, state);
  document.getElementById('deal-grid').innerHTML = dealCards(shown);
  document.getElementById('results-count').textContent = `${shown.length} ${shown.length === 1 ? 'deal' : 'deals'} worth a closer look`;
  const active = [state.category !== 'All' && state.category, state.store !== 'All' && state.store, Number(state.minimum) > 0 && `${state.minimum}%+ off`, state.verdict !== 'All' && state.verdict, state.query.trim() && `“${state.query.trim()}”`].filter(Boolean);
  document.getElementById('active-filters').textContent = active.length ? active.join(' / ') : 'All checked offers. The strongest evidence comes first.';
  lastBoardHash = filterHash(state);
  history.replaceState(null, '', lastBoardHash);
  document.querySelectorAll('[data-minimum]').forEach((button) => button.setAttribute('aria-pressed', Number(button.dataset.minimum) === Number(state.minimum)));
  document.querySelectorAll('[data-category]').forEach((button) => button.setAttribute('aria-pressed', button.dataset.category === state.category));
}

function renderRoute() {
  window.__shotReady = false;
  const route = location.hash.split('?')[0];
  if (route.startsWith('#/deal/')) {
    let id;
    try { id = decodeURIComponent(route.slice(7)); } catch { id = ''; }
    const deal = deals.find((entry) => entry.id === id);
    content.innerHTML = deal ? dealDetail(deal, lastBoardHash) : notFound();
    document.title = `${deal?.title || 'Not found'} — Cutline`;
  } else if (route === '#/method') {
    content.innerHTML = methodology();
    document.title = 'Our standard — Cutline';
  } else {
    state = readFilters(location.hash);
    content.innerHTML = boardShell(deals, state);
    document.title = 'Cutline — Black Friday, without the noise';
    refreshResults();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

content.addEventListener('input', (event) => {
  if (event.target.id !== 'search') return;
  state.query = event.target.value;
  refreshResults();
});

content.addEventListener('change', (event) => {
  if (!['category', 'store', 'sort', 'verdict'].includes(event.target.id)) return;
  state[event.target.id] = event.target.value;
  refreshResults();
});

content.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.action === 'reset') {
    state = { ...defaultFilters };
    history.replaceState(null, '', '#/');
    renderRoute();
  } else if (button.hasAttribute('data-minimum')) {
    state.minimum = Number(button.dataset.minimum);
    refreshResults();
  } else if (button.dataset.category) {
    state.category = button.dataset.category;
    document.getElementById('category').value = state.category;
    refreshResults();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    const search = document.getElementById('search');
    if (search) { event.preventDefault(); search.focus(); }
  }
});

window.addEventListener('hashchange', () => {
  renderRoute();
  content.focus({ preventScroll: true });
});
renderRoute();
