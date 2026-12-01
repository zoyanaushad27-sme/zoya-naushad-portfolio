// Zoya Naushad Portfolio — Page Transitions, Cute Walking/Waving Girl Guide, Left Drawer, Theme & Contact Us (v6)
let soundOn = localStorage.getItem('zoya_sound') !== 'off';
let audioCtx = null;

const SUNSET_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>';
const MOON_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z"/></svg>';
const VOL_ON_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const VOL_OFF_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

function playTone(freq = 560, dur = 0.06, type = 'sine') {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.04, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function syncControls() {
  if (localStorage.getItem('zoya_theme') === 'dark') document.documentElement.classList.add('dark');
  const tBtn = document.getElementById('themeToggle');
  if (tBtn) tBtn.innerHTML = document.documentElement.classList.contains('dark') ? SUNSET_SVG : MOON_SVG;
  const sBtn = document.getElementById('soundToggle');
  if (sBtn) sBtn.innerHTML = soundOn ? VOL_ON_SVG : VOL_OFF_SVG;
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('zoya_theme', isDark ? 'dark' : 'light');
  const tBtn = document.getElementById('themeToggle');
  if (tBtn) tBtn.innerHTML = isDark ? SUNSET_SVG : MOON_SVG;
  playTone(480, 0.06, 'triangle');
}

function toggleSound() {
  soundOn = !soundOn;
  localStorage.setItem('zoya_sound', soundOn ? 'on' : 'off');
  const sBtn = document.getElementById('soundToggle');
  if (sBtn) sBtn.innerHTML = soundOn ? VOL_ON_SVG : VOL_OFF_SVG;
  if (soundOn) playTone(660, 0.08, 'triangle');
}

function openLeftDrawer() {
  const drawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (!drawer || !overlay) return;
  overlay.style.display = 'block';
  requestAnimationFrame(() => { drawer.style.transform = 'translate3d(0,0,0)'; });
  playTone(520, 0.05);
}

function closeLeftDrawer() {
  const drawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (!drawer || !overlay) return;
  drawer.style.transform = 'translate3d(-100%,0,0)';
  setTimeout(() => { overlay.style.display = 'none'; }, 260);
}

function toggleContactMenu() {
  const menu = document.getElementById('contactMenu');
  if (!menu) return;
  const isOpen = menu.getAttribute('data-open') === 'true';
  if (isOpen) {
    menu.style.opacity = '0';
    menu.style.transform = 'translate3d(0,12px,0) scale(0.95)';
    menu.style.pointerEvents = 'none';
    menu.setAttribute('data-open', 'false');
    playTone(440, 0.05, 'triangle');
  } else {
    menu.style.opacity = '1';
    menu.style.transform = 'translate3d(0,0,0) scale(1)';
    menu.style.pointerEvents = 'auto';
    menu.setAttribute('data-open', 'true');
    playTone(620, 0.06, 'triangle');
  }
}

function openModal(title, html) {
  const bg = document.getElementById('modalBg');
  if (!bg) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  bg.style.display = 'flex';
  playTone(640, 0.06);
}

function closeModal() {
  const bg = document.getElementById('modalBg');
  if (bg) bg.style.display = 'none';
}

function injectPageTransitionsAndGuide() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pageIn { from { opacity: 0; transform: translateY(10px) scale(.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
    body.page-enter { animation: pageIn .42s cubic-bezier(.22,1,.36,1) both; }
    body.page-exit { opacity: 0; transform: scale(.985); transition: opacity .22s ease, transform .22s ease; }
    @keyframes girlWalk {
      0%   { transform: translate3d(-10px, 0, 0); }
      45%  { transform: translate3d(110px, -3px, 0); }
      50%  { transform: translate3d(110px, 0, 0); }
      95%  { transform: translate3d(-10px, -3px, 0); }
      100% { transform: translate3d(-10px, 0, 0); }
    }
    @keyframes armWave { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
    @keyframes legStepA { 0%,100% { transform: rotate(-10deg); } 50% { transform: rotate(12deg); } }
    @keyframes legStepB { 0%,100% { transform: rotate(12deg); } 50% { transform: rotate(-10deg); } }
    .girl-guide-wrap { position: fixed; left: 14px; bottom: 14px; z-index: 45; pointer-events: auto; cursor: pointer; animation: girlWalk 11s ease-in-out infinite; }
    .girl-arm { transform-origin: 48px 46px; animation: armWave .9s ease-in-out infinite; }
    .girl-leg-a { transform-origin: 31px 74px; animation: legStepA .7s ease-in-out infinite; }
    .girl-leg-b { transform-origin: 41px 74px; animation: legStepB .7s ease-in-out infinite; }
    .girl-bubble { position: absolute; top: -28px; left: 36px; background: #fff; color: #be185d; border: 1.5px solid #fbcfe8; border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 800; box-shadow: 0 4px 12px rgba(0,0,0,.12); white-space: nowrap; }
    html.dark .girl-bubble { background: #2a1038; color: #fbcfe8; border-color: #831843; }
    @media(max-width:640px) { .girl-guide-wrap { transform: scale(.86); left: 6px; bottom: 10px; } }
  `;
  document.head.appendChild(style);
  document.body.classList.add('page-enter');

  // Intercept internal .html links for smooth page exit animation
  document.querySelectorAll('a[href$=".html"]').forEach((a) => {
    if (a.target === '_blank') return;
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();
      playTone(580, 0.05);
      document.body.classList.add('page-exit');
      setTimeout(() => { window.location.href = href; }, 210);
    });
  });

  // Cute Waving & Walking Girl Guide
  const greetings = {
    'projects.html': 'My Projects!',
    'insights.html': 'Key Insights!',
    'about.html': 'My Story!',
  };
  const pageName = window.location.pathname.split('/').pop() || 'index.html';
  const msg = greetings[pageName] || 'Hi! Explore!';

  const guide = document.createElement('div');
  guide.className = 'girl-guide-wrap';
  guide.title = 'Hi! Tap me for a quick guide';
  guide.onclick = () => openModal('Hi, I’m Zoya!', 'Welcome to my interactive portfolio! Use the top navigation (or left menu on mobile) to explore my live dashboards, business insights, and resume.');
  guide.innerHTML = `
    <div class="girl-bubble">${msg}</div>
    <svg width="68" height="88" viewBox="0 0 72 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Hair back -->
      <ellipse cx="36" cy="24" rx="16" ry="17" fill="#2d1b2e"/>
      <!-- Dress -->
      <path d="M24 44 L48 44 L53 74 L19 74 Z" fill="#ec4899"/>
      <path d="M24 44 L48 44 L46 53 L26 53 Z" fill="#be185d"/>
      <!-- Legs -->
      <g class="girl-leg-a"><rect x="28" y="72" width="5" height="16" rx="2.5" fill="#fbd3b6"/><ellipse cx="30" cy="89" rx="4.5" ry="2.5" fill="#831843"/></g>
      <g class="girl-leg-b"><rect x="39" y="72" width="5" height="16" rx="2.5" fill="#fbd3b6"/><ellipse cx="42" cy="89" rx="4.5" ry="2.5" fill="#831843"/></g>
      <!-- Left Arm -->
      <rect x="19" y="45" width="5" height="16" rx="2.5" transform="rotate(14 21 45)" fill="#fbd3b6"/>
      <!-- Waving Right Arm -->
      <g class="girl-arm">
        <rect x="47" y="31" width="5" height="17" rx="2.5" transform="rotate(28 48 46)" fill="#fbd3b6"/>
        <circle cx="55" cy="31" r="3.2" fill="#fbd3b6"/>
      </g>
      <!-- Face -->
      <circle cx="36" cy="25" r="12" fill="#fbd3b6"/>
      <!-- Hair bangs -->
      <path d="M24 23 C25 13, 47 13, 48 23 C43 18, 29 18, 24 23 Z" fill="#2d1b2e"/>
      <!-- Eyes & Smile -->
      <circle cx="31.5" cy="25" r="1.6" fill="#1e1028"/>
      <circle cx="40.5" cy="25" r="1.6" fill="#1e1028"/>
      <circle cx="29" cy="28" r="2" fill="#fda4af" opacity=".65"/>
      <circle cx="43" cy="28" r="2" fill="#fda4af" opacity=".65"/>
      <path d="M32.5 29.5 Q36 33 39.5 29.5" stroke="#9d174d" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    </svg>
  `;
  document.body.appendChild(guide);
}

document.addEventListener('DOMContentLoaded', () => {
  syncControls();
  injectPageTransitionsAndGuide();
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('opacity-100', 'translate-y-0');
        e.target.classList.remove('opacity-0', 'translate-y-6');
      }
    });
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
});
