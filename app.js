/**
 * UIA-CCI • University of Internal Affairs — Police School
 * Cyber Crime Investigation Digital NFC Credential & Mini CTF
 * Dynamic cohort progression: currentYear (1..4) -> 319 -> 329 -> 339 -> 349
 */

const STORAGE_KEY = 'uia_cci_ctf_solved_v1';

const ICONS = {
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><line x1="12" y1="12" x2="18.36" y2="5.64"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m3 14 3-7 3 7a3 3 0 0 1-6 0z"/><path d="m15 14 3-7 3 7a3 3 0 0 1-6 0z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  copy: '<svg class="icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
};

const state = {
  data: null,
  cohortCode: '319',
  cohortLabel: '319-р дамжаа',
  yearNumber: 1,
  cadet: null,
  solved: loadSolved()
};

function computeCohort(info) {
  const yr = String(info.currentYear ?? 1);
  const code = String(info.cohortByYear?.[yr] ?? '319');
  state.yearNumber = Number(yr) || 1;
  state.cohortCode = code;
  state.cohortLabel = `${code}-р дамжаа`;
}

function getCadetCode(cadet) {
  return cadet.code || `${state.cohortCode}-${cadet.id}`;
}

function loadSolved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveSolved() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.solved]));
  } catch {
    // Ignore storage errors in private browsing
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCadetIdFromUrl() {
  const params = new URLSearchParams(location.search);
  const q = params.get('id');
  if (q) return q.trim().padStart(2, '0');
  const hash = location.hash.replace('#', '').trim();
  if (/^\d{1,2}$/.test(hash)) return hash.padStart(2, '0');
  return null;
}

/* ==========================================================================
   SHA-256 Helper (Web Crypto API)
   ========================================================================== */
async function sha256Hex(text) {
  if (crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  throw new Error('Web Crypto unavailable');
}

/* ==========================================================================
   Dialog Fallbacks (Modern Web Guidance: closedby + command/commandfor)
   ========================================================================== */
function setupDialogs() {
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (event) => {
      const btn = event.target.closest('button[command][commandfor]');
      if (!btn) return;
      const cmd = btn.getAttribute('command');
      if (cmd.startsWith('--copy')) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (!(target instanceof HTMLDialogElement)) return;
      if (cmd === 'show-modal' && !target.open) target.showModal();
      if (cmd === 'close' && target.open) target.close();
    });
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    }
  }

  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  }
}

/* ==========================================================================
   Copy Button (Modern Web Guidance: command="--copy" + live region + fallback)
   ========================================================================== */
const copyTimers = new WeakMap();
let lastCopyMessage = '';

function legacyCopy(text) {
  const prev = document.activeElement;
  const ta = Object.assign(document.createElement('textarea'), { value: text });
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(ta);
  ta.select();
  try {
    return document.execCommand('copy');
  } finally {
    ta.remove();
    prev?.focus?.({ preventScroll: true });
  }
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  if (!tip) return;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  let message = ok ? 'Хууллаа' : 'Хуулж чадсангүй';
  if (message === lastCopyMessage) message += '\u00A0';
  lastCopyMessage = message;
  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => (tip.textContent = message));
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000)
  );
}

async function copyTarget(button, target) {
  const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, legacyCopy(text));
  }
}

function setupCopyButtons() {
  if ('CommandEvent' in window) {
    document.addEventListener(
      'command',
      (event) => {
        if (event.command === '--copy') copyTarget(event.source, event.target);
      },
      true
    );
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const btn = event.target.closest('button[command="--copy"]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (target) copyTarget(btn, target);
    });
  }
}

/* ==========================================================================
   Tabs (Accessible with focusgroup + keyboard fallback + hidden="until-found")
   ========================================================================== */
function getTabs() {
  return [...document.querySelectorAll('.tablist [role="tab"]')];
}

function getPanels() {
  return [...document.querySelectorAll('.panels-stack > [role="tabpanel"]')];
}

