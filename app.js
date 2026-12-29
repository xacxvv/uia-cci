/**
 * UIA-CCI • University of Internal Affairs — Police School
 * Cyber Crime Investigation Digital NFC Credential (Futuristic Edition)
 * Features: NFC Handshake Intro, Text Scramble Decode, 3D Metallic Tilt & Foil,
 * 2-Sided 3D Flip Card (Offline QR + SHA-256 Fingerprint + vCard .vcf),
 * Secret 5-Tap Forensic Terminal, & Dynamic 4-Year Cohort Progression.
 */

const STORAGE_KEY = 'uia_cci_ctf_solved_v1';
const TERMINAL_UNLOCK_KEY = 'uia_cci_terminal_unlocked_v1';

const YEAR_LEVELS = {
  1: 'LVL 01 • CYBER CADET',
  2: 'LVL 02 • PACKET ANALYST',
  3: 'LVL 03 • DIGITAL FORENSICS',
  4: 'LVL 04 • CYBER INVESTIGATOR'
};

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
  solved: loadSolved(),
  terminalUnlocked: loadFlag(TERMINAL_UNLOCK_KEY),
  introTimer: null,
  emblemTaps: 0,
  emblemTapTimer: null
};

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function loadFlag(key) {
  try { return localStorage.getItem(key) === '1'; } catch { return false; }
}
function saveFlag(key) {
  try { localStorage.setItem(key, '1'); } catch {}
}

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

function getYearLevelLabel() {
  return YEAR_LEVELS[state.yearNumber] || `LVL 0${state.yearNumber} • CYBER CADET`;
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
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.solved])); } catch {}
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
   SHA-256 Helper
   ========================================================================== */
async function sha256Hex(text) {
  if (crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  throw new Error('Web Crypto unavailable');
}

/* ==========================================================================
   Futuristic #1: NFC Handshake Intro + Text Scramble Decode
   ========================================================================== */
function scrambleText(el, finalText, durationMs = 460) {
  if (!el || prefersReducedMotion()) {
    if (el) el.textContent = finalText;
    return;
  }
  const glyphs = '01ABCDEF#$%&*+-';
  const start = performance.now();
  const len = finalText.length;

  const tick = (now) => {
    const t = Math.min(1, (now - start) / durationMs);
    const revealed = Math.floor(t * len);
    let out = '';
    for (let i = 0; i < len; i++) {
      const ch = finalText[i];
      if (ch === ' ' || ch === '-' || i < revealed) out += ch;
      else out += glyphs[Math.floor(Math.random() * glyphs.length)];
    }
    el.textContent = out;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = finalText;
  };
  requestAnimationFrame(tick);
}

function playNfcIntro(onFinish) {
  const intro = document.getElementById('nfc-intro');
  const status = document.getElementById('nfc-intro-status');
  if (!intro || prefersReducedMotion()) {
    onFinish?.();
    return;
  }

  clearTimeout(state.introTimer);
  intro.classList.remove('is-done');
  intro.setAttribute('aria-hidden', 'false');
  status.textContent = 'NFC HANDSHAKE…';

  // Restart progress animation cleanly
  const bar = intro.querySelector('.nfc-intro-bar > span');
  if (bar) {
    bar.style.animation = 'none';
    void bar.offsetWidth;
    bar.style.animation = '';
  }

  const t1 = setTimeout(() => { status.textContent = 'VERIFYING TAG…'; }, 340);
  const t2 = setTimeout(() => { status.textContent = 'ACCESS GRANTED ✓'; }, 700);

  const finish = () => {
    clearTimeout(t1);
    clearTimeout(t2);
    clearTimeout(state.introTimer);
    if (!intro.classList.contains('is-done')) {
      intro.classList.add('is-done');
      intro.setAttribute('aria-hidden', 'true');
      intro.removeEventListener('click', finish);
      onFinish?.();
    }
  };

  intro.addEventListener('click', finish, { once: true });
  state.introTimer = setTimeout(finish, 1020);
}

/* ==========================================================================
   Futuristic #2: Live Ulaanbaatar (UBT) HUD Clock
   ========================================================================== */
function startUbtClock() {
  const el = document.getElementById('hud-clock');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ulaanbaatar',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const update = () => {
    el.textContent = `${fmt.format(new Date())} UBT`;
  };
  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   Futuristic #3: 3D Metallic Tilt + Holographic Foil Sheen + Flip Card
   ========================================================================== */
function setupTiltAndFlip() {
  const flipper = document.getElementById('card-flipper');
  if (!flipper) return;

  const setTilt = (nx, ny) => {
    // nx, ny in [-1, 1]
    const rx = (-ny * 6.5).toFixed(2);
    const ry = (nx * 7.5).toFixed(2);
    const mx = (50 + nx * 38).toFixed(1);
    const my = (50 + ny * 38).toFixed(1);
    flipper.style.setProperty('--rx', `${rx}deg`);
    flipper.style.setProperty('--ry', `${ry}deg`);
    flipper.style.setProperty('--mx', `${mx}%`);
    flipper.style.setProperty('--my', `${my}%`);
  };

  const resetTilt = () => setTilt(0, -0.2);

  if (!prefersReducedMotion()) {
    // Pointer move tilt (desktop mouse / stylus)
    flipper.addEventListener('pointermove', (e) => {
      if (flipper.classList.contains('is-flipped') || e.pointerType === 'touch') return;
      const r = flipper.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      setTilt(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
    });
    flipper.addEventListener('pointerleave', resetTilt);

    // Subtle mobile gyroscope tilt (Android / non-gated devices)
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', (e) => {
        if (flipper.classList.contains('is-flipped')) return;
        if (e.gamma == null || e.beta == null) return;
        const nx = Math.max(-1, Math.min(1, e.gamma / 28));
        const ny = Math.max(-1, Math.min(1, (e.beta - 42) / 28));
        setTilt(nx, ny);
      }, { passive: true });
    }
  }

  document.getElementById('flip-to-back')?.addEventListener('click', () => {
    resetTilt();
    flipper.classList.add('is-flipped');
  });
  document.getElementById('flip-to-front')?.addEventListener('click', () => {
    flipper.classList.remove('is-flipped');
  });
}

