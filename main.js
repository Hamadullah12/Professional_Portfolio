/* ═══════════════════════════════════════════════
   Portfolio — main.js
   Vanilla JS: scroll reveals, skeleton loading,
   smooth scroll, mobile nav toggle.
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Mobile Nav Toggle ───
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav__links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything immediately
    revealElements.forEach(el => el.classList.add('visible'));
  }

  // ─── Skeleton Loader for Images ───
  const lazyImages = document.querySelectorAll('.case-study__img');

  lazyImages.forEach(img => {
    const onLoad = () => {
      img.classList.add('loaded');
      // Hide skeleton after crossfade
      const skeleton = img.parentElement.querySelector('.img-skeleton');
      if (skeleton) {
        setTimeout(() => {
          skeleton.style.display = 'none';
        }, 300);
      }
    };

    if (img.complete && img.naturalHeight > 0) {
      onLoad();
    } else {
      img.addEventListener('load', onLoad, { once: true });
      img.addEventListener('error', () => {
        // On error, still hide skeleton to avoid infinite shimmer
        img.classList.add('loaded');
        const skeleton = img.parentElement.querySelector('.img-skeleton');
        if (skeleton) skeleton.style.display = 'none';
      }, { once: true });
    }
  });

  // ─── Smooth Scroll for Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