function selectTab(selectedTab, shouldFocus = false) {
  const tabs = getTabs();
  const panels = getPanels();
  for (const tab of tabs) {
    const active = tab === selectedTab;
    tab.setAttribute('aria-selected', String(active));
    tab.toggleAttribute('focusgroupstart', active);
    tab.tabIndex = active ? 0 : -1;
  }
  for (const panel of panels) {
    const isTarget = panel.getAttribute('aria-labelledby') === selectedTab.id;
    if (isTarget) {
      panel.removeAttribute('hidden');
      panel.tabIndex = 0;
    } else {
      panel.setAttribute('hidden', 'until-found');
      panel.removeAttribute('tabindex');
    }
  }
  selectedTab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  if (shouldFocus) selectedTab.focus();
}

function setupTabs() {
  const tabs = getTabs();
  const tablist = document.querySelector('.tablist');
  if (!tablist || !tabs.length) return;

  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(tab);
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        selectTab(next, true);
      }
    });
  }

  for (const panel of getPanels()) {
    panel.addEventListener('beforematch', () => {
      const tab = document.getElementById(panel.getAttribute('aria-labelledby'));
      if (tab) selectTab(tab);
    });
  }

  document.getElementById('jump-ctf-btn')?.addEventListener('click', () => {
    const ctfTab = document.getElementById('tab-ctf');
    if (ctfTab) {
      selectTab(ctfTab);
      ctfTab.closest('.tabs-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

/* ==========================================================================
   Rendering
   ========================================================================== */
function renderBadges(cadet) {
  const list = document.getElementById('card-badges');
  if (!list) return;
  const total = state.data.classInfo.ctf.length;
  const items = [...cadet.badges];
  if (state.solved.size >= total && !items.includes('Кибер Мөрдөгч')) {
    items.push('Кибер Мөрдөгч');
  }
  list.innerHTML = items
    .map((b) => {
      const unlocked = b === 'Кибер Мөрдөгч';
      return `<li class="badge-item${unlocked ? ' badge-item--unlocked' : ''}">${ICONS.star}<span>${escapeHtml(b)}</span></li>`;
    })
    .join('');
}

function renderCadet(cadet) {
  state.cadet = cadet;
  const info = state.data.classInfo;
  const code = getCadetCode(cadet);
  const nfcUrl = `${info.baseUrl.replace(/\/$/, '')}/${cadet.id}`;

  document.title = `${code} — ${cadet.name} | ${info.program}`;
  document.getElementById('card-university').textContent = info.university;
  document.getElementById('card-school').textContent = `${info.school} • ${info.program}`;
  document.getElementById('card-code').textContent = code;
  document.getElementById('card-name').textContent = cadet.name;
  document.getElementById('card-role').textContent = cadet.role;
  document.getElementById('card-cohort').textContent = state.cohortCode;
  document.getElementById('card-track-short').textContent = cadet.track.split(' ')[0];
  document.getElementById('card-status').textContent = cadet.status;
  document.getElementById('card-motto').textContent = cadet.motto;

  document.getElementById('detail-program').textContent = info.program;
  document.getElementById('detail-year').textContent = `${state.cohortLabel} • ${state.yearNumber}-р курс`;
  document.getElementById('detail-track').textContent = cadet.track;
  document.getElementById('detail-nfc-url').textContent = nfcUrl;
  document.getElementById('quick-heading').textContent = `${state.cohortLabel} — шуурхай холбоос`;

  // Quick call & Lost & Found dialog
  const dutyTel = info.dutyOfficer.phoneTel;
  const advTel = info.advisor.phoneTel;
  document.getElementById('call-duty-quick').href = `tel:${dutyTel}`;
  document.getElementById('lost-code-val').textContent = code;
  document.getElementById('lost-duty-title').textContent = info.dutyOfficer.title;
  document.getElementById('lost-duty-phone').textContent = info.dutyOfficer.phoneDisplay;
  document.getElementById('lost-duty-call').href = `tel:${dutyTel}`;
  document.getElementById('lost-adv-title').textContent = info.advisor.title;
  document.getElementById('lost-adv-phone').textContent = info.advisor.phoneDisplay;
  document.getElementById('lost-adv-call').href = `tel:${advTel}`;

  const smsBody = encodeURIComponent(
    `Сайн байна уу. ${state.cohortLabel}-ын ${code} дугаартай албаны үнэмлэх олдлоо. Холбоо барих байршил: `
  );
  document.getElementById('lost-sms-btn').href = `sms:${dutyTel}?&body=${smsBody}`;

  // Advisor card inside hub
  document.getElementById('advisor-title').textContent = info.advisor.title;
  document.getElementById('advisor-name').textContent = info.advisor.name;
  document.getElementById('advisor-office').textContent = info.advisor.office;
  document.getElementById('advisor-call-link').href = `tel:${advTel}`;
  document.getElementById('advisor-mail-link').href = `mailto:${info.advisor.email}?subject=${encodeURIComponent(`${code} — ${state.cohortLabel}`)}`;

  renderBadges(cadet);

  // Social links (accepts @username, username, or safe https:// URL)
  const socialSection = document.getElementById('social-section');
  const socialWrap = document.getElementById('card-socials');
  const normalizeSocial = (platform, raw) => {
    const val = String(raw || '').trim();
    if (!val) return null;
    if (platform === 'email') {
      return { name: 'Имэйл', handle: val, url: `mailto:${val}`, icon: ICONS.mail, ext: false };
    }
    const isUrl = /^https?:\/\//i.test(val);
    if (platform === 'instagram') {
      if (isUrl) {
        try {
          const u = new URL(val);
          const slug = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
          return { name: 'Instagram', handle: slug ? `@${slug}` : u.hostname, url: u.href, icon: ICONS.instagram, ext: true };
        } catch { return null; }
      }
      const handle = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9._]/g, '');
      if (!handle) return null;
      return { name: 'Instagram', handle: `@${handle}`, url: `https://instagram.com/${encodeURIComponent(handle)}`, icon: ICONS.instagram, ext: true };
    }
    if (platform === 'telegram') {
      if (isUrl) {
        try {
          const u = new URL(val);
          const slug = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
          return { name: 'Telegram', handle: slug ? `@${slug}` : u.hostname, url: u.href, icon: ICONS.telegram, ext: true };
        } catch { return null; }
      }
      const handle = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9_]/g, '');
      if (!handle) return null;
      return { name: 'Telegram', handle: `@${handle}`, url: `https://t.me/${encodeURIComponent(handle)}`, icon: ICONS.telegram, ext: true };
    }
    if (platform === 'github') {
      if (isUrl) {
        try {
          const u = new URL(val);
          const slug = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
          return { name: 'GitHub', handle: slug || u.hostname, url: u.href, icon: ICONS.github, ext: true };
        } catch { return null; }
      }
      const handle = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9-]/g, '');
      if (!handle) return null;
      return { name: 'GitHub', handle, url: `https://github.com/${encodeURIComponent(handle)}`, icon: ICONS.github, ext: true };
    }
    if (platform === 'tryhackme') {
      if (isUrl) {
        try {
          const u = new URL(val);
          const slug = u.pathname.replace(/^\/+|\/+$/g, '').split('/').pop();
          return { name: 'TryHackMe', handle: slug || u.hostname, url: u.href, icon: ICONS.shield, ext: true };
        } catch { return null; }
      }
      const handle = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9._-]/g, '');
      if (!handle) return null;
      return { name: 'TryHackMe', handle, url: `https://tryhackme.com/p/${encodeURIComponent(handle)}`, icon: ICONS.shield, ext: true };
    }
    return null;
  };

  const links = [
    normalizeSocial('instagram', cadet.links?.instagram),
    normalizeSocial('telegram', cadet.links?.telegram),
    normalizeSocial('github', cadet.links?.github),
    normalizeSocial('tryhackme', cadet.links?.tryhackme),
    normalizeSocial('email', cadet.links?.email)
  ].filter(Boolean);

  if (links.length) {
    socialWrap.innerHTML = links
      .map((l) => {
        const attrs = l.ext ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a class="social-link" href="${escapeHtml(l.url)}"${attrs}>
          ${l.icon}
          <span class="social-meta">
            <span class="social-name">${escapeHtml(l.name)}</span>
            <span class="social-handle">${escapeHtml(l.handle)}</span>
          </span>
        </a>`;
      })
      .join('');
    socialSection.classList.remove('hidden');
  } else {
    socialSection.classList.add('hidden');
  }

  document.getElementById('cadet-view').classList.remove('hidden');
  document.getElementById('directory-view').classList.add('hidden');
}

function renderQuickLinks() {
  const list = document.getElementById('quick-links-list');
  if (!list) return;
  const links = state.data.classInfo.quickLinks || [];
  list.innerHTML = links
    .map((item) => {
      const external = item.url.startsWith('http');
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `
        <li>
          <a class="quick-card" href="${escapeHtml(item.url)}"${attrs}>
            <span class="quick-icon">${ICONS[item.icon] || ICONS.shield}</span>
            <span class="quick-body">
              <span class="quick-title">${escapeHtml(item.title)}</span>
              <span class="quick-sub">${escapeHtml(item.subtitle)}</span>
            </span>
            <span class="quick-tag">${escapeHtml(item.tag)}</span>
          </a>
        </li>`;
    })
    .join('');
}

function updateCtfProgress() {
  const total = state.data.classInfo.ctf.length;
  const count = state.solved.size;
  const pct = total ? Math.round((count / total) * 100) : 0;

  document.getElementById('ctf-progress-text').textContent = `${count} / ${total}`;
  const fill = document.getElementById('ctf-progress-fill');
  fill.style.width = `${pct}%`;
  fill.classList.toggle('progress-fill--complete', count >= total);

  const badge = document.getElementById('ctf-tab-badge');
  badge.textContent = `${count}/${total}`;
  badge.classList.toggle('tab-badge--done', count >= total);

  document.getElementById('ctf-complete-box').classList.toggle('hidden', count < total);
  if (state.cadet) renderBadges(state.cadet);
}

function renderCtf() {
  const container = document.getElementById('ctf-list');
  if (!container) return;
  const challenges = state.data.classInfo.ctf || [];

  container.innerHTML = challenges
    .map((ch) => {
      const solved = state.solved.has(ch.id);
      const codeId = `ctf-art-${ch.id}`;
      return `
        <article class="ctf-card${solved ? ' ctf-card--solved' : ''}" data-ctf-card="${escapeHtml(ch.id)}">
          <div class="ctf-card-top">
            <h3 class="ctf-card-title">${escapeHtml(ch.order)}. ${escapeHtml(ch.title)}</h3>
            <span class="ctf-cat${solved ? ' ctf-cat--solved' : ''}">${solved ? 'Тайлсан ✓' : escapeHtml(ch.category)}</span>
          </div>
          <p class="ctf-prompt">${escapeHtml(ch.prompt)}</p>
          <div class="artifact-box">
            <code class="artifact-code" id="${escapeHtml(codeId)}">${escapeHtml(ch.artifact)}</code>
            <span class="copy">
              <button type="button" class="copy-button" command="--copy" commandfor="${escapeHtml(codeId)}" aria-label="${escapeHtml(ch.artifactLabel)} хуулах">
                ${ICONS.copy}${ICONS.check}
              </button>
              <span class="tip" role="status"></span>
            </span>
          </div>
          <details class="hint-details">
            <summary>Сэжүүр харах</summary>
            <p>${escapeHtml(ch.hint)}</p>
          </details>
          ${
            solved
              ? `<p class="flag-msg flag-msg--ok">Амжилттай баталгаажлаа!</p>`
              : `<form class="flag-form" data-ctf-id="${escapeHtml(ch.id)}" data-ctf-hash="${escapeHtml(ch.sha256)}" novalidate>
                  <label class="sr-only" for="flag-${escapeHtml(ch.id)}">Флаг оруулах</label>
                  <input class="flag-input" id="flag-${escapeHtml(ch.id)}" name="flag" type="text" placeholder="CCI{...}" autocomplete="off" spellcheck="false">
                  <button type="submit" class="flag-submit">Шалгах</button>
                </form>
                <p class="flag-msg" id="msg-${escapeHtml(ch.id)}" role="status"></p>`
          }
        </article>`;
    })
    .join('');

  container.querySelectorAll('.flag-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = form.dataset.ctfId;
      const expected = form.dataset.ctfHash;
      const input = form.querySelector('.flag-input');
      const msg = document.getElementById(`msg-${id}`);
      const candidate = input.value.trim();
      if (!candidate) {
        msg.textContent = 'Флагаа оруулна уу (жишээ: CCI{...}).';
        msg.className = 'flag-msg flag-msg--err';
        return;
      }
      try {
        const digest = await sha256Hex(candidate);
        if (digest === expected) {
          state.solved.add(id);
          saveSolved();
          renderCtf();
          updateCtfProgress();
        } else {
          msg.textContent = 'Буруу байна — дахин нягталж үзээрэй.';
          msg.className = 'flag-msg flag-msg--err';
        }
      } catch {
        msg.textContent = 'Хөтөч SHA-256 дэмжихгүй байна (HTTPS хаягаар нээнэ үү).';
        msg.className = 'flag-msg flag-msg--err';
      }
    });
  });

  updateCtfProgress();
}

function renderDirectory(filter = '') {
  const grid = document.getElementById('cadet-grid');
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  const list = state.data.cadets.filter((c) => {
    if (!q) return true;
    const code = getCadetCode(c).toLowerCase();
    return (
      code.includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.id.includes(q)
    );
  });

  document.getElementById('dir-cohort-title').textContent = state.cohortLabel;
  document.getElementById('dir-count').textContent = String(state.data.cadets.length);
  document.getElementById('dir-year').textContent = `${state.yearNumber}-р`;

  grid.innerHTML = list
    .map((c) => {
      const code = getCadetCode(c);
      return `
      <li>
        <a class="cadet-tile" href="?id=${encodeURIComponent(c.id)}" data-cadet-id="${escapeHtml(c.id)}">
          <span class="cadet-tile-code">${escapeHtml(code)}</span>
          <span class="cadet-tile-name">${escapeHtml(c.name)}</span>
          <span class="cadet-tile-role">${escapeHtml(c.role)}</span>
        </a>
      </li>`;
    })
    .join('');

  grid.querySelectorAll('.cadet-tile').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cid = link.dataset.cadetId;
      const cadet = state.data.cadets.find((x) => x.id === cid);
      if (cadet) {
        history.pushState({ id: cid }, '', `?id=${cid}`);
        renderCadet(cadet);
        selectTab(document.getElementById('tab-profile'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

function showDirectory() {
  document.title = `${state.cohortLabel} • ${state.data.classInfo.program}`;
  document.getElementById('cadet-view').classList.add('hidden');
  document.getElementById('directory-view').classList.remove('hidden');
  renderDirectory(document.getElementById('cadet-search').value || '');
}

function setupNavigation() {
  const goHome = () => {
    history.pushState({}, '', location.pathname);
    showDirectory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.getElementById('home-btn')?.addEventListener('click', goHome);
  document.getElementById('directory-btn')?.addEventListener('click', goHome);

  document.getElementById('cadet-search')?.addEventListener('input', (e) => {
    renderDirectory(e.target.value);
  });

  window.addEventListener('popstate', () => {
    const id = getCadetIdFromUrl();
    const cadet = id ? state.data.cadets.find((c) => c.id === id) : null;
    if (cadet) renderCadet(cadet);
    else showDirectory();
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
async function init() {
  setupDialogs();
  setupCopyButtons();
  setupTabs();
  setupNavigation();

  try {
    const res = await fetch('data/cadets.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
  } catch (err) {
    console.error('Failed to load cadets.json:', err);
    document.getElementById('main-content').innerHTML =
      '<div class="demo-banner">Өгөгдөл уншихад алдаа гарлаа. <code>data/cadets.json</code> файлаа шалгана уу.</div>';
    return;
  }

  computeCohort(state.data.classInfo);
  document.getElementById('demo-cohort').textContent = state.cohortLabel;
  document.getElementById('demo-banner').classList.toggle('hidden', !state.data.classInfo.isDemo);
  document.getElementById('footer-admission').textContent = state.data.classInfo.admissionClass || 'UIA-CCI';

  renderQuickLinks();
  renderCtf();

  const id = getCadetIdFromUrl();
  const cadet = id ? state.data.cadets.find((c) => c.id === id) : null;
  if (cadet) {
    renderCadet(cadet);
  } else {
    showDirectory();
  }
}

init();
