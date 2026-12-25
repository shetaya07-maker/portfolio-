// Episodes 02-07: Toolbox, Journey, Projects, Numbers, Credentials, Tech Stack
import { I18N } from '../data/i18n.js';
import { SKILLS, JOURNEY, PROJECTS, KPIS, CREDENTIALS, TECH_ROW_A, TECH_ROW_B } from '../data/content.js';
import { assignStaggerIndices } from '../animations/scroll-effects.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pick = (o, lang) => (o && (o[lang] || o.en)) || '';
let credIdx = 0;
let countObserver = null;

function renderSkills(lang) {
  const host = document.getElementById('skills-host');
  if (!host) return;
  host.innerHTML = `<div class="skills-grid">${SKILLS.map(
    (s, i) => `
    <article class="skill-card" style="--i:${i}">
      <div class="skill-card-head">
        <span class="skill-icon code-icon">${esc(s.icon)}</span>
        <span class="skill-num">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <h3 class="skill-en">${esc(pick(s, lang))}</h3>
      <div class="sys-tech-row">${s.items.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </article>`
  ).join('')}</div>`;
}

function renderJourney(lang) {
  const host = document.getElementById('journey-host');
  if (!host) return;
  const d = I18N[lang].ep3;
  host.innerHTML = `<div class="journey-rail">${JOURNEY.map(
    (j, i) => `
    <div class="j-milestone ${i % 2 ? 'flip' : ''}" style="--i:${i}">
      <span class="j-marker">${i + 1}</span>
      <article class="j-card">
        <span class="j-dates">${esc(pick(j.dates, lang))}</span>
        <h3 class="j-pos">${esc(pick(j.pos, lang))}</h3>
        <p class="j-comp">${esc(pick(j.comp, lang))}</p>
        <div class="j-body">
          <div>
            <span class="j-label">${d.what}</span>
            <ul class="j-list">${(j.bullets[lang] || j.bullets.en).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          </div>
          <div>
            <span class="j-label">${d.highlight}</span>
            <p class="j-ach j-ach-box">${esc(pick(j.ach, lang))}</p>
          </div>
        </div>
      </article>
    </div>`
  ).join('')}</div>`;
}

function renderProjects(lang) {
  const host = document.getElementById('projects-host');
  if (!host) return;
  host.innerHTML = `<div class="sys-grid">${PROJECTS.map(
    (p, i) => `
    <article class="sys-project-card" style="--i:${i}">
      <div class="sys-mockup-frame">
        <img src="${p.img}" alt="${esc(pick(p.title, lang))}" loading="lazy">
        <span class="sys-code">${p.code}</span>
      </div>
      <div class="sys-card-body">
        <h3>${esc(pick(p.title, lang))}</h3>
        <strong class="proj-sub">${esc(pick(p.sub, lang))}</strong>
        <p>${esc(pick(p.desc, lang))}</p>
        <div class="sys-tech-row">${p.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        ${
          p.href
            ? `<a class="sys-open-btn" href="${p.href}" target="_blank" rel="noopener">${esc(pick(p.btn, lang))}</a>`
            : `<span class="sys-open-btn is-soon">${esc(pick(p.btn, lang))}</span>`
        }
      </div>
    </article>`
  ).join('')}</div>`;
}

function ring(pct) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return `<svg class="kpi-ring" viewBox="0 0 62 62" aria-hidden="true"><circle class="bg" cx="31" cy="31" r="${r}"/><circle class="fg" cx="31" cy="31" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-pct="${pct}" data-c="${c.toFixed(1)}"/></svg>`;
}

function renderKpis(lang) {
  const host = document.getElementById('kpi-host');
  if (!host) return;
  host.innerHTML = `<div class="kpi-grid">${KPIS.map(
    (k, i) => `
    <article class="kpi-card" style="--i:${i}">
      <div class="kpi-card-top"><h3>${esc(pick(k.label, lang))}</h3></div>
      <div class="kpi-val-row">
        <span class="kpi-value" data-count="${k.value}" data-suffix="${k.suffix}">0${k.suffix}</span>
        ${ring(k.pct)}
      </div>
      <div class="kpi-bars" aria-hidden="true">${[40, 65, 50, 80, 60, 95, 75].map((h) => `<span style="height:${h}%"></span>`).join('')}</div>
      <p>${esc(pick(k.desc, lang))}</p>
    </article>`
  ).join('')}</div>`;

  if (countObserver) countObserver.disconnect();
  const cards = [...host.querySelectorAll('.kpi-card')];
  const run = (card) => {
    const v = card.querySelector('.kpi-value');
    const fg = card.querySelector('.fg');
    const target = +v.dataset.count;
    const suf = v.dataset.suffix;
    const t0 = performance.now();
    const dur = 1300;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      v.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const c = +fg.dataset.c;
    fg.style.strokeDashoffset = (c * (1 - +fg.dataset.pct / 100)).toFixed(1);
  };
  if ('IntersectionObserver' in window) {
    countObserver = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            run(e.target);
            countObserver.unobserve(e.target);
          }
        }),
      { threshold: 0.35 }
    );
    cards.forEach((c) => countObserver.observe(c));
  } else cards.forEach(run);
}

