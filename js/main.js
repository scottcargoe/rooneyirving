/* ============================================================
   ROONEY IRVING & ASSOCIATES
   Main JavaScript — Interactivity & Animations
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     STICKY HEADER
     ---------------------------------------------------------- */
  const header = document.getElementById('site-header');

  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ----------------------------------------------------------
     MOBILE MENU TOGGLE
     ---------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        menuToggle.classList.remove('open');
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ----------------------------------------------------------
     SMOOTH SCROLLING for anchor links
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '80',
          10
        );
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------------------------
     SCROLL-TRIGGERED FADE-UP ANIMATIONS
     ---------------------------------------------------------- */
  const fadeUpEls = document.querySelectorAll('.fade-up');

  if (fadeUpEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeUpEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    fadeUpEls.forEach(el => el.classList.add('visible'));
  }

  /* ----------------------------------------------------------
     COUNTER ANIMATION for stat numbers
     ---------------------------------------------------------- */
  function animateCounter(el, target, duration) {
    const start = performance.now();
    const isDecimal = String(target).includes('.');

    const update = now => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current.toLocaleString() + (el.dataset.suffix || '');

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString() + (el.dataset.suffix || '');
      }
    };

    requestAnimationFrame(update);
  }

  const counterEls = document.querySelectorAll('[data-count]');

  if (counterEls.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            if (!isNaN(target)) {
              animateCounter(el, target, 1800);
            }
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counterEls.forEach(el => counterObserver.observe(el));
  }

  /* ----------------------------------------------------------
     ACTIVE NAV LINK highlighting based on current page
     ---------------------------------------------------------- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const linkPage = href.split('/').pop().split('#')[0] || 'index.html';
      if (linkPage === currentPath) {
        link.classList.add('active');
      } else if (currentPath !== linkPage) {
        link.classList.remove('active');
      }
    }
  });

  /* ----------------------------------------------------------
     DETAILS/SUMMARY accordion — close others when one opens
     ---------------------------------------------------------- */
  const detailsEls = document.querySelectorAll('details');
  detailsEls.forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        detailsEls.forEach(other => {
          if (other !== detail && other.open) {
            other.open = false;
          }
        });
      }
    });
  });

  /* ----------------------------------------------------------
     CONTACT FORM basic validation & UX
     ---------------------------------------------------------- */
  const contactForm = document.querySelector('form[action="#"]');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const required = contactForm.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#EF4444';
          valid = false;
        }
      });

      if (!valid) {
        const firstInvalid = contactForm.querySelector('[required]:not([value]),[style*="EF4444"]');
        if (firstInvalid) {
          firstInvalid.focus();
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Simulate successful submission
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4"/>
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
        </svg>
        Message Sent — We'll be in touch shortly
      `;
      submitBtn.disabled = true;
      submitBtn.style.background = '#059669';
      submitBtn.style.borderColor = '#059669';

      // Reset after 5 seconds
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        submitBtn.style.borderColor = '';
        contactForm.reset();
      }, 5000);
    });

    // Remove red border on input
    contactForm.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      });
    });
  }

  /* ----------------------------------------------------------
     HERO SCROLL parallax (subtle)
     ---------------------------------------------------------- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }, { passive: true });
  }

  /* ----------------------------------------------------------
     SERVICE/URL QUERY PARAM — pre-select service in contact form
     ---------------------------------------------------------- */
  const serviceSelect = document.getElementById('service');
  if (serviceSelect) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      // Map URL param to select option values
      const map = {
        consulting: 'consulting',
        assessment: 'condition-assessment',
        modernization: 'modernization',
        maintenance: 'maintenance-audit',
        traffic: 'traffic-analysis',
        project: 'project-management',
        expert: 'expert-witness',
        compliance: 'code-compliance',
      };
      const value = map[serviceParam];
      if (value) {
        serviceSelect.value = value;
      }
    }
  }

})();
