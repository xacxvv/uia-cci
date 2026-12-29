/**
 * UIA-CCI • Minimal Digital NFC Credential Pass
 * Essential features, calm luxury aesthetic, 4-year cohort progression (319→329→339→349).
 */

const STORAGE_KEY = 'uia_cci_ctf_solved_v1';
const TERMINAL_UNLOCK_KEY = 'uia_cci_terminal_unlocked_v1';

const ICONS = {
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><line x1="12" y1="12" x2="18.36" y2="5.64"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m3 14 3-7 3 7a3 3 0 0 1-6 0z"/><path d="m15 14 3-7 3 7a3 3 0 0 1-6 0z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  copy: '<svg class="icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>'
};

const state = {
  data: null,
  schedules: null,
  cohortCode: '319',
  cohortLabel: '319-р дамжаа',
  yearNumber: 1,
  cadet: null,
  solved: loadSolved(),
  terminalUnlocked: loadFlag(TERMINAL_UNLOCK_KEY),
  introTimer: null,
  emblemTaps: 0,
  emblemTapTimer: null
};

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function loadFlag(k) { try { return localStorage.getItem(k) === '1'; } catch { return false; } }
function saveFlag(k) { try { localStorage.setItem(k, '1'); } catch {} }
function loadSolved() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return new Set(Array.isArray(p) ? p : []);
  } catch { return new Set(); }
}
function saveSolved() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.solved])); } catch {}
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function computeCohort(info) {
  const yr = String(info.currentYear ?? 1);
  const code = String(info.cohortByYear?.[yr] ?? '319');
  state.yearNumber = Number(yr) || 1;
  state.cohortCode = code;
  state.cohortLabel = `${code}-р дамжаа`;
}

const getCadetCode = (c) => c.code || `${state.cohortCode}-${c.id}`;

function getCadetIdFromUrl() {
  const q = new URLSearchParams(location.search).get('id');
  if (q) return q.trim().padStart(2, '0');
  const h = location.hash.replace('#', '').trim();
  return /^\d{1,2}$/.test(h) ? h.padStart(2, '0') : null;
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/* ==========================================================================
   Sleek 0.8s NFC Scan Intro + Subtle Scramble
   ========================================================================== */
function scrambleText(el, finalText, ms = 420) {
  if (!el || prefersReducedMotion()) { if (el) el.textContent = finalText; return; }
  const chars = '01ABCDEF#$%';
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / ms);
    const keep = Math.floor(p * finalText.length);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      const ch = finalText[i];
      out += ch === ' ' || ch === '-' || i < keep ? ch : chars[Math.floor(Math.random() * chars.length)];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = finalText;
  };
  requestAnimationFrame(step);
}

function playIntro(code, onDone) {
  const overlay = document.getElementById('nfc-intro');
  const label = document.getElementById('nfc-intro-label');
  if (!overlay || prefersReducedMotion()) { onDone?.(); return; }

  clearTimeout(state.introTimer);
  label.textContent = code;
  overlay.classList.remove('is-done');
  overlay.setAttribute('aria-hidden', 'false');

  const line = overlay.querySelector('.nfc-scanline');
  if (line) { line.style.animation = 'none'; void line.offsetWidth; line.style.animation = ''; }

  const finish = () => {
    clearTimeout(state.introTimer);
    if (!overlay.classList.contains('is-done')) {
      overlay.classList.add('is-done');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.removeEventListener('click', finish);
      onDone?.();
    }
  };
  overlay.addEventListener('click', finish, { once: true });
  state.introTimer = setTimeout(finish, 780);
}

/* ==========================================================================
   3D Tilt, Holographic Foil & Flip
   ========================================================================== */
