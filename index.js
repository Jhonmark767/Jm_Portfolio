// ==========================================================
// Mobile nav toggle
// ==========================================================
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

function closeNav(){
  mainNav.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeNav);
});

// Close mobile nav on escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNav();
});

// ==========================================================
// Active nav link on scroll
// ==========================================================
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(section => navObserver.observe(section));

// ==========================================================
// Scroll reveal for sections
// ==========================================================
const revealTargets = document.querySelectorAll(
  '.section-inner > *, .project-card, .timeline-item'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

// ==========================================================
// Animated stat counters
// ==========================================================
const statNums = document.querySelectorAll('.stat-num');

function animateCount(el){
  const target = parseInt(el.getAttribute('data-count'), 10) || 0;
  const duration = 1200;
  const start = performance.now();

  function step(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));

// ==========================================================
// Typed cursor blink is pure CSS; here we just remove it
// if reduced motion is preferred (handled in CSS already).
// ==========================================================

// ==========================================================
// Skill node detail toast
// ==========================================================
const nodes = document.querySelectorAll('.node');
const toast = document.getElementById('node-toast');
let toastTimer = null;

nodes.forEach(node => {
  node.addEventListener('click', () => {
    const detail = node.getAttribute('data-skill');
    toast.textContent = detail;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  });
});

// ==========================================================
// Contact form validation (client-side only, no backend)
// ==========================================================
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

function setError(fieldId, message){
  const errorEl = document.getElementById(`err-${fieldId}`);
  const row = document.getElementById(fieldId).closest('.form-row');
  errorEl.textContent = message;
  row.classList.toggle('error', Boolean(message));
}

function isValidEmail(value){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = '';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  let valid = true;

  if (!name){
    setError('name', 'Please enter your name.');
    valid = false;
  } else {
    setError('name', '');
  }

  if (!email){
    setError('email', 'Please enter your email.');
    valid = false;
  } else if (!isValidEmail(email)){
    setError('email', 'Please enter a valid email address.');
    valid = false;
  } else {
    setError('email', '');
  }

  if (!message){
    setError('message', 'Please add a short message.');
    valid = false;
  } else {
    setError('message', '');
  }

  if (!valid) return;

  // No backend wired up — this just confirms locally.
  // Replace with a fetch() call to your form endpoint / API.
  status.textContent = `Thanks, ${name} — your message is ready to send. Wire this form up to your backend or a service like Formspree to deliver it.`;
  form.reset();
});

// ==========================================================
// Back-to-top button
// ==========================================================
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 600);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================================
// Footer year + title block date
// ==========================================================
const yearEl = document.getElementById('year');
const tbDate = document.getElementById('tb-date');
const now = new Date();
yearEl.textContent = now.getFullYear();
tbDate.textContent = now.toLocaleDateString('en-US', {
  year: 'numeric', month: '2-digit', day: '2-digit'
});