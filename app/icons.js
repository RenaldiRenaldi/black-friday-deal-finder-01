// Small original category drawings, rendered inline with no asset requests.
const drawings = {
  Audio: '<path d="M10 27v-5a14 14 0 0 1 28 0v5M10 25H7v13h8V25zm28 0h3v13h-8V25z"/>',
  Computing: '<rect x="6" y="9" width="36" height="25" rx="2"/><path d="M3 40h42M20 34v6m8-6v6m-13-24h15m-15 6h8"/>',
  Home: '<path d="m6 23 18-15 18 15M11 20v21h26V20M20 41V28h8v13"/>',
  Kitchen: '<path d="M12 12h24v27H12zM17 7h14M15 18h18M20 23h8m-8 5h8"/><circle cx="24" cy="34" r="1"/>',
  Gaming: '<path d="M14 16h20c8 0 12 22 6 23-4 1-7-6-10-6H18c-3 0-6 7-10 6-6-1-2-23 6-23zM16 22v10m-5-5h10"/><circle cx="32" cy="24" r="1"/><circle cx="37" cy="29" r="1"/>',
  'TV & video': '<rect x="5" y="10" width="38" height="27" rx="2"/><path d="m18 43 6-6 6 6M10 15h28"/>',
  'Smart home': '<rect x="16" y="5" width="16" height="38" rx="7"/><circle cx="24" cy="16" r="4"/><circle cx="24" cy="32" r="3"/><path d="M8 15c-3 5-3 13 0 18m32-18c3 5 3 13 0 18"/>',
  Style: '<path d="M15 6h18l3 35H25l-1-20-1 20H12zm0 7h18M24 6v7"/>',
  Cameras: '<rect x="5" y="13" width="38" height="27" rx="4"/><circle cx="24" cy="26" r="8"/><path d="m14 13 3-6h14l3 6M36 19h2"/>',
  Tools: '<path d="M29 8a10 10 0 0 0-12 13L5 34l9 9 13-13A10 10 0 0 0 40 18l-8 8-9-9z"/>',
  Toys: '<path d="m24 5 18 10v22L24 46 6 37V15zm0 20v21M6 15l18 10 18-10M15 10l18 10"/>',
};

export function categoryIcon(category) {
  return `<svg viewBox="0 0 48 50" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${drawings[category] || drawings.Home}</svg>`;
}
