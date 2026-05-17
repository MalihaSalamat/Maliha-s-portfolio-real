/* =====================================================
   MALIHA SALAMAT — PORTFOLIO
   script.js
===================================================== */

(function () {
  'use strict';

  /* ── LOADER ─────────────────────────────────── */
  const loader = document.getElementById('loader');
  const fill   = document.getElementById('ld-fill');
  let pct = 0;
  document.body.style.overflow = 'hidden';

  const iv = setInterval(function () {
    pct += Math.random() * 18 + 8;
    if (pct >= 100) {
      pct = 100;
      clearInterval(iv);
      fill.style.width = '100%';
      setTimeout(function () {
        loader.classList.add('done');
        document.body.style.overflow = '';
        init();
      }, 340);
    }
    fill.style.width = Math.min(pct, 100) + '%';
  }, 90);

  /* ── MAIN INIT ───────────────────────────────── */
  function init() {

    /* 1. NAV SCROLL CLASS */
    var hdr = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
      if (window.scrollY > 30) {
        hdr.classList.add('scrolled');
      } else {
        hdr.classList.remove('scrolled');
      }
    });

    /* 2. READ PROGRESS BAR */
    var prog = document.getElementById('progress');
    window.addEventListener('scroll', function () {
      var d = document.documentElement;
      var pct = (window.scrollY / (d.scrollHeight - d.clientHeight)) * 100;
      prog.style.width = pct + '%';
    });

    /* 3. SMOOTH SCROLL — navbar + all anchor links */
    var allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var navH = 64;
        var targetPos = target.getBoundingClientRect().top + window.pageYOffset - navH;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
        /* close mobile menu if open */
        closeMobileMenu();
      });
    });

    /* 4. MOBILE MENU */
    var burger = document.getElementById('burger');
    var mNav   = document.getElementById('mobile-nav');
    var menuOpen = false;

    function openMobileMenu() {
      menuOpen = true;
      burger.classList.add('open');
      burger.setAttribute('aria-expanded', 'true');
      mNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
      menuOpen = false;
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      mNav.classList.remove('open');
      document.body.style.overflow = '';
    }

    burger.addEventListener('click', function () {
      if (menuOpen) { closeMobileMenu(); } else { openMobileMenu(); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen) closeMobileMenu();
    });

    /* 5. SCROLL REVEAL */
    var revealEls = document.querySelectorAll('.reveal');
    var revIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          revIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { revIO.observe(el); });

    /* 6. SKILL BARS */
    var bars = document.querySelectorAll('.bar-fill[data-w]');
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.getAttribute('data-w') + '%';
          setTimeout(function () {
            entry.target.classList.add('shimmer');
          }, 300);
          barIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    bars.forEach(function (b) { barIO.observe(b); });

    /* 7. ACTIVE NAV LINK */
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) {
            if (a.getAttribute('href') === '#' + entry.target.id) {
              a.classList.add('active');
            } else {
              a.classList.remove('active');
            }
          });
        }
      });
    }, { rootMargin: '-64px 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { secIO.observe(s); });

    /* 8. BUTTON RIPPLE */
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var ripple = document.createElement('span');
        ripple.classList.add('btn-ripple');
        var rect = this.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        ripple.style.width  = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left   = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top    = (e.clientY - rect.top  - size / 2) + 'px';
        ripple.style.position = 'absolute';
        this.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 600);
      });
    });

    /* 9. SECTION ENTRANCE ANIMATION */
    var secEntryIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = '1';
          entry.target.classList.add('section-transition-in');
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll('.section').forEach(function (s) {
      secEntryIO.observe(s);
    });

    /* 10. TYPED CURSOR ON HERO ROLE */
    var roleEl = document.querySelector('.hero-role');
    if (roleEl) {
      var fullText = roleEl.textContent;
      roleEl.textContent = '';
      roleEl.style.borderRight = '2px solid #4f8ef7';
      roleEl.style.paddingRight = '2px';
      var i = 0;
      var typeInterval = setInterval(function () {
        i++;
        roleEl.textContent = fullText.slice(0, i);
        if (i >= fullText.length) {
          clearInterval(typeInterval);
          var blinks = 0;
          var blinkInterval = setInterval(function () {
            roleEl.style.borderRightColor = blinks % 2 === 0 ? 'transparent' : '#4f8ef7';
            blinks++;
            if (blinks >= 6) {
              clearInterval(blinkInterval);
              roleEl.style.borderRight = 'none';
              roleEl.style.paddingRight = '';
            }
          }, 400);
        }
      }, 38);
    }

    /* 11. CONTACT FORM */
    var form      = document.getElementById('contact-form');
    var submitBtn = document.getElementById('submit-btn');
    var formOk    = document.getElementById('form-ok');

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;

        form.querySelectorAll('[required]').forEach(function (f) {
          if (!f.value.trim()) {
            valid = false;
            f.style.borderColor = 'rgba(248,113,113,0.6)';
            f.style.boxShadow   = '0 0 0 3px rgba(248,113,113,0.10)';
            f.addEventListener('input', function () {
              f.style.borderColor = '';
              f.style.boxShadow   = '';
            }, { once: true });
          }
        });

        if (!valid) return;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';

        setTimeout(function () {
          submitBtn.style.display = 'none';
          formOk.classList.add('show');
          form.reset();
          setTimeout(function () {
            formOk.classList.remove('show');
            submitBtn.style.display = '';
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
          }, 4000);
        }, 1500);
      });
    }

    /* 12. CARD 3D TILT — desktop only */
    if (window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.project-card, .cert-card, .skill-card').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
          var r  = card.getBoundingClientRect();
          var cx = r.left + r.width  / 2;
          var cy = r.top  + r.height / 2;
          var dx = (e.clientX - cx) / (r.width  / 2);
          var dy = (e.clientY - cy) / (r.height / 2);
          card.style.transform = 'translateY(-8px) perspective(700px) rotateX(' + (-dy * 4).toFixed(2) + 'deg) rotateY(' + (dx * 4).toFixed(2) + 'deg)';
        });
        card.addEventListener('mouseleave', function () {
          card.style.transform = '';
        });
      });
    }

    /* 13. SCROLL CUE — hide after scroll */
    var cue = document.getElementById('scroll-cue');
    if (cue) {
      cue.addEventListener('click', function () {
        var about = document.getElementById('about');
        if (about) {
          window.scrollTo({ top: about.getBoundingClientRect().top + window.pageYOffset - 64, behavior: 'smooth' });
        }
      });
      window.addEventListener('scroll', function hideCue() {
        if (window.scrollY > 80) {
          cue.style.opacity = '0';
          cue.style.pointerEvents = 'none';
          window.removeEventListener('scroll', hideCue);
        }
      });
    }

    /* 14. BACK TO TOP */
    var bttBtn = document.getElementById('btt');
    if (bttBtn) {
      bttBtn.style.opacity = '0';
      bttBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      window.addEventListener('scroll', function () {
        bttBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
      });
    }

  } /* end init() */

})();
