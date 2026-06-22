const loader = document.getElementById('loader');
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = document.querySelectorAll('section[id]');
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hidden'), 450);
});

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 30);
  backToTop.classList.toggle('show', window.scrollY > 500);

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

// Animasi angka persen pada bagian Skills
const skillCounterCards = document.querySelectorAll('.skill-card[data-percent]');

function animateSkillNumber(numberElement, targetNumber, duration = 1500) {
  let startNumber = 0;
  const startTime = performance.now();

  function updateNumber(currentTime) {
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / duration, 1);

    // Biar animasinya lebih smooth
    const easeOut = 1 - Math.pow(1 - progress, 3);

    const currentNumber = Math.floor(startNumber + (targetNumber - startNumber) * easeOut);
    numberElement.textContent = currentNumber + '%';

    if (progress < 1) {
      requestAnimationFrame(updateNumber);
    } else {
      numberElement.textContent = targetNumber + '%';
    }
  }

  requestAnimationFrame(updateNumber);
}

const skillCounterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const skillCard = entry.target;
      const targetNumber = parseInt(skillCard.getAttribute('data-percent'));
      const numberElement = skillCard.querySelector('.skill-number');

      if (!skillCard.classList.contains('counted')) {
        animateSkillNumber(numberElement, targetNumber);
        skillCard.classList.add('counted');
      }

      skillCounterObserver.unobserve(skillCard);
    }
  });
}, {
  threshold: 0.35
});

skillCounterCards.forEach((card) => {
  skillCounterObserver.observe(card);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

reveals.forEach(item => observer.observe(item));
window.addEventListener('scroll', onScroll);
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
onScroll();

// Portfolio carousel
const workCarousel = document.getElementById('workCarousel');
const prevWork = document.getElementById('prevWork');
const nextWork = document.getElementById('nextWork');

if (workCarousel && prevWork && nextWork) {
  nextWork.addEventListener('click', () => {
    workCarousel.scrollBy({
      left: 390,
      behavior: 'smooth'
    });
  });

  prevWork.addEventListener('click', () => {
    workCarousel.scrollBy({
      left: -390,
      behavior: 'smooth'
    });
  });

  // Drag pakai mouse
  let isDragging = false;
  let startX;
  let scrollLeft;

  workCarousel.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - workCarousel.offsetLeft;
    scrollLeft = workCarousel.scrollLeft;
  });

  workCarousel.addEventListener('mouseleave', () => {
    isDragging = false;
  });

  workCarousel.addEventListener('mouseup', () => {
    isDragging = false;
  });

  workCarousel.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();

    const x = e.pageX - workCarousel.offsetLeft;
    const walk = (x - startX) * 1.4;
    workCarousel.scrollLeft = scrollLeft - walk;
  });
}