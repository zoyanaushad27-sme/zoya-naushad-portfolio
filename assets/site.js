// Shared UI, Dark Mode, Sound Effects, Scroll Reveal & Pop-up Modals — Zoya Naushad Portfolio
let soundOn = localStorage.getItem('zoya_sound') !== 'off';
let audioCtx = null;

function playTone(freq = 560, dur = 0.055) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.035, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function syncControls() {
  if (localStorage.getItem('zoya_theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
  const tBtn = document.getElementById('themeToggle');
  if (tBtn) tBtn.textContent = document.documentElement.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
  const sBtn = document.getElementById('soundToggle');
  if (sBtn) sBtn.textContent = soundOn ? 'Sound: ON' : 'Sound: OFF';
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('zoya_theme', isDark ? 'dark' : 'light');
  document.getElementById('themeToggle').textContent = isDark ? 'Light Mode' : 'Dark Mode';
  playTone(480, 0.05);
}

function toggleSound() {
  soundOn = !soundOn;
  localStorage.setItem('zoya_sound', soundOn ? 'on' : 'off');
  document.getElementById('soundToggle').textContent = soundOn ? 'Sound: ON' : 'Sound: OFF';
  if (soundOn) playTone(660, 0.07);
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('hidden');
}

function openModal(title, html) {
  const bg = document.getElementById('modalBg');
  if (!bg) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  bg.classList.remove('hidden');
  bg.classList.add('flex');
  playTone(640, 0.06);
}

function closeModal() {
  const bg = document.getElementById('modalBg');
  if (!bg) return;
  bg.classList.add('hidden');
  bg.classList.remove('flex');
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
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
});
