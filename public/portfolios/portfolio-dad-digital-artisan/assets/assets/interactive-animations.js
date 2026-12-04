// Interactive Animation Suite for D.A.D. Digital Artisan
// Implements: Sakura Petal Physics, Wooden Tag Pendulum Sway, Hero Parallax, Ink Click Ripples, Meditation Float & Blinking

(function initInteractiveDad() {
  if (typeof window === 'undefined') return;

  // 1. Sakura Petal Canvas Simulation
  function initSakuraCanvas() {
    const canvas = document.createElement('canvas');
    canvas.id = 'sakura-petals-canvas';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '3';
    canvas.style.opacity = '0.85';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Preload Petal Images
    const petalImages = [];
    for (let i = 1; i <= 5; i++) {
      const img = new Image();
      img.src = `./assets/works/petal-${i}.webp`;
      petalImages.push(img);
    }

    // Mouse Tracking for Wind Effect
    let mouseX = -1000;
    let mouseY = -1000;
    let prevMouseX = -1000;
    let prevMouseY = -1000;
    let mouseSpeedX = 0;
    let mouseSpeedY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseSpeedX = (mouseX - prevMouseX) * 0.15;
      mouseSpeedY = (mouseY - prevMouseY) * 0.15;
      prevMouseX = mouseX;
      prevMouseY = mouseY;
    }, { passive: true });

    // Petal Particle Object
    class Petal {
      constructor(initial = false) {
        this.reset(initial);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -30;
        this.size = 14 + Math.random() * 18;
        this.vx = (Math.random() - 0.4) * 0.8 + 0.3; // Gentle rightward breeze
        this.vy = 0.8 + Math.random() * 1.2;         // Downward drift
        this.rot = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.03;
        this.flip = Math.random() * Math.PI;
        this.flipSpeed = 0.02 + Math.random() * 0.03;
        this.oscSpeed = 0.02 + Math.random() * 0.03;
        this.oscAmp = 0.6 + Math.random() * 0.8;
        this.opacity = 0.5 + Math.random() * 0.45;
        this.imgIndex = Math.floor(Math.random() * petalImages.length);
      }

      update() {
        this.rot += this.rotSpeed;
        this.flip += this.flipSpeed;

        // Base motion + gentle sinusoidal wave
        this.x += this.vx + Math.sin(this.flip) * this.oscAmp;
        this.y += this.vy;

        // Interaction with mouse wind
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0) {
          const force = (1 - dist / 130) * 3.5;
          this.x += (dx / dist) * force + mouseSpeedX * force * 0.2;
          this.y += (dy / dist) * force + mouseSpeedY * force * 0.2;
        }

        // Loop around
        if (this.y > height + 40 || this.x > width + 40 || this.x < -40) {
          this.reset(false);
        }
      }

      draw() {
        const img = petalImages[this.imgIndex];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        ctx.scale(Math.cos(this.flip), 1);
        ctx.globalAlpha = this.opacity;
        ctx.drawImage(img, -this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    // Spawn 28 petals for high visual impact without performance cost
    const petalCount = window.innerWidth < 768 ? 16 : 28;
    const petals = Array.from({ length: petalCount }, () => new Petal(true));

    let animId = null;
    function renderLoop() {
      ctx.clearRect(0, 0, width, height);

      // Decay mouse speed
      mouseSpeedX *= 0.92;
      mouseSpeedY *= 0.92;

      for (let i = 0; i < petals.length; i++) {
        petals[i].update();
        petals[i].draw();
      }

      animId = requestAnimationFrame(renderLoop);
    }

    renderLoop();
  }

  // 2. Wooden Tag Pendulum Physics & Interactive Sway
  function initTagPhysics() {
    const tags = document.querySelectorAll('.hero__tags li .tag');
    if (!tags || tags.length === 0) return;

    const tagStates = [];

    tags.forEach((tag, index) => {
      const state = {
        element: tag,
        baseAngle: 0,
        currentAngle: 0,
        targetAngle: 0,
        velocity: 0,
        frequency: 0.0016 + index * 0.0003, // Natural pendulum frequency
        phase: index * 1.35,                // Asymmetric phase offsets
        amplitude: 2.2 + (index % 2) * 1.4, // Max natural sway degrees
        isHovered: false,
        isHeld: false,
        dragStartX: 0
      };

      tag.style.transformOrigin = '50% 0';
      tag.style.willChange = 'transform';
      tag.style.cursor = 'grab';

      tag.addEventListener('mouseenter', () => {
        state.isHovered = true;
        state.velocity += (index % 2 === 0 ? 1 : -1) * 3.5; // Tangential push on hover
      });

      tag.addEventListener('mouseleave', () => {
        state.isHovered = false;
        state.isHeld = false;
        tag.style.cursor = 'grab';
      });

      tag.addEventListener('mousedown', (e) => {
        state.isHeld = true;
        state.dragStartX = e.clientX;
        tag.style.cursor = 'grabbing';
      });

      window.addEventListener('mouseup', () => {
        if (state.isHeld) {
          state.isHeld = false;
          tag.style.cursor = 'grab';
        }
      });

      window.addEventListener('mousemove', (e) => {
        if (state.isHeld) {
          const deltaX = e.clientX - state.dragStartX;
          state.targetAngle = Math.max(-25, Math.min(25, deltaX * 0.35));
        }
      }, { passive: true });

      tagStates.push(state);
    });

    let lastTime = performance.now();

    function updateTags(currentTime) {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      tagStates.forEach((st) => {
        if (st.isHeld) {
          st.currentAngle += (st.targetAngle - st.currentAngle) * 0.2;
          st.velocity = 0;
        } else {
          // Harmonic wind oscillation
          const windSway = Math.sin(currentTime * st.frequency + st.phase) * st.amplitude;

          // Spring physics toward windSway
          const k = 28.0;      // Spring stiffness
          const damping = 4.2; // Damping ratio
          const displacement = st.currentAngle - windSway;
          const springForce = -k * displacement;
          const dampingForce = -damping * st.velocity;
          const acceleration = springForce + dampingForce;

          st.velocity += acceleration * dt;
          st.currentAngle += st.velocity * dt;
        }

        st.element.style.transform = `rotate(${st.currentAngle.toFixed(2)}deg)`;
      });

      requestAnimationFrame(updateTags);
    }

    requestAnimationFrame(updateTags);
  }

  // 3. Multi-Plane Hero Landscape Parallax on Mouse Move
  function initHeroParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const farLayer = hero.querySelector('.scene-img:not(.scene-img--rock):not(.scene-img--branch):not(.scene-img--left):not(.scene-img--right)');
    const midLayer = hero.querySelector('.scene-img:nth-of-type(2)');
    const rockLayer = hero.querySelector('.scene-img--rock');
    const branchLayer = hero.querySelector('.scene-img--branch');
    const leftBranch = hero.querySelector('.scene-img--left');
    const dadWord = hero.querySelector('.hero__word');

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener('mousemove', (e) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = normX;
      targetY = normY;
    }, { passive: true });

    function renderParallax() {
      // Smooth lerp
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (farLayer) {
        farLayer.style.transform = `translate3d(${(currentX * -10).toFixed(1)}px, ${(currentY * -6).toFixed(1)}px, 0)`;
      }
      if (midLayer) {
        midLayer.style.transform = `translate3d(${(currentX * -22).toFixed(1)}px, ${(currentY * -12).toFixed(1)}px, 0)`;
      }
      if (rockLayer) {
        rockLayer.style.transform = `translate3d(${(currentX * -36).toFixed(1)}px, ${(currentY * -18).toFixed(1)}px, 0)`;
      }
      if (leftBranch) {
        leftBranch.style.transform = `translate3d(${(currentX * -28).toFixed(1)}px, ${(currentY * -14).toFixed(1)}px, 0)`;
      }
      if (branchLayer) {
        branchLayer.style.transform = `translate3d(${(currentX * -18).toFixed(1)}px, ${(currentY * -8).toFixed(1)}px, 0)`;
      }
      if (dadWord) {
        dadWord.style.transform = `translate3d(${(currentX * 14).toFixed(1)}px, ${(currentY * 6).toFixed(1)}px, 0)`;
      }

      requestAnimationFrame(renderParallax);
    }

    requestAnimationFrame(renderParallax);
  }

  // 4. Meditating Artisan Floating Breathing & Blinking
  function initArtisanCharacter() {
    const sitters = document.querySelectorAll('.profile__sitter, .scene__char');
    if (!sitters || sitters.length === 0) return;

    sitters.forEach(sitter => {
      sitter.style.willChange = 'transform';

      // Gentle floating breathing loop
      let startTime = performance.now();
      function floatLoop(now) {
        const elapsed = (now - startTime) / 1000;
        const offsetY = Math.sin(elapsed * 1.4) * 6; // Float ±6px smoothly
        sitter.style.transform = `translateY(${offsetY.toFixed(2)}px)`;
        requestAnimationFrame(floatLoop);
      }
      requestAnimationFrame(floatLoop);

      // Automated natural eye-blinking
      function scheduleBlink() {
        const nextBlinkDelay = 3000 + Math.random() * 3500;
        setTimeout(() => {
          sitter.classList.add('is-open');
          setTimeout(() => {
            sitter.classList.remove('is-open');
            scheduleBlink();
          }, 160);
        }, nextBlinkDelay);
      }
      scheduleBlink();
    });
  }

  // 5. Interactive Ink Wash Click Ripple Effect
  function initInkClickRipples() {
    window.addEventListener('click', (e) => {
      // Don't trigger if clicked on links or buttons directly
      if (e.target.closest('a, button, input, textarea')) return;

      const ripple = document.createElement('div');
      ripple.className = 'sumie-ink-ripple';
      ripple.style.position = 'fixed';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.style.width = '10px';
      ripple.style.height = '10px';
      ripple.style.pointerEvents = 'none';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'radial-gradient(circle, rgba(20,20,20,0.35) 0%, rgba(40,40,40,0.18) 45%, rgba(0,0,0,0) 70%)';
      ripple.style.filter = 'blur(3px)';
      ripple.style.transform = 'translate(-50%, -50%) scale(1)';
      ripple.style.transition = 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1)';
      ripple.style.zIndex = '9999';
      ripple.style.opacity = '1';

      document.body.appendChild(ripple);

      requestAnimationFrame(() => {
        ripple.style.transform = 'translate(-50%, -50%) scale(18)';
        ripple.style.opacity = '0';
      });

      setTimeout(() => {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 950);
    });
  }

  // 6. Magnetic Pull on Primary Interactive Buttons
  function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.btn, .site-header .btn--contact');
    magneticBtns.forEach(btn => {
      let rect = null;
      let isHovered = false;

      btn.addEventListener('mouseenter', () => {
        rect = btn.getBoundingClientRect();
        isHovered = true;
        btn.style.transition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)';
      });

      btn.addEventListener('mousemove', (e) => {
        if (!rect) rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.28;
        const deltaY = (e.clientY - centerY) * 0.28;
        btn.style.transform = `translate3d(${deltaX.toFixed(1)}px, ${deltaY.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        isHovered = false;
        btn.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // Bootstrap when DOM is ready
  function start() {
    initSakuraCanvas();
    initTagPhysics();
    initHeroParallax();
    initArtisanCharacter();
    initInkClickRipples();
    initMagneticButtons();
    console.log('[D.A.D.] Interactive sumi-e animations activated.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
