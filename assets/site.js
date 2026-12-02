// Zoya Naushad Portfolio — Sky Cycle (Sunset/Sunrise, Clouds, Birds), Exploring Doll Guide, Drawer, Theme & Contact Us (v7)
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

function injectAtmosphereAndDoll() {
  const style = document.createElement('style');
  style.textContent = `
    /* Safe page transition on main/section only (never transform body, so fixed elements never break) */
    @keyframes fadeOnly { from { opacity: 0; } to { opacity: 1; } }
    body.fade-in { animation: fadeOnly .35s ease both; }
    body.fade-out { opacity: 0; transition: opacity .22s ease; }

    /* Automatic Sunset / Sunrise Sky Backdrop */
    @keyframes skyShift {
      0%,100% { background: radial-gradient(circle at 75% 18%, rgba(251,146,60,0.22), rgba(244,114,182,0.16) 45%, transparent 75%); }
      50%     { background: radial-gradient(circle at 28% 24%, rgba(253,186,116,0.28), rgba(168,85,247,0.18) 45%, transparent 75%); }
    }
    @keyframes sunArc {
      0%,100% { transform: translate3d(0, 0, 0) scale(1); background: radial-gradient(circle, #fde68a, #fb923c); box-shadow: 0 0 45px rgba(251,146,60,0.45); }
      50%     { transform: translate3d(-120px, -28px, 0) scale(1.08); background: radial-gradient(circle, #fef08a, #f472b6); box-shadow: 0 0 55px rgba(244,114,182,0.45); }
    }
    @keyframes cloudDriftA { 0% { transform: translate3d(-12%,0,0); } 100% { transform: translate3d(105vw,0,0); } }
    @keyframes cloudDriftB { 0% { transform: translate3d(105vw,0,0); } 100% { transform: translate3d(-25%,0,0); } }
    @keyframes birdFly { 0% { transform: translate3d(-10vw, 10px, 0); } 50% { transform: translate3d(48vw, -16px, 0); } 100% { transform: translate3d(108vw, 6px, 0); } }
    @keyframes wingFlap { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(0.45); } }

    .sky-stage { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; animation: skyShift 22s ease-in-out infinite; }
    .sky-sun { position: absolute; top: 76px; right: 14%; width: 64px; height: 64px; border-radius: 50%; opacity: .7; animation: sunArc 22s ease-in-out infinite; }
    .sky-cloud-1 { position: absolute; top: 92px; left: 0; opacity: .55; animation: cloudDriftA 44s linear infinite; }
    .sky-cloud-2 { position: absolute; top: 158px; left: 0; opacity: .42; animation: cloudDriftB 56s linear infinite; }
    .sky-birds { position: absolute; top: 108px; left: 0; opacity: .65; animation: birdFly 24s linear infinite; }
    .bird-wing { transform-origin: center; animation: wingFlap .55s ease-in-out infinite; }

    /* Interactive Exploring Doll (weaves behind cards z-index:5 and around content) */
    @keyframes dollExplore {
      0%   { transform: translate3d(12px, 0, 0); }
      25%  { transform: translate3d(34vw, -8px, 0); }
      50%  { transform: translate3d(68vw, 0, 0); }
      75%  { transform: translate3d(32vw, -6px, 0); }
      100% { transform: translate3d(12px, 0, 0); }
    }
    @keyframes armWave { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-30deg); } }
    @keyframes legStepA { 0%,100% { transform: rotate(-12deg); } 50% { transform: rotate(12deg); } }
    @keyframes legStepB { 0%,100% { transform: rotate(12deg); } 50% { transform: rotate(-12deg); } }

    .doll-explorer { position: fixed; left: 0; bottom: 14px; z-index: 5; cursor: pointer; will-change: transform; animation: dollExplore 22s ease-in-out infinite; }
    .doll-arm { transform-origin: 48px 46px; animation: armWave .85s ease-in-out infinite; }
    .doll-leg-a { transform-origin: 31px 74px; animation: legStepA .65s ease-in-out infinite; }
    .doll-leg-b { transform-origin: 41px 74px; animation: legStepB .65s ease-in-out infinite; }
    .doll-bubble { position: absolute; top: -26px; left: 34px; background: #fff; color: #be185d; border: 1.5px solid #fbcfe8; border-radius: 999px; padding: 3px 10px; font-size: 11px; font-weight: 800; box-shadow: 0 4px 12px rgba(0,0,0,.12); white-space: nowrap; }
    html.dark .doll-bubble { background: #2a1038; color: #fbcfe8; border-color: #831843; }
    @media(max-width:640px) { .sky-sun { width: 46px; height: 46px; right: 10%; } .doll-explorer { bottom: 8px; } }
    @media (prefers-reduced-motion: reduce) {
      .sky-sun, .sky-cloud-1, .sky-cloud-2, .sky-birds, .bird-wing, .doll-explorer, .doll-arm, .doll-leg-a, .doll-leg-b { animation: none !important; }
      body.fade-in, body.fade-out { animation: none !important; transition: none !important; opacity: 1 !important; }
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add('fade-in');

  // Atmospheric Sky Layer (Sun, Clouds, Flying Birds)
  const sky = document.createElement('div');
  sky.className = 'sky-stage';
  sky.innerHTML = `
    <div class="sky-sun"></div>
    <svg class="sky-cloud-1" width="150" height="58" viewBox="0 0 150 58" fill="none">
      <path d="M26 48 H124 C136 48 144 40 144 30 C144 21 136 14 126 14 C122 5 112 0 100 0 C87 0 76 7 72 17 C67 13 60 11 53 11 C40 11 29 20 28 32 C18 33 12 39 12 46 C12 47 18 48 26 48 Z" fill="white" fill-opacity="0.72"/>
    </svg>
    <svg class="sky-cloud-2" width="120" height="48" viewBox="0 0 150 58" fill="none">
      <path d="M26 48 H124 C136 48 144 40 144 30 C144 21 136 14 126 14 C122 5 112 0 100 0 C87 0 76 7 72 17 C67 13 60 11 53 11 C40 11 29 20 28 32 C18 33 12 39 12 46 C12 47 18 48 26 48 Z" fill="white" fill-opacity="0.58"/>
    </svg>
    <svg class="sky-birds" width="90" height="40" viewBox="0 0 90 40" fill="none">
      <g class="bird-wing"><path d="M6 20 Q12 10 18 18 Q24 10 30 20" stroke="#9d174d" stroke-width="2" stroke-linecap="round"/></g>
      <g class="bird-wing" style="animation-delay:.18s;"><path d="M36 12 Q41 4 46 10 Q51 4 56 12" stroke="#7e22ce" stroke-width="1.8" stroke-linecap="round"/></g>
      <g class="bird-wing" style="animation-delay:.32s;"><path d="M58 24 Q63 16 68 22 Q73 16 78 24" stroke="#be185d" stroke-width="1.6" stroke-linecap="round"/></g>
    </svg>
  `;
  document.body.prepend(sky);

  // Smooth Page-Exit on internal .html navigation
  document.querySelectorAll('a[href$=".html"]').forEach((a) => {
    if (a.target === '_blank') return;
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();
      playTone(580, 0.05);
      document.body.classList.add('fade-out');
      setTimeout(() => { window.location.href = href; }, 210);
    });
  });

  // Cute Exploring Doll Guide
  const greetings = {
    'projects.html': 'See My Work!',
    'insights.html': 'Business Tips!',
    'about.html': 'My Journey!',
  };
  const pageName = window.location.pathname.split('/').pop() || 'index.html';
  const msg = greetings[pageName] || 'Hi! I’m Zoya!';

  const guide = document.createElement('div');
  guide.className = 'doll-explorer';
  guide.title = 'Tap me!';
  guide.onclick = () => openModal('Hi, I’m Zoya!', 'Welcome to my interactive portfolio! Scroll down or use the menu to explore my live dashboards, business insights, and resume.');
  guide.innerHTML = `
    <div class="doll-bubble">${msg}</div>
    <svg width="64" height="84" viewBox="0 0 72 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="36" cy="24" rx="16" ry="17" fill="#2d1b2e"/>
      <path d="M24 44 L48 44 L53 74 L19 74 Z" fill="#ec4899"/>
      <path d="M24 44 L48 44 L46 53 L26 53 Z" fill="#be185d"/>
      <g class="doll-leg-a"><rect x="28" y="72" width="5" height="16" rx="2.5" fill="#fbd3b6"/><ellipse cx="30" cy="89" rx="4.5" ry="2.5" fill="#831843"/></g>
      <g class="doll-leg-b"><rect x="39" y="72" width="5" height="16" rx="2.5" fill="#fbd3b6"/><ellipse cx="42" cy="89" rx="4.5" ry="2.5" fill="#831843"/></g>
      <rect x="19" y="45" width="5" height="16" rx="2.5" transform="rotate(14 21 45)" fill="#fbd3b6"/>
      <g class="doll-arm">
        <rect x="47" y="31" width="5" height="17" rx="2.5" transform="rotate(28 48 46)" fill="#fbd3b6"/>
        <circle cx="55" cy="31" r="3.2" fill="#fbd3b6"/>
      </g>
      <circle cx="36" cy="25" r="12" fill="#fbd3b6"/>
      <path d="M24 23 C25 13, 47 13, 48 23 C43 18, 29 18, 24 23 Z" fill="#2d1b2e"/>
      <circle cx="31.5" cy="25" r="1.6" fill="#1e1028"/><circle cx="40.5" cy="25" r="1.6" fill="#1e1028"/>
      <circle cx="29" cy="28" r="2" fill="#fda4af" opacity=".65"/><circle cx="43" cy="28" r="2" fill="#fda4af" opacity=".65"/>
      <path d="M32.5 29.5 Q36 33 39.5 29.5" stroke="#9d174d" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    </svg>
  `;
  document.body.appendChild(guide);
}

function openResumeModal() {
  playTone(640);
  openModal(
    'Download Zoya Naushad Resume',
    `<p class="text-sm text-slate-600 dark:text-slate-300 mb-4">Choose your preferred format — both PDF and Word (.docx) share the exact same layout and styling.</p>
     <div class="flex flex-col gap-3">
       <a href="./assets/Zoya_Naushad_Resume.pdf?v=20261202b" target="_blank" onclick="playTone(720);closeModal();" class="flex items-center justify-between px-5 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-purple-600 text-white font-bold text-sm shadow-lg hover:opacity-95 transition">
         <span>View / Download PDF Resume</span><span>PDF →</span>
       </a>
       <a href="./assets/Zoya_Naushad_Resume.docx?v=20261202b" download="Zoya_Naushad_Resume.docx" onclick="playTone(720);closeModal();" class="flex items-center justify-between px-5 py-3.5 rounded-2xl bg-rose-50 dark:bg-white/10 border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-200 font-bold text-sm hover:bg-rose-100 dark:hover:bg-white/15 transition">
         <span>Download Editable Word Resume</span><span>DOCX ↓</span>
       </a>
     </div>`
  );
}

document.addEventListener('DOMContentLoaded', () => {
  syncControls();
  injectAtmosphereAndDoll();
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
