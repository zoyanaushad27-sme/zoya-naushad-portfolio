// Zoya Naushad Portfolio — Left Mobile Drawer, Sunset/Moon Theme Icon, Working Contact Us FAB & Scroll Reveal
const SUNSET_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>';
const MOON_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z"/></svg>';

function syncThemeIcon() {
  if (localStorage.getItem('zoya_theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.innerHTML = document.documentElement.classList.contains('dark') ? SUNSET_ICON : MOON_ICON;
  }
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('zoya_theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('themeToggle');
  if (btn) btn.innerHTML = isDark ? SUNSET_ICON : MOON_ICON;
}

function openLeftDrawer() {
  const drawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (!drawer || !overlay) return;
  overlay.style.display = 'block';
  requestAnimationFrame(() => {
    drawer.style.transform = 'translateX(0)';
  });
}

function closeLeftDrawer() {
  const drawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (!drawer || !overlay) return;
  drawer.style.transform = 'translateX(-100%)';
  setTimeout(() => { overlay.style.display = 'none'; }, 240);
}

function toggleContactMenu() {
  const menu = document.getElementById('contactMenu');
  if (!menu) return;
  const isOpen = menu.getAttribute('data-open') === 'true';
  if (isOpen) {
    menu.style.display = 'none';
    menu.setAttribute('data-open', 'false');
  } else {
    menu.style.display = 'flex';
    menu.setAttribute('data-open', 'true');
  }
}

function openModal(title, html) {
  const bg = document.getElementById('modalBg');
  if (!bg) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  bg.style.display = 'flex';
}

function closeModal() {
  const bg = document.getElementById('modalBg');
  if (bg) bg.style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
  syncThemeIcon();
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
