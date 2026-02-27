/* =============================================
   SHREE SHYAM JEWELLERS — INTERACTIVE SCRIPTS
   ============================================= */

// ─── Preloader ─────────────────────────────
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    setTimeout(() => preloader.remove(), 600);
  }, 1200);
});

// ─── Navbar scroll effect ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── Mobile hamburger ─────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ─── Hero particles ───────────────────────
(function createParticles() {
  const container = document.getElementById('heroParticles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left   = Math.random() * 100 + '%';
    p.style.top    = Math.random() * 100 + '%';
    p.style.width  = (2 + Math.random() * 4) + 'px';
    p.style.height = p.style.width;
    p.style.animationDelay    = (Math.random() * 6) + 's';
    p.style.animationDuration = (4 + Math.random() * 6) + 's';
    container.appendChild(p);
  }
})();

// ─── Scroll Reveal ────────────────────────
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => revealObserver.observe(el));

// ─── Scroll-to-top ────────────────────────
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Smooth scroll for nav links ──────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ==============================================
   🚀 ANTI-GRAVITY PHYSICS ENGINE
   ============================================== */

let antigravityActive = false;
let animationFrameId  = null;
let physicsBodies     = [];

// Physics constants
const GRAVITY         = 0.3;
const BOUNCE_DAMPING  = 0.6;
const FRICTION        = 0.98;
const AIR_RESISTANCE  = 0.995;
const INITIAL_BURST   = -12;  // upward burst strength

class PhysicsBody {
  constructor(element) {
    this.el = element;
    const rect = element.getBoundingClientRect();
    this.x  = rect.left + window.scrollX;
    this.y  = rect.top + window.scrollY;
    this.w  = rect.width;
    this.h  = rect.height;
    this.vx = (Math.random() - 0.5) * 8;
    this.vy = INITIAL_BURST * (0.6 + Math.random() * 0.8);
    this.rotation    = 0;
    this.angularVel  = (Math.random() - 0.5) * 6;
    this.originalPos = { x: this.x, y: this.y };
    this.grounded    = false;

    // Style setup
    this.el.style.position = 'fixed';
    this.el.style.left     = this.x + 'px';
    this.el.style.top      = (this.y - window.scrollY) + 'px';
    this.el.style.width    = this.w + 'px';
    this.el.style.margin   = '0';
    this.el.style.zIndex   = '9999';
    this.el.style.transition = 'none';
  }

  update(canvasW, canvasH) {
    if (this.grounded) return;

    // Apply forces
    this.vy += GRAVITY;
    this.vx *= AIR_RESISTANCE;
    this.vy *= AIR_RESISTANCE;
    this.angularVel *= 0.98;

    // Update position
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.angularVel;

    // Floor collision
    const floorY = canvasH - this.h;
    if (this.y >= floorY) {
      this.y  = floorY;
      this.vy = -this.vy * BOUNCE_DAMPING;
      this.vx *= FRICTION;
      this.angularVel *= 0.8;
      if (Math.abs(this.vy) < 1) {
        this.vy = 0;
        this.angularVel *= 0.5;
        if (Math.abs(this.angularVel) < 0.1) {
          this.grounded = true;
        }
      }
    }

    // Ceiling collision
    if (this.y < 0) {
      this.y  = 0;
      this.vy = -this.vy * BOUNCE_DAMPING;
    }

    // Wall collisions
    if (this.x < 0) {
      this.x  = 0;
      this.vx = -this.vx * BOUNCE_DAMPING;
    }
    if (this.x + this.w > canvasW) {
      this.x  = canvasW - this.w;
      this.vx = -this.vx * BOUNCE_DAMPING;
    }

    // Apply transform
    this.el.style.left = this.x + 'px';
    this.el.style.top  = (this.y) + 'px';
    this.el.style.transform = `rotate(${this.rotation}deg)`;
  }

  reset() {
    this.el.style.position  = '';
    this.el.style.left      = '';
    this.el.style.top       = '';
    this.el.style.width     = '';
    this.el.style.margin    = '';
    this.el.style.zIndex    = '';
    this.el.style.transform = '';
    this.el.style.transition = '';
  }
}

function toggleAntiGravity() {
  const btn = document.getElementById('antigravityBtn');

  if (!antigravityActive) {
    // ── ACTIVATE ──
    antigravityActive = true;
    document.body.classList.add('antigravity-active');
    btn.innerHTML = '<i class="fas fa-undo"></i> Restore Order';
    btn.style.background = 'linear-gradient(135deg, #00e676, #00bfa5)';

    // Scroll to top so everything is in view
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Collect all .antigravity-element elements
    const elements = document.querySelectorAll('.antigravity-element');
    physicsBodies = [];

    elements.forEach((el, i) => {
      setTimeout(() => {
        physicsBodies.push(new PhysicsBody(el));
      }, i * 50); // stagger launch
    });

    // Start physics loop
    setTimeout(() => {
      physicsLoop();
    }, 100);

  } else {
    // ── DEACTIVATE ──
    antigravityActive = false;
    document.body.classList.remove('antigravity-active');
    btn.innerHTML = '<i class="fas fa-meteor"></i> Activate Anti-Gravity';
    btn.style.background = '';

    // Cancel animation loop
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }

    // Reset all elements
    physicsBodies.forEach(body => body.reset());
    physicsBodies = [];
  }
}

function physicsLoop() {
  if (!antigravityActive) return;

  const w = window.innerWidth;
  const h = window.innerHeight;

  physicsBodies.forEach(body => body.update(w, h));

  animationFrameId = requestAnimationFrame(physicsLoop);
}

// Mouse interaction — push elements away on hover during anti-gravity
document.addEventListener('mousemove', (e) => {
  if (!antigravityActive) return;

  const mouseX = e.clientX;
  const mouseY = e.clientY;
  const pushRadius = 120;
  const pushForce  = 3;

  physicsBodies.forEach(body => {
    if (body.grounded) return;
    const centerX = body.x + body.w / 2;
    const centerY = body.y + body.h / 2;
    const dx = centerX - mouseX;
    const dy = centerY - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < pushRadius && dist > 0) {
      const force = (1 - dist / pushRadius) * pushForce;
      body.vx += (dx / dist) * force;
      body.vy += (dy / dist) * force;
      body.grounded = false;
    }
  });
});

// Click to give an element a big upward kick
document.addEventListener('click', (e) => {
  if (!antigravityActive) return;

  const clickX = e.clientX;
  const clickY = e.clientY;
  const blastRadius = 200;
  const blastForce  = 8;

  physicsBodies.forEach(body => {
    const centerX = body.x + body.w / 2;
    const centerY = body.y + body.h / 2;
    const dx = centerX - clickX;
    const dy = centerY - clickY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < blastRadius && dist > 0) {
      const force = (1 - dist / blastRadius) * blastForce;
      body.vx += (dx / dist) * force;
      body.vy += (dy / dist) * force - 5;
      body.angularVel += (Math.random() - 0.5) * 10;
      body.grounded = false;
    }
  });
});