function setupTiltAndFlip() {
  const flipper = document.getElementById('card-flipper');
  if (!flipper) return;

  const setTilt = (nx, ny) => {
    flipper.style.setProperty('--rx', `${(-ny * 5.5).toFixed(2)}deg`);
    flipper.style.setProperty('--ry', `${(nx * 6.5).toFixed(2)}deg`);
    flipper.style.setProperty('--mx', `${(50 + nx * 36).toFixed(1)}%`);
    flipper.style.setProperty('--my', `${(50 + ny * 36).toFixed(1)}%`);
  };
  const reset = () => setTilt(0, -0.25);

  if (!prefersReducedMotion()) {
    flipper.addEventListener('pointermove', (e) => {
      if (flipper.classList.contains('is-flipped') || e.pointerType === 'touch') return;
      const r = flipper.getBoundingClientRect();
      setTilt(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    flipper.addEventListener('pointerleave', reset);
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', (e) => {
        if (flipper.classList.contains('is-flipped') || e.gamma == null || e.beta == null) return;
        setTilt(Math.max(-1, Math.min(1, e.gamma / 28)), Math.max(-1, Math.min(1, (e.beta - 42) / 28)));
      }, { passive: true });
    }
  }

  document.getElementById('flip-to-back')?.addEventListener('click', () => { reset(); flipper.classList.add('is-flipped'); });
  document.getElementById('flip-to-front')?.addEventListener('click', () => flipper.classList.remove('is-flipped'));
}

/* ==========================================================================
   vCard (.vcf) Download — OPSEC Safe
   ========================================================================== */
function vcardEsc(s) {
  return String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}

