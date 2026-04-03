/* =====================================================
   ZAHID HASSAN TUSHAR — main.js
   ===================================================== */

// ── NAV scroll effect ──────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(8,9,13,0.97)'
    : 'rgba(8,9,13,0.85)';
});

// ── Mobile nav toggle ──────────────────────────────
const toggle = document.querySelector('.nav-toggle');
const links  = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// ── Scroll reveal ─────────────────────────────────
const revealEls = () => {
  document.querySelectorAll(
    '.research-card, .pub-item, .teaching-block, .edu-item, ' +
    '.poster-list li, .contact-card, .skills-row'
  ).forEach(el => el.classList.add('reveal'));
};
revealEls();

const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Publication filter ────────────────────────────
document.querySelectorAll('.pf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.pub-item').forEach(item => {
      const show = filter === 'all' || item.dataset.type === filter;
      item.style.display = show ? 'grid' : 'none';
    });
  });
});

// ── Hero particle dots ────────────────────────────
const particleContainer = document.getElementById('particles');
if (particleContainer) {
  const count = 28;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 3 + 1;
    dot.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:rgba(79,195,247,${Math.random() * 0.5 + 0.1});
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      animation: float ${4 + Math.random() * 8}s ease-in-out ${Math.random() * 4}s infinite;
    `;
    particleContainer.appendChild(dot);
  }
  particleContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
}

// ── Active nav link highlight on scroll ───────────
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--accent)'
      : '';
  });
}, { passive: true });
