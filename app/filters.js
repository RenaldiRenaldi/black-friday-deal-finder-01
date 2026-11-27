import { verdictRank } from './verdicts.js';

export const defaultFilters = { query: '', category: 'All', store: 'All', minimum: 0, sort: 'best', verdict: 'All' };

function searchable(text) {
  return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLocaleLowerCase('en-US');
}

export function selectDeals(deals, state) {
  const words = searchable(state.query.trim()).split(/\s+/).filter(Boolean);
  const selected = deals.filter((deal) => {
    const haystack = searchable(`${deal.title} ${deal.subtitle} ${deal.store} ${deal.category}`);
    return words.every((word) => haystack.includes(word))
      && (state.category === 'All' || deal.category === state.category)
      && (state.store === 'All' || deal.store === state.store)
      && deal.discount >= Number(state.minimum)
      && (state.verdict === 'All' || deal.verdict === state.verdict);
  });
  return selected.sort((a, b) => {
    const tiebreak = a.title.localeCompare(b.title, 'en-US');
    if (state.sort === 'discount') return b.discount - a.discount || tiebreak;
    if (state.sort === 'price') return a.price - b.price || tiebreak;
    if (state.sort === 'saving') return b.saved - a.saved || tiebreak;
    return verdictRank[a.verdict] - verdictRank[b.verdict] || b.discount - a.discount || tiebreak;
  });
}

export function readFilters(hash) {
  const params = new URLSearchParams(hash.split('?')[1] || '');
  const state = { ...defaultFilters };
  for (const key of Object.keys(state)) {
    if (params.has(key)) state[key] = params.get(key);
  }
  if (!['best', 'discount', 'price', 'saving'].includes(state.sort)) state.sort = 'best';
  if (![0, 20, 40, 50].includes(Number(state.minimum))) state.minimum = 0;
  if (!['All', 'NEW LOW', 'STRONG', 'ROUTINE', 'INFLATED'].includes(state.verdict)) state.verdict = 'All';
  return state;
}

export function filterHash(state) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) {
    if (String(value) !== String(defaultFilters[key])) params.set(key, value);
  }
  return '#/' + (params.size ? '?' + params.toString() : '');
}

export function boardStats(deals) {
  return {
    count: deals.length,
    lows: deals.filter((deal) => deal.verdict === 'NEW LOW').length,
    average: deals.length ? Math.round(deals.reduce((sum, deal) => sum + deal.discount, 0) / deals.length) : 0,
    stores: new Set(deals.map((deal) => deal.store)).size,
    cautions: deals.filter((deal) => ['ROUTINE', 'INFLATED'].includes(deal.verdict)).length,
  };
}