function downloadVcard() {
  if (!state.cadet || !state.data) return;
  const info = state.data.classInfo;
  const c = state.cadet;
  const code = getCadetCode(c);
  const url = `${info.baseUrl.replace(/\/$/, '')}/${c.id}`;
  const note = [`${info.school} — ${info.program} (${state.cohortLabel})`];
  if (c.links?.instagram) note.push(`Instagram: ${c.links.instagram}`);
  if (c.links?.telegram) note.push(`Telegram: ${c.links.telegram}`);
  if (c.links?.github) note.push(`GitHub: ${c.links.github}`);
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `FN:${vcardEsc(`${c.name} (${code})`)}`,
    `N:${vcardEsc(c.name)};;;;`,
    `ORG:${vcardEsc(`${info.university} - ${info.school}`)}`,
    `TITLE:${vcardEsc(`${c.role} • ${info.program}`)}`,
    `URL:${url}`,
    `NOTE:${vcardEsc(note.join('\n'))}`
  ];
  if (c.links?.email) lines.push(`EMAIL:${vcardEsc(c.links.email)}`);
  lines.push('END:VCARD');
  const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${code}.vcf` });
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
}

/* ==========================================================================
   Secret 5-Tap Forensic Terminal (True Hidden Easter Egg)
   ========================================================================== */
function termLine(html) {
  const log = document.getElementById('terminal-log');
  if (!log) return;
  log.insertAdjacentHTML('beforeend', `${html}\n`);
  log.scrollTop = log.scrollHeight;
}
function resetTerm() {
  const log = document.getElementById('terminal-log');
  if (!log) return;
  log.innerHTML = '';
  const code = state.cadet ? getCadetCode(state.cadet) : `${state.cohortCode}-00`;
  termLine(`<span class="t-gold">UIA-CCI FORENSIC SHELL</span> <span class="t-dim">[${escapeHtml(code)}]</span>`);
  termLine(`Команд харах: <span class="t-ok">help</span>\n`);
}
function runTerm(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  termLine(`<span class="t-gold">cci$</span> ${escapeHtml(raw.trim())}`);
  const c = state.cadet;
  const info = state.data?.classInfo;
  if (cmd === 'help') {
    termLine(`  <span class="t-ok">whoami</span>  — сонсогч\n  <span class="t-ok">scan</span>    — NFC ба OPSEC\n  <span class="t-ok">secret</span>  — нууц тэмдэг\n  <span class="t-ok">clear</span>   — цэвэрлэх\n  <span class="t-ok">exit</span>    — хаах`);
  } else if (cmd === 'whoami') {
    termLine(c ? `  ${escapeHtml(getCadetCode(c))} • ${escapeHtml(c.name)}\n  ${escapeHtml(c.role)} • ${escapeHtml(state.cohortLabel)}` : `  ${escapeHtml(state.cohortLabel)}`);
  } else if (cmd === 'scan') {
    termLine(`  [✓] Tag   : NTAG215 (504B NDEF)\n  [✓] URL   : ${escapeHtml(info.baseUrl)}/${c ? escapeHtml(c.id) : '01'}\n  [✓] OPSEC : <span class="t-ok">CLEAN</span>`);
  } else if (cmd === 'secret' || cmd === 'unlock') {
    if (!state.terminalUnlocked) {
      state.terminalUnlocked = true;
      saveFlag(TERMINAL_UNLOCK_KEY);
      renderEarned();
    }
    termLine(`  <span class="t-ok">[★] НУУЦ ТЭМДЭГ НЭЭГДЛЭЭ!</span>\n  <span class="t-gold">CCI{F0R3N51C_SH3LL_V1}</span>\n  Badge: Терминал Мөрдөгч`);
  } else if (cmd === 'clear') {
    resetTerm();
  } else if (cmd === 'exit') {
    document.getElementById('terminal-dialog')?.close();
  } else {
    termLine(`  <span class="t-dim">unknown command (try 'help')</span>`);
  }
}

function setupTerminal() {
  document.getElementById('emblem-btn')?.addEventListener('click', () => {
    state.emblemTaps += 1;
    clearTimeout(state.emblemTapTimer);
    if (state.emblemTaps >= 5) {
      state.emblemTaps = 0;
      const dlg = document.getElementById('terminal-dialog');
      if (dlg && !dlg.open) { resetTerm(); dlg.showModal(); setTimeout(() => document.getElementById('terminal-input')?.focus(), 80); }
      return;
    }
    state.emblemTapTimer = setTimeout(() => { state.emblemTaps = 0; }, 1600);
  });
  document.querySelectorAll('.term-chip').forEach((ch) => ch.addEventListener('click', () => runTerm(ch.dataset.cmd || '')));
  document.getElementById('terminal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('terminal-input');
    if (inp) { runTerm(inp.value); inp.value = ''; }
  });
}

/* ==========================================================================
   Dialogs, Copy Buttons & Tabs (Modern Web Guidance)
   ========================================================================== */
function setupDialogs() {
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button[command][commandfor]');
      if (!btn || btn.getAttribute('command').startsWith('--copy')) return;
      const dlg = document.getElementById(btn.getAttribute('commandfor'));
      if (!(dlg instanceof HTMLDialogElement)) return;
      if (btn.getAttribute('command') === 'show-modal' && !dlg.open) dlg.showModal();
      if (btn.getAttribute('command') === 'close' && dlg.open) dlg.close();
    });
  }
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const out = (e, d) => { const r = d.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    for (const d of document.querySelectorAll('dialog[closedby="any"]')) {
      let down = false;
      d.addEventListener('pointerdown', (e) => { down = out(e, d); });
      d.addEventListener('pointerup', (e) => { if (down && out(e, d)) d.close(); });
    }
  }
  for (const d of document.querySelectorAll('dialog')) d.addEventListener('close', () => { d.returnValue = ''; });
}

const copyTimers = new WeakMap();
let lastCopyMsg = '';
function legacyCopy(t) {
  const prev = document.activeElement;
  const ta = Object.assign(document.createElement('textarea'), { value: t });
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(ta);
  ta.select();
  try { return document.execCommand('copy'); } finally { ta.remove(); prev?.focus?.({ preventScroll: true }); }
}
function reportCopy(btn, ok) {
  const tip = btn.nextElementSibling;
  if (!tip) return;
  clearTimeout(copyTimers.get(btn));
  btn.removeAttribute('data-copied');
  btn.removeAttribute('data-failed');
  let msg = ok ? 'Хууллаа' : 'Алдаа';
  if (msg === lastCopyMsg) msg += '\u00A0';
  lastCopyMsg = msg;
  tip.textContent = '';
  void btn.offsetWidth;
  btn.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => (tip.textContent = msg));
  copyTimers.set(btn, setTimeout(() => { btn.removeAttribute('data-copied'); btn.removeAttribute('data-failed'); tip.textContent = ''; }, 1800));
}
async function copyTarget(btn, target) {
  const text = (target.textContent || target.value || '').trim();
  if (!text) return;
  try { await navigator.clipboard.writeText(text); reportCopy(btn, true); }
  catch { reportCopy(btn, legacyCopy(text)); }
}
function setupCopyButtons() {
  if ('CommandEvent' in window) {
    document.addEventListener('command', (e) => { if (e.command === '--copy') copyTarget(e.source, e.target); }, true);
  } else {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      const btn = e.target.closest('button[command="--copy"]');
      const t = btn && document.getElementById(btn.getAttribute('commandfor'));
      if (t) copyTarget(btn, t);
    });
  }
}

const getTabs = () => [...document.querySelectorAll('.tablist [role="tab"]')];
const getPanels = () => [...document.querySelectorAll('.panels-stack > [role="tabpanel"]')];
function selectTab(sel, focus = false) {
  for (const t of getTabs()) {
    const a = t === sel;
    t.setAttribute('aria-selected', String(a));
    t.toggleAttribute('focusgroupstart', a);
    t.tabIndex = a ? 0 : -1;
  }
  for (const p of getPanels()) {
    if (p.getAttribute('aria-labelledby') === sel.id) { p.removeAttribute('hidden'); p.tabIndex = 0; }
    else { p.setAttribute('hidden', 'until-found'); p.removeAttribute('tabindex'); }
  }
  if (focus) sel.focus();
}
function setupTabs() {
  const tabs = getTabs();
  for (const t of tabs) {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(t);
      const n = e.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length]
        : e.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length] : null;
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  }
  for (const p of getPanels()) {
    p.addEventListener('beforematch', () => {
      const t = document.getElementById(p.getAttribute('aria-labelledby'));
      if (t) selectTab(t);
    });
  }
}

/* ==========================================================================
   Rendering
   ========================================================================== */
function normalizeSocial(platform, raw) {
  const val = String(raw || '').trim();
  if (!val) return null;
  const isUrl = /^https?:\/\//i.test(val);
  if (platform === 'instagram') {
    if (isUrl) {
      try { const u = new URL(val); return { name: 'Instagram', url: u.href, icon: ICONS.instagram }; } catch { return null; }
    }
    const h = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9._]/g, '');
    return h ? { name: 'Instagram', url: `https://instagram.com/${encodeURIComponent(h)}`, icon: ICONS.instagram } : null;
  }
  if (platform === 'telegram') {
    if (isUrl) {
      try { const u = new URL(val); return { name: 'Telegram', url: u.href, icon: ICONS.telegram }; } catch { return null; }
    }
    const h = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9_]/g, '');
    return h ? { name: 'Telegram', url: `https://t.me/${encodeURIComponent(h)}`, icon: ICONS.telegram } : null;
  }
  if (platform === 'github') {
    if (isUrl) {
      try { const u = new URL(val); return { name: 'GitHub', url: u.href, icon: ICONS.github }; } catch { return null; }
    }
    const h = val.replace(/^@+/, '').replace(/[^a-zA-Z0-9-]/g, '');
    return h ? { name: 'GitHub', url: `https://github.com/${encodeURIComponent(h)}`, icon: ICONS.github } : null;
  }
  return null;
}

