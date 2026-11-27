export const verdictRank = { 'NEW LOW': 0, STRONG: 1, ROUTINE: 2, INFLATED: 3 };

export const verdictGuide = {
  'NEW LOW': { className: 'low', label: 'NEW LOW', symbol: '↘', description: 'A source reports a season or all-time low. A tied low counts; evidence names the source.' },
  STRONG: { className: 'strong', label: 'STRONG', symbol: '✳', description: 'A worthwhile reference-price cut. This does not imply the lowest price in history.' },
  ROUTINE: { className: 'routine', label: 'ROUTINE', symbol: '↔', description: 'A repeat sale or return to an earlier price. Useful if needed; no reason to rush.' },
  INFLATED: { className: 'inflated', label: 'INFLATED', symbol: '!', description: 'The reference price has risen, making the percentage look better than the original-price comparison.' },
};

export function verdictClass(deal) {
  return verdictGuide[deal.verdict]?.className || 'routine';
}

export function comparisonOffers(deal) {
  return [{ store: deal.store, price: deal.price, was: deal.was, url: deal.url, source: deal.source, checked: deal.checked, condition: 'Offer on this board' }, ...(deal.comparison || [])]
    .sort((a, b) => a.price - b.price || a.store.localeCompare(b.store, 'en-US'));
}
