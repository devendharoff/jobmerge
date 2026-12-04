// VIPER Template — Framer-Parity Scroll & Motion Engine
document.addEventListener('DOMContentLoaded', () => {
  // 1. 9-Column Vertical Blinds Preloader
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');

  if (preloader && counterEl) {
    let pct = 0;
    const stepInterval = setInterval(() => {
      pct += Math.floor(Math.random() * 18) + 14;
      if (pct >= 100) {
        pct = 100;
        counterEl.textContent = '100';
        clearInterval(stepInterval);
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.add('loaded');
        }, 160);
      } else {
        counterEl.textContent = String(pct).padStart(2, '0');
      }
    }, 40);
  } else {
    document.body.classList.add('loaded');
  }

  // 2. Scroll-Linked Framer Parallax, Sticky Hero Curtain, & Card Stack Motion
  const header = document.querySelector('.site-header');
  const heroSection = document.getElementById('hero');
  const heroParallax = document.getElementById('hero-parallax-img');
  const heroCols = document.querySelectorAll('.hero-col');
  const colSpeeds = { '1': -80, '2': -110, '3': -180, '4': -100, '5': -50 };

  const aboutStack = document.querySelector('.about-cards-stack');
  const cardBack = document.querySelector('.card-back');
  const cardMid = document.querySelector('.card-mid');
  const cardFront = document.querySelector('.card-front');

  const processSteps = document.querySelectorAll('.process-step');
  const progTabs = document.querySelectorAll('.prog-tab');
  const progFill = document.getElementById('process-progress-fill');

  const setProcessProgress = (val) => {
    if (progFill) progFill.style.width = `${val}%`;
    progTabs.forEach(t => t.classList.toggle('active', t.dataset.val === val));
    processSteps.forEach(s => s.classList.toggle('active', s.dataset.progress === val));
  };

  let ticking = false;
  const updateScrollFX = () => {
    const y = window.scrollY;
    const vh = window.innerHeight || 900;

    // Header state
    if (header) {
      header.classList.toggle('scrolled', y > 40);
    }

    // Sticky Hero curtain scale/fade + parallax portrait + 5-col stagger
    if (heroSection && y <= vh * 1.25) {
      const progress = Math.min(1, Math.max(0, y / vh));
      heroSection.style.opacity = String(1 - progress * 0.55);
      heroSection.style.transform = `scale(${1 - progress * 0.05})`;
      if (heroParallax) {
        heroParallax.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(${1.04 + progress * 0.06})`;
      }
      heroCols.forEach(col => {
        const targetY = colSpeeds[col.dataset.col] || -80;
        col.style.transform = `translate3d(0, ${progress * targetY}px, 0)`;
      });
    }

    // About 3-Card Stack Scroll Parallax (speed: 105)
    if (aboutStack && cardBack && cardMid && cardFront) {
      const rect = aboutStack.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        const p = (vh - rect.top) / (vh + rect.height);
        const shift = (p - 0.5) * 48;
        cardBack.style.transform = `translate3d(${-110 - shift * 0.6}px, ${shift * 0.5}px, 0) rotate(${-8 - shift * 0.08}deg) scale(0.92)`;
        cardMid.style.transform = `translate3d(0, ${-10 - shift * 0.45}px, 0) rotate(${1 + shift * 0.03}deg)`;
        cardFront.style.transform = `translate3d(${115 + shift * 0.6}px, ${shift * 0.35}px, 0) rotate(${8 + shift * 0.08}deg) scale(0.95)`;
      }
    }

    // Process Steps Auto-Sync on Scroll
    if (processSteps.length > 0) {
      let activeVal = null;
      processSteps.forEach(step => {
        const r = step.getBoundingClientRect();
        if (r.top <= vh * 0.55 && r.bottom >= vh * 0.2) {
          activeVal = step.dataset.progress;
        }
      });
      if (activeVal) setProcessProgress(activeVal);
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollFX);
      ticking = true;
    }
  }, { passive: true });
  updateScrollFX();

  // 3. Framer "3D Look" Mouse-Tracking Perspective
  const heroDisplay = document.querySelector('.hero-display');
  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  }, { passive: true });

  const animate3DLook = () => {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;

    if (aboutStack) {
      aboutStack.style.transform = `perspective(1200px) rotateY(${currentX * 10}deg) rotateX(${-currentY * 10}deg)`;
    }
    if (heroDisplay) {
      heroDisplay.style.transform = `perspective(1200px) rotateY(${currentX * 4}deg) rotateX(${-currentY * 3}deg)`;
    }
    requestAnimationFrame(animate3DLook);
  };
  requestAnimationFrame(animate3DLook);

  // 4. IntersectionObserver for onInView Reveals & Image Scale-Out
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });
    reveals.forEach(el => revealObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // 5. Process Step Click Controls
  processSteps.forEach(step => {
    step.addEventListener('click', () => setProcessProgress(step.dataset.progress));
  });
  progTabs.forEach(tab => {
    tab.addEventListener('click', () => setProcessProgress(tab.dataset.val));
  });

  // 6. Animated Stats Counters (layerInView)
  const statNums = document.querySelectorAll('.stat-num');
  const statsGrid = document.querySelector('.stats-grid');
  let statsAnimated = false;

  if (statsGrid && 'IntersectionObserver' in window) {
    const statsObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;
          statNums.forEach(el => {
            const target = parseInt(el.dataset.target || '0', 10);
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 35));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = String(target);
                clearInterval(timer);
              } else {
                el.textContent = String(current);
              }
            }, 28);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    statsObs.observe(statsGrid);
  }

  // 7. Monthly / Annual Pricing Toggle
  const billingSwitch = document.getElementById('billing-switch');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnual = document.getElementById('label-annual');
  const priceVals = document.querySelectorAll('.price-val');
  const pricePeriods = document.querySelectorAll('.price-period');

  if (billingSwitch) {
    billingSwitch.addEventListener('click', () => {
      const isAnnual = billingSwitch.classList.toggle('active');
      billingSwitch.setAttribute('aria-pressed', String(isAnnual));
      if (labelAnnual) labelAnnual.classList.toggle('active', isAnnual);
      if (labelMonthly) labelMonthly.classList.toggle('active', !isAnnual);

      priceVals.forEach(el => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
      pricePeriods.forEach(el => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
    });
  }

  // 8. FAQ Smooth Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (btn) {
      btn.addEventListener('click', () => {
        const wasActive = item.classList.contains('active');
        faqItems.forEach(other => other.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
      });
    }
  });

  // 9. Contact Form Feedback
  const form = document.getElementById('viper-contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit .cta-text');
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Sending...';
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        form.reset();
        setTimeout(() => { btn.textContent = orig; }, 3000);
      }, 650);
    });
  }
});