function renderEarned() {
  const row = document.getElementById('earned-row');
  if (!row || !state.data) return;
  const pills = [];
  if (state.solved.size >= state.data.classInfo.ctf.length) pills.push('★ Кибер Мөрдөгч');
  if (state.terminalUnlocked) pills.push('★ Терминал Мөрдөгч');
  row.innerHTML = pills.map((p) => `<span class="earned-pill">${escapeHtml(p)}</span>`).join('');
  row.classList.toggle('hidden', pills.length === 0);
}

function renderCadet(cadet, withIntro = false) {
  state.cadet = cadet;
  const info = state.data.classInfo;
  const code = getCadetCode(cadet);
  const url = `${info.baseUrl.replace(/\/$/, '')}/${cadet.id}`;

  document.getElementById('card-flipper')?.classList.remove('is-flipped');
  document.title = `${code} — ${cadet.name} | ${info.program}`;
  document.getElementById('card-cohort-label').textContent = state.cohortLabel.toUpperCase();
  document.getElementById('card-code').textContent = code;
  document.getElementById('card-name').textContent = cadet.name;
  document.getElementById('card-subtitle').textContent = `${cadet.role} · ${info.program}`;

  // Back face
  document.getElementById('back-code').textContent = code;
  const qr = document.getElementById('back-qr-img');
  if (qr) { qr.src = `assets/qr/${cadet.id}.svg`; qr.alt = `${code} QR код`; }
  document.getElementById('back-url-short').textContent = `uia-cci/${cadet.id}`;
  document.getElementById('back-url-full').textContent = url;

  // Compact social pills right on the pass
  const socialRow = document.getElementById('social-row');
  const socials = [
    normalizeSocial('instagram', cadet.links?.instagram),
    normalizeSocial('telegram', cadet.links?.telegram),
    normalizeSocial('github', cadet.links?.github)
  ].filter(Boolean);
  socialRow.innerHTML = socials
    .map((s) => `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${s.icon}<span>${escapeHtml(s.name)}</span></a>`)
    .join('');
  socialRow.classList.toggle('hidden', socials.length === 0);

  // Lost dialog (duty officer only — no teacher contact)
  const dutyTel = info.dutyOfficer.phoneTel;
  document.getElementById('lost-code-val').textContent = code;
  document.getElementById('lost-duty-title').textContent = info.dutyOfficer.title;
  document.getElementById('lost-duty-phone').textContent = info.dutyOfficer.phoneDisplay;
  document.getElementById('lost-duty-call').href = `tel:${dutyTel}`;
  const sms = encodeURIComponent(`Сайн байна уу. ${state.cohortLabel}-ын ${code} үнэмлэх олдлоо. Байршил: `);
  document.getElementById('lost-sms-btn').href = `sms:${dutyTel}?&body=${sms}`;

  renderEarned();
  document.getElementById('cadet-view').classList.remove('hidden');
  document.getElementById('directory-view').classList.add('hidden');

  if (withIntro) {
    playIntro(code, () => {
      scrambleText(document.getElementById('card-name'), cadet.name, 420);
    });
  }
}