/* ==========================================================================
   Futuristic #4: Save Contact (.vcf vCard 3.0 — OPSEC Safe, no private phone)
   ========================================================================== */
function vcardEscape(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}

function downloadCadetVcard() {
  if (!state.cadet || !state.data) return;
  const info = state.data.classInfo;
  const c = state.cadet;
  const code = getCadetCode(c);
  const url = `${info.baseUrl.replace(/\/$/, '')}/${c.id}`;
  const noteParts = [`${info.school} — ${info.program} (${state.cohortLabel})`, `Үнэмлэх: ${code}`];
  if (c.links?.instagram) noteParts.push(`Instagram: ${c.links.instagram}`);
  if (c.links?.telegram) noteParts.push(`Telegram: ${c.links.telegram}`);
  if (c.links?.github) noteParts.push(`GitHub: ${c.links.github}`);

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${vcardEscape(`${c.name} (${code})`)}`,
    `N:${vcardEscape(c.name)};;;;`,
    `ORG:${vcardEscape(`${info.university} - ${info.school}`)}`,
    `TITLE:${vcardEscape(`${c.role} • ${info.program}`)}`,
    `URL:${url}`,
    `NOTE:${vcardEscape(noteParts.join('\n'))}`
  ];
  if (c.links?.email) lines.push(`EMAIL:${vcardEscape(c.links.email)}`);
  lines.push('END:VCARD');

  const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${code}.vcf`;
  document.body.append(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

/* ==========================================================================
   Futuristic #5: Secret 5-Tap Forensic Terminal Easter Egg
   ========================================================================== */
function appendTermLine(htmlLine) {
  const log = document.getElementById('terminal-log');
  if (!log) return;
  log.insertAdjacentHTML('beforeend', `${htmlLine}\n`);
  log.scrollTop = log.scrollHeight;
}

function resetTerminalGreeting() {
  const log = document.getElementById('terminal-log');
  if (!log) return;
  log.innerHTML = '';
  const code = state.cadet ? getCadetCode(state.cadet) : `${state.cohortCode}-00`;
  appendTermLine(`<span class="t-gold">UIA-CCI FORENSIC SHELL v1.0</span>`);
  appendTermLine(`<span class="t-dim">Target: ${escapeHtml(code)} • Secure static session</span>`);
  appendTermLine(`Командууд үзэх бол <span class="t-ok">help</span> гэж бичнэ үү.\n`);
}

function runTerminalCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  appendTermLine(`<span class="t-gold">cci$</span> ${escapeHtml(raw.trim())}`);

  const c = state.cadet;
  const info = state.data?.classInfo;
  if (cmd === 'help') {
    appendTermLine(
      `  <span class="t-ok">whoami</span>  — одоогийн сонсогчийн мэдээлэл\n` +
      `  <span class="t-ok">scan</span>    — NTAG215 ба OPSEC шалгалт\n` +
      `  <span class="t-ok">class</span>   — 4 жилийн дамжааны шатлал\n` +
      `  <span class="t-ok">motto</span>   — сонсогчийн уриа\n` +
      `  <span class="t-ok">secret</span>  — нууц тэмдэг нээх\n` +
      `  <span class="t-ok">clear</span>   — дэлгэц цэвэрлэх\n` +
      `  <span class="t-ok">exit</span>    — терминал хаах`
    );
  } else if (cmd === 'whoami') {
    if (!c) {
      appendTermLine(`  Directory mode (${escapeHtml(state.cohortLabel)})`);
    } else {
      appendTermLine(
        `  code  : <span class="t-gold">${escapeHtml(getCadetCode(c))}</span>\n` +
        `  name  : ${escapeHtml(c.name)}\n` +
        `  role  : ${escapeHtml(c.role)}\n` +
        `  level : <span class="t-ok">${escapeHtml(getYearLevelLabel())}</span>\n` +
        `  track : ${escapeHtml(c.track)}`
      );
    }
  } else if (cmd === 'scan') {
    appendTermLine(
      `  [✓] Hardware : NTAG215 (504 bytes NDEF)\n` +
      `  [✓] Route    : ${escapeHtml(info.baseUrl)}/${c ? escapeHtml(c.id) : '01'}\n` +
      `  [✓] HTTPS    : ENFORCED (GitHub Pages)\n` +
      `  [✓] OPSEC    : No register #, home address, or private phone\n` +
      `  <span class="t-ok">STATUS: CLEAN / VERIFIED</span>`
    );
  } else if (cmd === 'class') {
    appendTermLine(
      `  ${escapeHtml(info.university)} — ${escapeHtml(info.school)}\n` +
      `  Хөтөлбөр : ${escapeHtml(info.program)}\n` +
      `  Шатлал   : 319 (1) → 329 (2) → 339 (3) → 349 (4)\n` +
      `  Одоо     : <span class="t-gold">${escapeHtml(state.cohortLabel)} (${state.data.cadets.length} сонсогч)</span>`
    );
  } else if (cmd === 'motto') {
    appendTermLine(`  <span class="t-gold">"${escapeHtml(c?.motto || 'Хууль ёс, мэдлэг, кибер сонор сэрэмж.')}"</span>`);
  } else if (cmd === 'secret' || cmd === 'unlock') {
    if (!state.terminalUnlocked) {
      state.terminalUnlocked = true;
      saveFlag(TERMINAL_UNLOCK_KEY);
      if (state.cadet) renderBadges(state.cadet);
    }
    appendTermLine(
      `  <span class="t-ok">[★] НУУЦ ТЭМДЭГ НЭЭГДЛЭЭ!</span>\n` +
      `  FLAG  : <span class="t-gold">CCI{F0R3N51C_SH3LL_V1}</span>\n` +
      `  BADGE : <strong>Терминал Мөрдөгч</strong> (Үнэмлэх табд нэмэгдлээ!)`
    );
  } else if (cmd === 'clear') {
    resetTerminalGreeting();
  } else if (cmd === 'exit' || cmd === 'quit') {
    document.getElementById('terminal-dialog')?.close();
  } else {
    appendTermLine(`  <span class="t-dim">command not found: ${escapeHtml(cmd)} (try 'help')</span>`);
  }
}

function openTerminal() {
  const dlg = document.getElementById('terminal-dialog');
  if (!dlg) return;
  resetTerminalGreeting();
  if (!dlg.open) dlg.showModal();
  setTimeout(() => document.getElementById('terminal-input')?.focus(), 80);
}

function setupTerminal() {
  const emblemBtn = document.getElementById('emblem-btn');
  const hint = document.getElementById('easter-hint');

  emblemBtn?.addEventListener('click', () => {
    state.emblemTaps += 1;
    clearTimeout(state.emblemTapTimer);
    if (state.emblemTaps >= 5) {
      state.emblemTaps = 0;
      hint?.classList.remove('is-visible');
      openTerminal();
      return;
    }
    if (hint && state.emblemTaps >= 2) {
      hint.textContent = `[${state.emblemTaps}/5]`;
      hint.classList.add('is-visible');
    }
    state.emblemTapTimer = setTimeout(() => {
      state.emblemTaps = 0;
      hint?.classList.remove('is-visible');
    }, 1800);
  });

  document.getElementById('open-terminal-back')?.addEventListener('click', openTerminal);

  document.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      runTerminalCommand(chip.dataset.cmd || '');
    });
  });

  document.getElementById('terminal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('terminal-input');
    if (!input) return;
    runTerminalCommand(input.value);
    input.value = '';
  });
}

