// Zoya Naushad Portfolio — Fluid Animations, Left Drawer, Sunset/Sound Icons & Contact Us (v5)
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

document.addEventListener('DOMContentLoaded', () => {
  syncControls();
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