function renderSchedules(kind = 'classes') {
  const list = document.getElementById('sched-list');
  const updated = document.getElementById('sched-updated');
  const editLink = document.getElementById('sched-edit-link');
  if (!list) return;

  const sched = state.schedules;
  if (!sched) {
    list.innerHTML = '<p class="sched-empty">Хуваарь одоогоор оруулаагүй байна.</p>';
    return;
  }

  if (updated) {
    updated.textContent = sched.updatedAt ? `Шинэчилсэн: ${sched.updatedAt}` : 'Шинэчилсэн: —';
  }
  if (editLink && sched.editUrl) {
    editLink.href = sched.editUrl;
  }

  document.querySelectorAll('.seg-btn[data-sched]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.sched === kind));
  });

  if (kind === 'classes') {
    const groups = sched.classes || [];
    if (!groups.length) {
      list.innerHTML = '<p class="sched-empty">Хичээлийн хуваарь хоосон байна.</p>';
      return;
    }
    list.innerHTML = groups
      .map((g) => `<div class="sched-group">
        <div class="sched-day">${escapeHtml(g.day)}</div>
        ${(g.items || []).map((it) => `<div class="sched-row">
          <div class="sched-main">
            <span class="sched-subject">${escapeHtml(it.subject)}</span>
            <span class="sched-time">${escapeHtml(it.time)}</span>
          </div>
          ${it.room ? `<span class="sched-room">${escapeHtml(it.room)}</span>` : ''}
        </div>`).join('')}
      </div>`)
      .join('');
  } else if (kind === 'exams') {
    const rows = sched.exams || [];
    if (!rows.length) {
      list.innerHTML = '<p class="sched-empty">Шалгалтын хуваарь хоосон байна.</p>';
      return;
    }
    list.innerHTML = `<div class="sched-group">${rows
      .map((r) => `<div class="sched-row">
        <div class="sched-main">
          <span class="sched-subject">${escapeHtml(r.subject)}</span>
          <span class="sched-time">${escapeHtml(r.date)}${r.time ? ` • ${escapeHtml(r.time)}` : ''}</span>
        </div>
        ${r.room ? `<span class="sched-room">${escapeHtml(r.room)}</span>` : ''}
      </div>`).join('')}</div>`;
  } else if (kind === 'duty') {
    const rows = sched.duty || [];
    if (!rows.length) {
      list.innerHTML = '<p class="sched-empty">Жижүүрийн хуваарь хоосон байна.</p>';
      return;
    }
    list.innerHTML = `<div class="sched-group">${rows
      .map((r) => `<div class="sched-row">
        <div class="sched-main">
          <span class="sched-subject">${escapeHtml(r.cadets)}</span>
          <span class="sched-time">${escapeHtml(r.date)}${r.role ? ` • ${escapeHtml(r.role)}` : ''}</span>
        </div>
      </div>`).join('')}</div>`;
  }
}