/* ==========================================================================
   Dialog Fallbacks (Modern Web Guidance)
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
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e, dialog)) dialog.close(); });
    }
  }

  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => { dialog.returnValue = ''; });
  }
}

/* ==========================================================================
   Copy Button (Modern Web Guidance)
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
  try { return document.execCommand('copy'); }
  finally { ta.remove(); prev?.focus?.({ preventScroll: true }); }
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
  copyTimers.set(button, setTimeout(() => {
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    tip.textContent = '';
  }, 2000));
}

async function copyTarget(button, target) {
  const text = target.matches('input, textarea') ? target.value : (target.textContent || target.innerText).trim();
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
    document.addEventListener('command', (event) => {
      if (event.command === '--copy') copyTarget(event.source, event.target);
    }, true);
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
const getTabs = () => [...document.querySelectorAll('.tablist [role="tab"]')];
const getPanels = () => [...document.querySelectorAll('.panels-stack > [role="tabpanel"]')];

function selectTab(selectedTab, shouldFocus = false) {
  for (const tab of getTabs()) {
    const active = tab === selectedTab;
    tab.setAttribute('aria-selected', String(active));
    tab.toggleAttribute('focusgroupstart', active);
    tab.tabIndex = active ? 0 : -1;
  }
  for (const panel of getPanels()) {
    const isTarget = panel.getAttribute('aria-labelledby') === selectedTab.id;
    if (isTarget) { panel.removeAttribute('hidden'); panel.tabIndex = 0; }
    else { panel.setAttribute('hidden', 'until-found'); panel.removeAttribute('tabindex'); }
  }
  selectedTab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  if (shouldFocus) selectedTab.focus();
}

function setupTabs() {
  const tabs = getTabs();
  if (!tabs.length) return;
  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(tab);
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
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
  if (state.terminalUnlocked && !items.includes('Терминал Мөрдөгч')) {
    items.push('Терминал Мөрдөгч');
  }
  list.innerHTML = items
    .map((b) => {
      const unlocked = b === 'Кибер Мөрдөгч' || b === 'Терминал Мөрдөгч';
      return `<li class="badge-item${unlocked ? ' badge-item--unlocked' : ''}">${ICONS.star}<span>${escapeHtml(b)}</span></li>`;
    })
    .join('');
}

function normalizeSocial(platform, raw) {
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
    return handle ? { name: 'Instagram', handle: `@${handle}`, url: `https://instagram.com/${encodeURIComponent(handle)}`, icon: ICONS.instagram, ext: true } : null;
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
    return handle ? { name: 'Telegram', handle: `@${handle}`, url: `https://t.me/${encodeURIComponent(handle)}`, icon: ICONS.telegram, ext: true } : null;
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
    return handle ? { name: 'GitHub', handle, url: `https://github.com/${encodeURIComponent(handle)}`, icon: ICONS.github, ext: true } : null;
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
    return handle ? { name: 'TryHackMe', handle, url: `https://tryhackme.com/p/${encodeURIComponent(handle)}`, icon: ICONS.shield, ext: true } : null;
  }
  return null;
}

async function updateBackFingerprint(url, code) {
  const el = document.getElementById('back-fp');
  if (!el) return;
  try {
    const hex = (await sha256Hex(`${url}|${code}`)).toUpperCase();
    el.textContent = `${hex.slice(0, 4)} ${hex.slice(4, 8)} •••• ${hex.slice(-8, -4)} ${hex.slice(-4)}`;
  } catch {
    el.textContent = `UIA-CCI-${code}`;
  }
}

function renderCadet(cadet, withIntro = false) {
  state.cadet = cadet;
  const info = state.data.classInfo;
  const code = getCadetCode(cadet);
  const nfcUrl = `${info.baseUrl.replace(/\/$/, '')}/${cadet.id}`;

  // Reset flip to front when switching cadets
  document.getElementById('card-flipper')?.classList.remove('is-flipped');

  document.title = `${code} — ${cadet.name} | ${info.program}`;
  document.getElementById('hud-level').textContent = getYearLevelLabel();
  document.getElementById('card-university').textContent = info.university;
  document.getElementById('card-school').textContent = `${info.school} • ${info.program}`;
  document.getElementById('card-code').textContent = code;
  document.getElementById('card-name').textContent = cadet.name;
  document.getElementById('card-role').textContent = cadet.role;
  document.getElementById('card-cohort').textContent = state.cohortCode;
  document.getElementById('card-track-short').textContent = cadet.track.split(' ')[0];
  document.getElementById('card-status').textContent = cadet.status;
  document.getElementById('card-motto').textContent = cadet.motto;

  // Back face QR + Fingerprint
  document.getElementById('back-code').textContent = code;
  const qrImg = document.getElementById('back-qr-img');
  if (qrImg) {
    qrImg.src = `assets/qr/${cadet.id}.svg`;
    qrImg.alt = `${code} байнгын QR код`;
  }
  updateBackFingerprint(nfcUrl, code);

  // Detail list (clean non-breaking formatting)
  document.getElementById('detail-program').textContent = info.program;
  document.getElementById('detail-year').textContent = `${state.cohortLabel} • ${state.yearNumber}-р\u00A0курс`;
  document.getElementById('detail-track').textContent = cadet.track;
  document.getElementById('detail-nfc-short').textContent = `uia-cci/${cadet.id}`;
  document.getElementById('detail-nfc-url').textContent = nfcUrl;
  document.getElementById('quick-heading').textContent = `${state.cohortLabel} — шуурхай холбоос`;

  // Lost & Found dialog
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

  const socialSection = document.getElementById('social-section');
  const socialWrap = document.getElementById('card-socials');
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

  if (withIntro) {
    playNfcIntro(() => {
      scrambleText(document.getElementById('card-code'), code, 380);
      scrambleText(document.getElementById('card-name'), cadet.name, 480);
    });
  }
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
        renderCadet(cadet, true);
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
  document.getElementById('save-vcard-btn')?.addEventListener('click', downloadCadetVcard);
  document.getElementById('cadet-search')?.addEventListener('input', (e) => renderDirectory(e.target.value));

  window.addEventListener('popstate', () => {
    const id = getCadetIdFromUrl();
    const cadet = id ? state.data.cadets.find((c) => c.id === id) : null;
    if (cadet) renderCadet(cadet, false);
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
  setupTiltAndFlip();
  setupTerminal();
  setupNavigation();
  startUbtClock();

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
    renderCadet(cadet, true);
  } else {
    showDirectory();
  }
}

init();
