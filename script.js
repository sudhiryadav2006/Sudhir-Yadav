/* ═══════════════════════════════════════════════════
   SUDHIR KUMAR YADAV — PORTFOLIO JAVASCRIPT
═══════════════════════════════════════════════════ */

'use strict';

/* ─── 1. LOADER ─── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 2200);
  document.body.style.overflow = 'hidden';
});

/* ─── 2. AOS INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 750,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });
});

/* ─── 3. THEME TOGGLE ─── */
const html       = document.documentElement;
const themeBtn   = document.getElementById('themeToggle');
const themeIcon  = document.getElementById('themeIcon');
const THEME_KEY  = 'sky-portfolio-theme';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// Load saved preference
applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

themeBtn && themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ─── 4. STICKY NAVBAR ─── */
const nav = document.getElementById('mainNav');
const handleScroll = () => {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 50);
  // Back to top
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);
  // Active nav link
  updateActiveNavLink();
};
window.addEventListener('scroll', handleScroll, { passive: true });

/* ─── 5. ACTIVE NAV LINK ON SCROLL ─── */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(s => {
    const top = s.offsetTop - 90;
    if (window.scrollY >= top) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

/* ─── 6. TYPING ANIMATION ─── */
const typingEl = document.getElementById('typingText');
const roles    = [
  'Data Analyst',
  'B.Sc. IT Student',
  'Python Developer',
  'Dashboard Creator',
  'Web Developer',
];
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;
const TYPING_SPEED  = 100;
const DELETING_SPEED = 55;
const PAUSE          = 2200;

function typeEffect() {
  if (!typingEl) return;
  const currentRole = roles[roleIdx];
  if (!isDeleting) {
    typingEl.textContent = currentRole.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, PAUSE);
      return;
    }
  } else {
    typingEl.textContent = currentRole.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? DELETING_SPEED : TYPING_SPEED);
}
setTimeout(typeEffect, 800);

/* ─── 7. ANIMATED SKILL BARS ─── */
function animateSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(fill => {
    const target = fill.getAttribute('data-width');
    fill.style.width = target + '%';
  });
}

// Trigger when skills section is visible
const skillsSection = document.getElementById('skills');
if (skillsSection) {
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBars();
        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  skillsObserver.observe(skillsSection);
}

/* ─── 8. COUNTER ANIMATION ─── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

const statsSection = document.getElementById('stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-number').forEach(animateCounter);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  statsObserver.observe(statsSection);
}

/* ─── 9. PROJECT FILTER ─── */
const filterBtns    = document.querySelectorAll('.filter-btn');
const projectItems  = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projectItems.forEach(item => {
      const cats = item.getAttribute('data-category') || '';
      const show = filter === 'all' || cats.split(' ').includes(filter);
      if (show) {
        item.classList.remove('hidden');
        item.style.display = '';
      } else {
        item.classList.add('hidden');
        setTimeout(() => {
          if (item.classList.contains('hidden')) item.style.display = 'none';
        }, 400);
      }
    });
  });
});

/* ─── 10. CONTACT FORM ─── */
const contactForm = document.getElementById('contactForm');
const formMsg     = document.getElementById('formMsg');
const submitBtn   = document.getElementById('submitBtn');

function showMessage(text, type) {
  if (!formMsg) return;
  formMsg.textContent = text;
  formMsg.className = 'form-message ' + type;
  formMsg.classList.remove('d-none');
  setTimeout(() => formMsg.classList.add('d-none'), 5000);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('contactName').value.trim();
  const email   = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || name.length < 2)       { showMessage('Please enter your full name.', 'error'); return; }
  if (!validateEmail(email))           { showMessage('Please enter a valid email address.', 'error'); return; }
  if (!subject || subject.length < 3) { showMessage('Please enter a subject.', 'error'); return; }
  if (!message || message.length < 10){ showMessage('Message must be at least 10 characters.', 'error'); return; }

  // Show loading
  submitBtn.querySelector('.btn-text').classList.add('d-none');
  submitBtn.querySelector('.btn-loading').classList.remove('d-none');
  submitBtn.disabled = true;

  // Simulate async send
  setTimeout(() => {
    submitBtn.querySelector('.btn-text').classList.remove('d-none');
    submitBtn.querySelector('.btn-loading').classList.add('d-none');
    submitBtn.disabled = false;
    contactForm.reset();
    showMessage('🎉 Message sent successfully! I\'ll get back to you soon.', 'success');
  }, 1800);
});

/* ─── 11. BACK TO TOP ─── */
const backBtn = document.getElementById('backToTop');
backBtn && backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── 12. SMOOTH NAV LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();
    targetEl.scrollIntoView({ behavior: 'smooth' });
    // Close mobile navbar
    const collapse = document.getElementById('navbarNav');
    if (collapse && collapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapse);
      bsCollapse.hide();
    }
  });
});

/* ─── 13. NAVBAR MOBILE TOGGLER ─── */
const toggler = document.querySelector('.navbar-toggler');
const navCollapse = document.getElementById('navbarNav');
if (toggler && navCollapse) {
  navCollapse.addEventListener('show.bs.collapse', () => {
    toggler.querySelectorAll('span').forEach((s, i) => {
      if (i === 0) s.style.transform = 'rotate(45deg) translate(5px,5px)';
      if (i === 1) s.style.opacity = '0';
      if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px,-5px)';
    });
  });
  navCollapse.addEventListener('hide.bs.collapse', () => {
    toggler.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
}

/* ─── 14. FLOATING BADGE INIT ─── */
// Ensure float badges are visible on desktop
window.addEventListener('resize', () => {
  const badges = document.querySelectorAll('.hero-badge-float');
  if (window.innerWidth < 576) {
    badges.forEach(b => b.style.display = 'none');
  } else {
    badges.forEach(b => b.style.display = '');
  }
});

/* ─── 15. CURSOR GLOW EFFECT (desktop) ─── */
if (window.innerWidth > 1024) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;pointer-events:none;z-index:9998;
    width:300px;height:300px;border-radius:50%;
    background:radial-gradient(circle,rgba(79,142,247,0.06),transparent 70%);
    transform:translate(-50%,-50%);transition:left .1s,top .1s;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* ─── 16. CONSOLE EASTER EGG ─── */
console.log(
  '%c  Sudhir Kumar Yadav  ',
  'background: linear-gradient(135deg,#4f8ef7,#7c3aed);color:#fff;font-size:16px;font-family:monospace;padding:8px 16px;border-radius:8px;font-weight:bold;'
);
console.log(
  '%cData Analyst | B.Sc. IT Student\nsudheerkumaryadav7081@gmail.com | +91 7081949306',
  'color:#4f8ef7;font-family:monospace;font-size:11px;padding:4px;'
);