function setupSchedules() {
  document.querySelectorAll('.seg-btn[data-sched]').forEach((btn) => {
    btn.addEventListener('click', () => renderSchedules(btn.dataset.sched || 'classes'));
  });
}

function renderLinks() {
  const ul = document.getElementById('quick-links-list');
  if (!ul) return;
  const items = (state.data.classInfo.quickLinks || []).slice(0, 4);
  ul.innerHTML = items.map((item) => {
    const ext = item.url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<li><a class="link-row" href="${escapeHtml(item.url)}"${ext}>
      <span class="link-ico">${ICONS[item.icon] || ICONS.shield}</span>
      <span class="link-text">
        <span class="link-title">${escapeHtml(item.title)}</span>
        <span class="link-sub">${escapeHtml(item.subtitle)}</span>
      </span>
      <span class="link-arrow" aria-hidden="true">↗</span>
    </a></li>`;
  }).join('');
}

function updateCtfProgress() {
  const total = state.data.classInfo.ctf.length;
  const n = state.solved.size;
  document.getElementById('ctf-progress-text').textContent = `${n} / ${total}`;
  const fill = document.getElementById('ctf-progress-fill');
  fill.style.width = `${total ? Math.round((n / total) * 100) : 0}%`;
  fill.classList.toggle('progress-fill--done', n >= total);
  const badge = document.getElementById('ctf-tab-badge');
  badge.textContent = `${n}/${total}`;
  badge.classList.toggle('tab-badge--done', n >= total);
  renderEarned();
}

function renderCtf() {
  const list = document.getElementById('ctf-list');
  if (!list) return;
  list.innerHTML = state.data.classInfo.ctf.map((ch) => {
    const solved = state.solved.has(ch.id);
    const artId = `art-${ch.id}`;
    return `<article class="ctf-card${solved ? ' ctf-card--solved' : ''}">
      <div class="ctf-top">
        <h3 class="ctf-title">${escapeHtml(ch.order)}. ${escapeHtml(ch.title)}</h3>
        <span class="ctf-tag${solved ? ' ctf-tag--solved' : ''}">${solved ? '✓' : escapeHtml(ch.category)}</span>
      </div>
      <p class="ctf-prompt">${escapeHtml(ch.prompt)}</p>
      <div class="artifact-box">
        <code class="artifact-code" id="${escapeHtml(artId)}">${escapeHtml(ch.artifact)}</code>
        <span class="copy">
          <button type="button" class="copy-button" command="--copy" commandfor="${escapeHtml(artId)}" aria-label="Код хуулах">${ICONS.copy}${ICONS.check}</button>
          <span class="tip" role="status"></span>
        </span>
      </div>
      <details class="hint-details"><summary>Сэжүүр</summary><p>${escapeHtml(ch.hint)}</p></details>
      ${solved
        ? `<p class="flag-msg flag-msg--ok">Тайллаа!</p>`
        : `<form class="flag-form" data-id="${escapeHtml(ch.id)}" data-hash="${escapeHtml(ch.sha256)}" novalidate>
            <input class="flag-input" type="text" placeholder="CCI{...}" autocomplete="off" spellcheck="false" aria-label="Флаг">
            <button type="submit" class="flag-submit">Шалгах</button>
          </form><p class="flag-msg" id="msg-${escapeHtml(ch.id)}" role="status"></p>`}
    </article>`;
  }).join('');

  list.querySelectorAll('.flag-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = form.dataset.id;
      const msg = document.getElementById(`msg-${id}`);
      const val = form.querySelector('.flag-input').value.trim();
      if (!val) { msg.textContent = 'Флагаа оруулна уу.'; msg.className = 'flag-msg flag-msg--err'; return; }
      try {
        if ((await sha256Hex(val)) === form.dataset.hash) {
          state.solved.add(id); saveSolved(); renderCtf(); updateCtfProgress();
        } else {
          msg.textContent = 'Буруу байна.'; msg.className = 'flag-msg flag-msg--err';
        }
      } catch {
        msg.textContent = 'HTTPS хаягаар нээнэ үү.'; msg.className = 'flag-msg flag-msg--err';
      }
    });
  });
  updateCtfProgress();
}

function renderDirectory(filter = '') {
  const q = filter.trim().toLowerCase();
  document.getElementById('dir-cohort-title').textContent = state.cohortLabel;
  const grid = document.getElementById('cadet-grid');
  grid.innerHTML = state.data.cadets
    .filter((c) => !q || getCadetCode(c).toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.id.includes(q))
    .map((c) => `<li><a class="cadet-tile" href="?id=${encodeURIComponent(c.id)}" data-id="${escapeHtml(c.id)}">
      <span class="cadet-tile-code">${escapeHtml(getCadetCode(c))}</span>
      <span class="cadet-tile-name">${escapeHtml(c.name)}</span>
      <span class="cadet-tile-role">${escapeHtml(c.role)}</span>
    </a></li>`).join('');

  grid.querySelectorAll('.cadet-tile').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const c = state.data.cadets.find((x) => x.id === a.dataset.id);
      if (c) {
        history.pushState({ id: c.id }, '', `?id=${c.id}`);
        renderCadet(c, true);
        selectTab(document.getElementById('tab-schedule'));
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

async function init() {
  setupDialogs();
  setupCopyButtons();
  setupTabs();
  setupSchedules();
  setupTiltAndFlip();
  setupTerminal();

  const goHome = () => { history.pushState({}, '', location.pathname); showDirectory(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.getElementById('home-btn')?.addEventListener('click', goHome);
  document.getElementById('directory-btn')?.addEventListener('click', goHome);
  document.getElementById('save-vcard-btn')?.addEventListener('click', downloadVcard);
  document.getElementById('cadet-search')?.addEventListener('input', (e) => renderDirectory(e.target.value));
  window.addEventListener('popstate', () => {
    const id = getCadetIdFromUrl();
    const c = id ? state.data?.cadets.find((x) => x.id === id) : null;
    if (c) renderCadet(c, false); else showDirectory();
  });

  try {
    const [cadetsRes, schedRes] = await Promise.all([
      fetch('data/cadets.json', { cache: 'no-store' }),
      fetch('data/schedules.json', { cache: 'no-store' }).catch(() => null)
    ]);
    if (!cadetsRes.ok) throw new Error(`HTTP ${cadetsRes.status}`);
    state.data = await cadetsRes.json();
    state.schedules = schedRes && schedRes.ok ? await schedRes.json() : null;
  } catch {
    document.getElementById('main-content').innerHTML = '<p style="text-align:center;color:#8b95a7;">Өгөгдөл уншихад алдаа гарлаа.</p>';
    return;
  }

  computeCohort(state.data.classInfo);
  document.getElementById('demo-whisper').classList.toggle('hidden', !state.data.classInfo.isDemo);
  renderSchedules('classes');
  renderLinks();
  renderCtf();

  const id = getCadetIdFromUrl();
  const c = id ? state.data.cadets.find((x) => x.id === id) : null;
  if (c) renderCadet(c, true);
  else showDirectory();
}

init();
