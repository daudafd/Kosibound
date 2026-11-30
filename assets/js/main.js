/* KOSIBOUND — shared behaviour (vanilla JS, no build step) */
document.addEventListener('DOMContentLoaded', () => {

  // Current year in footer
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => nav.classList.remove('open'))
    );
  }

  // Scroll reveal (respects reduced motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => {
      // Anything below the initial viewport is shown immediately; only
      // near-viewport items animate in, so content never stays hidden.
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });
  }

  // Safety fallback: after load, reveal anything never intersected
  // (full-page renders, short viewports). Content must never stay hidden.
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach(el => el.classList.add('in'));
    }, 450);
  });

  // FAQ accordion (services page)
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-a');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!wasOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Portfolio filters (work page)
  const filterButtons = document.querySelectorAll('[data-filter]');
  const workCards = document.querySelectorAll('.work-card[data-cat]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      workCards.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
      });
    });
  });

  // Contact form: static hosting has no server-side handler.
  // Show a setup note until a real endpoint (Formspree / EmailJS / PHP mailer) is configured.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      const action = (form.getAttribute('action') || '').trim();
      if (!action || action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        const status = document.getElementById('form-status');
        if (status) {
          status.style.display = 'block';
          status.textContent =
            'The form is not connected yet. Create a free form at formspree.io, paste your form URL into the form action in contact.html, and redeploy (see README.md, "Contact form setup").';
        }
      }
    });
  }
});
