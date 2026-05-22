// // ── Smooth scroll for nav links ──
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//   anchor.addEventListener('click', function (e) {
//     e.preventDefault();
//     const target = document.querySelector(this.getAttribute('href'));
//     if (target) {
//       target.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }
//   });
// });

// ── Scroll-triggered fade-in animation ──
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.project-card, .stat-card, .contact-box, .about-text').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ── Active nav link highlight on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ── Project card click ripple effect ──
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    ripple.style.cssText = `
      position: absolute;
      width: 20px; height: 20px;
      background: rgba(255,92,53,0.25);
      border-radius: 50%;
      left: ${e.clientX - rect.left - 10}px;
      top: ${e.clientY - rect.top - 10}px;
      transform: scale(0);
      animation: ripple 0.5s ease-out forwards;
      pointer-events: none;
      z-index: 10;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// ── Inject ripple + fade-in keyframes dynamically ──
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to { transform: scale(15); opacity: 0; }
  }

  .fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }

  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .nav-links a.active {
    color: var(--text);
  }

  .project-card:nth-child(2) { transition-delay: 0.05s; }
  .project-card:nth-child(3) { transition-delay: 0.1s; }
  .project-card:nth-child(4) { transition-delay: 0.15s; }
`;
document.head.appendChild(style);