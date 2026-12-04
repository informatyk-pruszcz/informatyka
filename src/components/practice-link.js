import {esc} from '../../core.js';

export function notePracticeLink(item) {
  const card = item.practiceCard;
  if (!card || typeof card.href!=='string') return '';
  // Accept portal-relative links only; edited records must not inject script URLs.
  if (!/^\.\/[a-z0-9/_-]+\.html(?:#[a-z0-9_-]+)?$/i.test(card.href)) return '';
  return `<p><a class="btn primary" href="${esc(card.href)}">${esc(card.label)} →</a></p>`;
}
