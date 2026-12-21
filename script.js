// Ahmad Hassan — portfolio site interactions (v3)
// Plain vanilla JS, no libraries. Subtle reveals only.

'use strict';

// Mobile nav
var navToggle = document.querySelector('.nav-toggle');
var navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Active nav link on scroll
var sections = document.querySelectorAll('section[id], header[id]');
var navAnchors = document.querySelectorAll('.nav-links a');
function setActiveNav() {
  var pos = window.scrollY + 120;
  var current = 'home';
  sections.forEach(function (s) {
    if (s.offsetTop <= pos) current = s.id;
  });
  navAnchors.forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

// Reveal on scroll (fades in once; disabled under reduced motion via CSS)
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('visible'); });
}

// Portfolio: filters + "show all"
var grid = document.querySelector('.portfolio-grid');
var filterBtns = document.querySelectorAll('.filter-btn');
var workCards = document.querySelectorAll('.work-card');
var showAllBtn = document.getElementById('show-all-btn');

function applyFilter(f) {
  var shown = 0;
  workCards.forEach(function (card) {
    var match = f === 'all' || card.getAttribute('data-category') === f;
    card.classList.toggle('hidden', !match);
    if (match) shown++;
  });
  // When a specific filter is active, all matches are visible; the
  // "show all" control only applies to the unfiltered view.
  if (showAllBtn) {
    showAllBtn.style.display = f === 'all' ? '' : 'none';
  }
  return shown;
}

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    applyFilter(btn.getAttribute('data-filter'));
  });
});

if (showAllBtn && grid) {
  showAllBtn.addEventListener('click', function () {
    var expanded = grid.classList.toggle('show-all');
    showAllBtn.textContent = expanded ? 'Show fewer projects' : 'Show all 13 projects';
    showAllBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    if (!expanded) {
      document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Video modal (Google Drive preview; vertical videos keep 9:16)
var modal = document.getElementById('video-modal');
var modalBox = modal ? modal.querySelector('.modal-box') : null;
var modalTitle = document.getElementById('modal-title');
var modalFrame = document.getElementById('modal-frame');
var modalDriveLink = document.getElementById('modal-drive-link');
var modalCat = document.getElementById('modal-cat');
var lastFocused = null;

function openVideo(card) {
  if (!modal) return;
  lastFocused = document.activeElement;
  modalTitle.textContent = card.getAttribute('data-title');
  modalCat.textContent = card.getAttribute('data-cat-label');
  modalFrame.src = 'https://drive.google.com/file/d/' + card.getAttribute('data-drive-id') + '/preview';
  modalDriveLink.href = 'https://drive.google.com/file/d/' + card.getAttribute('data-drive-id') + '/view?usp=sharing';
  if (modalBox) modalBox.classList.toggle('vertical', card.classList.contains('vertical'));
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  var closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}
function closeVideo() {
  if (!modal) return;
  modal.classList.remove('open');
  modalFrame.src = '';
  document.body.style.overflow = '';
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}
workCards.forEach(function (card) {
  card.addEventListener('click', function () { openVideo(card); });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(card); }
  });
});
var modalClose = document.querySelector('.modal-close');
if (modalClose) modalClose.addEventListener('click', closeVideo);
var modalBackdrop = document.querySelector('.modal-backdrop');
if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideo);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeVideo();
});

// Contact form: Web3Forms (verified working — same access key, same
// FormData POST to api.web3forms.com/submit, same success/error states).
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var btn = document.getElementById('form-submit-btn');
  var okBox = document.getElementById('form-success');
  var errBox = document.getElementById('form-error');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    okBox.classList.remove('show');
    errBox.style.display = 'none';
    btn.disabled = true;
    btn.textContent = 'Sending…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data.success) throw new Error(data.message || 'send failed');
        form.reset();
        okBox.classList.add('show');
        okBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function () {
        errBox.style.display = 'block';
        errBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      });
  });
})();

// Footer year
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
