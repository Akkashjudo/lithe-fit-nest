/* =========================================================
   LITHE FIT NEST · v7 — interactions
   ========================================================= */

(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = window.matchMedia('(min-width: 1024px)').matches;
  const hover   = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Page loader ---------- */
  const loader = $('#loader');
  const hideLoader = () => {
    if (!loader) return;
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 700);
  };
  window.addEventListener('load', () => setTimeout(hideLoader, reduceMotion ? 0 : 400));
  setTimeout(hideLoader, 2500); // safety

  /* ---------- Hero entrance ---------- */
  const hero = $('.hero');
  const heroImg = $('#heroImg');
  if (hero) {
    if (reduceMotion) {
      hero.classList.add('is-ready');
    } else {
      const trigger = () => requestAnimationFrame(() => hero.classList.add('is-ready'));
      if (heroImg && !heroImg.complete) {
        heroImg.addEventListener('load',  trigger, { once: true });
        heroImg.addEventListener('error', trigger, { once: true });
        setTimeout(trigger, 900);
      } else {
        trigger();
      }
    }
  }

  /* ---------- Nav scroll state + progress + hero parallax ---------- */
  const nav      = $('#nav');
  const progress = $('.scroll-progress span');

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (nav) nav.classList.toggle('is-scrolled', y > 20);
      if (progress) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = Math.min(100, (y / h) * 100) + '%';
      }
      if (heroImg && !reduceMotion && desktop && y < window.innerHeight * 1.2) {
        const t = Math.min(y * 0.22, 110);
        heroImg.style.translate = `0 ${t}px`;
      }
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  const toggle = $('#navToggle');
  const drawer = $('#drawer');
  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', open);
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('#drawer a').forEach(a => a.addEventListener('click', closeDrawer));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
  }

  /* ---------- Reveal + stagger ---------- */
  if ('IntersectionObserver' in window) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          revealIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    $$('[data-reveal]').forEach(el => revealIO.observe(el));

    if (!reduceMotion) {
      const grids = [
        '.why__grid',
        '.facilities__bento',
        '.programs__list',
        '.gallery__grid',
        '.instagram__grid',
        '.pricing__grid',
        '.offers__grid',
        '.faq__list',
        '.footer__cols',
        '.journey'
      ];
      grids.forEach(sel => {
        const grid = $(sel);
        if (!grid) return;
        [...grid.children].forEach((child, i) => {
          child.style.transitionDelay = (i * 70) + 'ms';
        });
      });
    }

    /* Counter */
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.counter, 10);
        if (reduceMotion) { el.textContent = target; counterIO.unobserve(el); return; }
        const dur = 1600;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterIO.unobserve(el);
      });
    }, { threshold: 0.4 });
    $$('[data-counter]').forEach(el => counterIO.observe(el));
  } else {
    $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
    $$('[data-counter]').forEach(el => el.textContent = el.dataset.counter);
  }

  /* ---------- Cursor glow ---------- */
  const glow = $('.cursor-glow');
  if (glow && hover && desktop && !reduceMotion) {
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    document.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      glow.style.opacity = '1';
      if (!raf) raf = requestAnimationFrame(loop);
    });
    document.addEventListener('mouseleave', () => glow.style.opacity = '0');
    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
  }

  /* ---------- Magnetic buttons ---------- */
  if (hover && desktop && !reduceMotion) {
    $$('.magnetic').forEach(el => {
      let raf = 0;
      const apply = (tx, ty) => {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });
      };
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        if (r.width > 320) return;
        const mx = e.clientX - r.left - r.width / 2;
        const my = e.clientY - r.top  - r.height / 2;
        apply(mx * 0.16, my * 0.25);
      });
      el.addEventListener('mouseleave', () => apply(0, 0));
    });
  }

  /* ---------- Testimonials slider ---------- */
  const track   = $('#testiTrack');
  const prevBtn = $('#testiPrev');
  const nextBtn = $('#testiNext');
  const idxEl   = $('#testiIndex');
  const totalEl = $('#testiTotal');

  if (track && prevBtn && nextBtn) {
    const slides = $$('.testi__slide', track);
    let idx = 0;
    if (totalEl) totalEl.textContent = slides.length;

    const update = () => {
      track.scrollTo({ left: track.clientWidth * idx, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (idxEl) idxEl.textContent = idx + 1;
    };

    prevBtn.addEventListener('click', () => {
      idx = (idx - 1 + slides.length) % slides.length;
      update();
    });
    nextBtn.addEventListener('click', () => {
      idx = (idx + 1) % slides.length;
      update();
    });

    let auto;
    const startAuto = () => {
      if (reduceMotion) return;
      stopAuto();
      auto = setInterval(() => {
        idx = (idx + 1) % slides.length;
        update();
      }, 7000);
    };
    const stopAuto = () => { if (auto) clearInterval(auto); };
    track.addEventListener('mouseenter', stopAuto);
    track.addEventListener('mouseleave', startAuto);
    startAuto();

    let sx = 0;
    track.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; stopAuto(); }, { passive: true });
    track.addEventListener('touchend',   (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (dx > 50)  { idx = (idx - 1 + slides.length) % slides.length; update(); }
      if (dx < -50) { idx = (idx + 1) % slides.length; update(); }
      startAuto();
    });
    window.addEventListener('resize', update);
  }

  /* ---------- Enquiry form → WhatsApp ---------- */
  const enquiryForm = $('#enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd    = new FormData(enquiryForm);
      const name  = (fd.get('name')  || '').toString().trim();
      const phone = (fd.get('phone') || '').toString().trim();
      const goal  = (fd.get('goal')  || '').toString().trim();
      const text =
        `Hi Lithe Fit Nest!%0A` +
        `My name is ${encodeURIComponent(name)}.%0A` +
        (phone ? `Phone: ${encodeURIComponent(phone)}%0A` : '') +
        (goal  ? `Goal: ${encodeURIComponent(goal)}%0A` : '') +
        `I'd like to know more about training with you.`;
      const url = `https://wa.me/917200099566?text=${text}`;
      const btn = enquiryForm.querySelector('.visit__send');
      if (btn) {
        btn.classList.add('is-sent');
        btn.innerHTML = 'Opening WhatsApp…';
      }
      window.open(url, '_blank', 'noopener');
      setTimeout(() => {
        if (btn) {
          btn.classList.remove('is-sent');
          btn.innerHTML = `Send Enquiry <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M20.5 3.5A11 11 0 0 0 3.6 17.3L2 22l4.9-1.5A11 11 0 1 0 20.5 3.5Z"/></svg>`;
        }
        enquiryForm.reset();
      }, 1500);
    });
  }

  /* ---------- Smooth anchor scroll w/ nav offset ---------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = nav ? nav.getBoundingClientRect().height : 60;
      const y = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

})();
