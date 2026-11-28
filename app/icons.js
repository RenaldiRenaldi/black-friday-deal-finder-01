// Small original category drawings, rendered inline with no asset requests.
const drawings = {
  Audio: '<path fill="#ff5a36" stroke="none" d="M9 27v-6a15 15 0 0 1 30 0v6h-6v-7a9 9 0 0 0-18 0v7z"/><rect fill="#ff9b32" stroke="none" x="5" y="25" width="11" height="15" rx="3"/><rect fill="#ff9b32" stroke="none" x="32" y="25" width="11" height="15" rx="3"/><path fill="#191a18" stroke="none" d="M18 18h12v3H18z"/>',
  Computing: '<rect fill="#4e8cff" stroke="none" x="5" y="8" width="38" height="26" rx="3"/><path fill="#cce0ff" stroke="none" d="M9 12h30v18H9z"/><path fill="#ff9b32" stroke="none" d="M3 39h42v4H3z"/>',
  Home: '<path fill="#ff7a45" stroke="none" d="m4 23 20-17 20 17-4 1v19H8V24z"/><path fill="#ffd166" stroke="none" d="M20 43V28h8v15z"/>',
  Kitchen: '<path fill="#ff5a36" stroke="none" d="M11 11h26v31H11z"/><path fill="#ffd166" stroke="none" d="M16 7h16v5H16zM16 18h16v4H16zM16 26h16v4H16z"/><circle fill="#191a18" stroke="none" cx="24" cy="36" r="2"/>',
  Gaming: '<path fill="#8b6cff" stroke="none" d="M13 16h22c8 0 13 22 6 24-5 1-7-7-11-7H18c-4 0-6 8-11 7-7-2-2-24 6-24z"/><path fill="#ffd166" stroke="none" d="M15 22h4v12h-4zm-4 4h12v4H11z"/><circle fill="#ff5a36" stroke="none" cx="33" cy="25" r="2"/><circle fill="#ff5a36" stroke="none" cx="38" cy="30" r="2"/>',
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