function renderCredentials(lang) {
  const host = document.getElementById('cred-host');
  if (!host) return;
  const d = I18N[lang].systems;
  const c = CREDENTIALS[credIdx];
  host.innerHTML = `
    <div class="ai-playground">
      <div class="ai-workflow-bar">
        ${CREDENTIALS.map(
          (x, i) => `<button type="button" class="ai-step-btn ${i === credIdx ? 'active' : ''}" data-cred="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(pick(x.name, lang))}</button>`
        ).join('')}
      </div>
      <div class="ai-stage-panel">
        <div class="ai-stage-readout">
          <h4>${esc(pick(c.title, lang))}</h4>
          <p>${esc(pick(c.text, lang))}</p>
          <div class="cred-badge">${esc(d.code)} · 2026</div>
        </div>
        <div class="ai-prompt-box">
          <span class="ai-prompt-label">${esc(pick(c.title, lang))}</span>
          <code>${c.code.map((l) => `<span class="cred-line">✓ ${esc(l)}</span>`).join('')}</code>
        </div>
      </div>
    </div>`;
}

function renderStack(lang) {
  const host = document.getElementById('stack-host');
  if (!host) return;
  const d = I18N[lang].gallery;
  const row = (arr, dir) => {
    const dbl = [...arr, ...arr, ...arr, ...arr];
    return `<div class="brand-marquee-row dir-${dir}"><div class="brand-track">${dbl
      .map((t) => `<span class="brand-logo-card tech-card"><b>${esc(t)}</b></span>`)
      .join('')}</div></div>`;
  };
  host.innerHTML = `
    <div class="brands-worked-wrap">
      <div class="brands-worked-head">
        <span class="brands-counter-pill">${esc(d.pill)}</span>
      </div>
      <h3 class="brands-worked-title">${esc(d.railTitle)}</h3>
      <p class="brands-worked-desc">${esc(d.railDesc)}</p>
      <div class="brand-marquee-shell">${row(TECH_ROW_A, 'left')}${row(TECH_ROW_B, 'right')}</div>
    </div>
    <div class="code-window">
      <div class="code-bar"><i></i><i></i><i></i><span>${esc(d.codeTitle)}</span></div>
<pre><code><span class="k">const</span> <span class="v">ahmed</span> = {
  <span class="p">role</span>: <span class="s">'Full-Stack Developer'</span>,
  <span class="p">stack</span>: [<span class="s">'React.js'</span>, <span class="s">'Next.js'</span>, <span class="s">'TypeScript'</span>, <span class="s">'Node.js'</span>, <span class="s">'PostgreSQL'</span>],
  <span class="p">study</span>: <span class="s">'Computers &amp; AI, Damietta University'</span>,
  <span class="p">training</span>: <span class="s">'DEPI · 195 hours'</span>,
  <span class="p">location</span>: <span class="s">'Damietta, Egypt'</span>,
  <span class="p">openTo</span>: <span class="s">'Junior roles &amp; real projects'</span>,
};</code></pre>
    </div>`;
}

export function renderSections(lang) {
  renderSkills(lang);
  renderJourney(lang);
  renderProjects(lang);
  renderKpis(lang);
  renderCredentials(lang);
  renderStack(lang);
  assignStaggerIndices();
}

export function initSections(getLang) {
  renderSections(getLang());
  const host = document.getElementById('cred-host');
  if (host) {
    host.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-cred]');
      if (!b) return;
      credIdx = +b.getAttribute('data-cred');
      renderCredentials(getLang());
      window.__sfx && window.__sfx('click');
    });
  }
}
