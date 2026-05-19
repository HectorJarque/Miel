  // NAV SCROLL
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

  // THEME TOGGLE
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
});

  // MENU TABS
  function switchTab(e, tabId) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  e.target.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

  // SCROLL REVEAL
  const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // RESERVA SUBMIT
  function submitReserva() {
  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  if (!nombre || !email) {
  alert('Por favor, rellena nombre y email.');
  return;
}
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('nombre').value = '';
  document.getElementById('email').value = '';
  document.getElementById('notas').value = '';
}

  // CLOSE MODAL ON OUTSIDE CLICK
  document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) this.classList.remove('open');
});

  // SET MIN DATE
  const dateInput = document.getElementById('fecha');
  if (dateInput) {
  const today = new Date();
  today.setDate(today.getDate() + 1);
  dateInput.min = today.toISOString().split('T')[0];
}
