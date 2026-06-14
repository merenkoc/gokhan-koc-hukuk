/* ============================================
   GÖKHAN & KOÇ HUKUK — main.js
   ============================================ */

'use strict';

/* ---- Page Loader ---- */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 400);
    }, 800);
  }
});

/* ---- Sticky Header + Top Bar ---- */
const header = document.getElementById('site-header');
const topBar = document.getElementById('top-bar');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (header) header.classList.toggle('scrolled', scrolled > 80);
  if (topBar) topBar.style.transform = scrolled > 80 ? 'translateY(-100%)' : 'translateY(0)';
}, { passive: true });

/* ---- Hamburger Mobile Nav ---- */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ---- Hero Slider ---- */
(function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const counter = document.getElementById('slide-counter');
  if (!slides.length) return;

  let current = 0;
  let interval;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
    if (counter) counter.textContent = `0${current + 1} / 0${slides.length}`;
  }

  function start() { interval = setInterval(() => goTo(current + 1), 5000); }
  function stop() { clearInterval(interval); }

  dots.forEach((dot, i) => dot.addEventListener('click', () => { stop(); goTo(i); start(); }));

  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { stop(); goTo(current - 1); start(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { stop(); goTo(current + 1); start(); });

  start();
})();

/* ---- Services Accordion (hizmetlerimiz.html) ---- */
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ---- Team Filter (ekibimiz.html) ---- */
const filterBtns = document.querySelectorAll('.team-filter-btn');
const teamCards = document.querySelectorAll('.team-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    teamCards.forEach(card => {
      const show = filter === 'all' || card.dataset.role === filter;
      card.style.opacity = show ? '1' : '0';
      card.style.transform = show ? 'translateY(0)' : 'translateY(10px)';
      card.style.pointerEvents = show ? 'auto' : 'none';
      card.style.position = show ? '' : 'absolute';
      card.style.visibility = show ? 'visible' : 'hidden';
      card.classList.toggle('hidden', !show);
    });
  });
});

/* ---- Staff Horizontal Scroll ---- */
const staffTrack = document.getElementById('staff-preview');
const staffLeft = document.querySelector('.staff-prev');
const staffRight = document.querySelector('.staff-next');
if (staffTrack && staffLeft && staffRight) {
  staffLeft.addEventListener('click', () => staffTrack.scrollBy({ left: -280, behavior: 'smooth' }));
  staffRight.addEventListener('click', () => staffTrack.scrollBy({ left: 280, behavior: 'smooth' }));
}

/* ---- Contact Form Validation ---- */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'name', min: 2, msg: 'Ad soyad en az 2 karakter olmalıdır.' },
      { id: 'phone', pattern: /^[0-9+\s]{10,15}$/, msg: 'Geçerli bir telefon numarası giriniz.' },
      { id: 'email', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'Geçerli bir e-posta adresi giriniz.' },
    ];

    fields.forEach(({ id, min, pattern, msg }) => {
      const input = document.getElementById(id);
      const error = document.getElementById(`${id}-error`);
      if (!input) return;
      const val = input.value.trim();
      let ok = true;
      if (min && val.length < min) ok = false;
      if (pattern && !pattern.test(val)) ok = false;
      if (error) error.textContent = ok ? '' : msg;
      if (!ok) valid = false;
    });

    const kvkkCheck = document.getElementById('kvkk-check');
    const kvkkError = document.getElementById('kvkk-error');
    if (kvkkCheck && !kvkkCheck.checked) {
      if (kvkkError) kvkkError.textContent = 'KVKK onayı gereklidir.';
      valid = false;
    } else if (kvkkError) { kvkkError.textContent = ''; }

    if (!valid) return;

    const btn = form.querySelector('.form-submit');
    const btnText = btn.querySelector('.btn-text');
    const btnSuccess = btn.querySelector('.btn-success');
    btn.disabled = true;
    if (btnText) btnText.hidden = true;
    if (btnSuccess) btnSuccess.hidden = false;
    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      if (btnText) btnText.hidden = false;
      if (btnSuccess) btnSuccess.hidden = true;
    }, 4000);
  });
}

/* ---- KVKK Bar ---- */
const kvkkBar = document.getElementById('kvkk-bar');
const kvkkClose = document.getElementById('kvkk-close');
if (kvkkBar && !localStorage.getItem('gkh_kvkk')) {
  kvkkBar.classList.remove('hidden');
}
if (kvkkClose) {
  kvkkClose.addEventListener('click', () => {
    kvkkBar.classList.add('hidden');
    localStorage.setItem('gkh_kvkk', '1');
  });
}

/* ---- Smooth Scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    }
  });
});
