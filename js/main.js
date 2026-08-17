(() => {
  "use strict";

  // ---- Footer year ----
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = '© ' + new Date().getFullYear();

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Reveal-on-scroll ----
  const revealTargets = document.querySelectorAll(
    '.section h2, .section-intro, .abstract-grid, .spec-card, .g-item, .flow-node, ' +
    '.status-strip, .two-col, .ct-row, .field-card, .research-item, .roadmap, .tl-item, .about-grid, .mess-item'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));

  // ---- Lazy, play-when-visible video handling ----
  // Videos with [data-autoplay] load their source only when scrolled near,
  // then autoplay muted+looped while in view and pause when scrolled away.
  const lazyVideos = document.querySelectorAll('video[data-autoplay]');

  const loadVideo = (video) => {
    if (video.dataset.loaded) return;
    if (!video.getAttribute('src') && video.dataset.src) {
      video.setAttribute('src', video.dataset.src);
    }
    video.load();
    video.dataset.loaded = '1';
  };

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      const badge = video.parentElement.querySelector('.play-badge');
      if (entry.isIntersecting) {
        loadVideo(video);
        const playPromise = video.play();
        if (playPromise && playPromise.catch) playPromise.catch(() => {});
        if (badge) video.parentElement.classList.add('is-playing');
      } else {
        video.pause();
        if (badge) video.parentElement.classList.remove('is-playing');
      }
    });
  }, { threshold: 0.35 });

  lazyVideos.forEach(video => videoObserver.observe(video));

  // Click-to-toggle play/pause for videos that also expose native controls
  document.querySelectorAll('.g-item.video-item').forEach(item => {
    item.addEventListener('click', () => {
      const v = item.querySelector('video');
      if (!v) return;
      if (v.paused) v.play(); else v.pause();
    });
  });
})();
