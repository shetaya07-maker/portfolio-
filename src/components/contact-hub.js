// Episode 08: portrait banner + contact cards
import { PERSONAL_INFO } from '../data/config.js';
import { CONTACTS } from '../data/content.js';
import { assignStaggerIndices } from '../animations/scroll-effects.js';

export function renderContactHub(lang) {
  const host = document.getElementById('contact-hub');
  if (!host) return;

  let portraitEl = document.getElementById('contact-portrait-banner');
  if (!portraitEl) {
    portraitEl = document.createElement('div');
    portraitEl.id = 'contact-portrait-banner';
    portraitEl.className = 'contact-portrait-banner';
    host.parentNode?.insertBefore(portraitEl, host);
  }
  portraitEl.innerHTML = `
    <div class="contact-portrait-id">
      <strong>${PERSONAL_INFO.fullName}</strong>
      <span>${PERSONAL_INFO.jobTitle[lang] || PERSONAL_INFO.jobTitle.en}</span>
    </div>`;

  host.innerHTML = CONTACTS.map((item, idx) => {
    const ext = item.href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
    const dl = item.download ? ' download' : '';
    return `
      <article class="contact-card" style="--i:${idx}">
        <h3>${item.label[lang] || item.label.en}</h3>
        <p class="contact-val ltr-inline">${(lang === 'ar' && item.valueAr) || item.value}</p>
        <a class="contact-btn" href="${item.href}"${ext}${dl}>${item.action[lang] || item.action.en}</a>
      </article>`;
  }).join('');
  assignStaggerIndices();
}

export function initContactHub(getLang) {
  renderContactHub(getLang());
}
