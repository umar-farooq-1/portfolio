// ==============================
// Portfolio Website Interactions
// ==============================

document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.querySelector('.loading-screen');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const scrollTopBtn = document.querySelector('.scroll-top');
  const progressBar = document.querySelector('.scroll-progress');
  const counters = document.querySelectorAll('[data-count]');
  const skillBars = document.querySelectorAll('.skill-bar span');
  const contactForm = document.querySelector('.contact-form');
  const formMessage = document.querySelector('.form-message');

  // Loading screen removal
  window.addEventListener('load', () => {
    loadingScreen.classList.add('hidden');
    document.body.classList.add('loaded');
  });

  // Initialize AOS
  AOS.init({
    duration: 900,
    once: true,
    offset: 80,
  });

  // Typed.js hero animation
  new Typed('.typing', {
    strings: ['Future Full Stack Developer', 'Software Engineering Student', 'Web Developer'],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 700,
    loop: true,
  });

  // Particles.js background
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 70, density: { enable: true, value_area: 900 } },
        color: { value: '#bfa181' },
        shape: { type: 'circle' },
        opacity: { value: 0.45, random: true },
        size: { value: 2.5, random: true },
        line_linked: { enable: true, distance: 150, color: '#4a6fa5', opacity: 0.3, width: 1 },
        move: { enable: true, speed: 1.5, direction: 'none', random: true, straight: false, out_mode: 'out' },
      },
      interactivity: {
        detectsOn: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
        modes: { grab: { distance: 180, line_linked: { opacity: 0.5 } }, push: { particles_nb: 3 } },
      },
      retina_detect: true,
    });
  }

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('open');
  });

  navAnchors.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${entry.target.id}`);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));

  // Scroll progress and scroll-to-top button
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? (scrollTop / height) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    scrollTopBtn.classList.toggle('show', scrollTop > 560);
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Animated counters
  const animateCounters = () => {
    counters.forEach((counter) => {
      const target = Number(counter.getAttribute('data-count'));
      let current = 0;
      const step = target / 34;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current);
        }
      }, 40);
    });
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.6 }
  );

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    counterObserver.observe(statsSection);
  }

  // Skill bars animation
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillBars.forEach((bar) => {
            const width = bar.getAttribute('data-width');
            bar.style.width = `${width}%`;
          });
          skillObserver.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );

  const skillsSection = document.querySelector('#skills');
  if (skillsSection) {
    skillObserver.observe(skillsSection);
  }

  // Contact form submission handling
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.querySelector('input[name="name"]').value.trim();
    formMessage.textContent = `Thank you, ${name || 'there'}! Your message has been received.`;
    contactForm.reset();
  });
});
