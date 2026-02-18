/* --- PREMIUM INTERACTIVITY --- */

// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Optional: Stop observing once revealed
      // revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));


// --- Sticky Header with Glassmorphism ---
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


// --- Mobile Navigation ---
const menuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');
let isMenuOpen = false;

menuBtn.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  navList.classList.toggle('active');

  // Icon Toggle
  menuBtn.innerHTML = isMenuOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});


// --- Hero Carousel (Optimized) ---
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-slide');
const nextBtn = document.querySelector('.next-slide');
let currentSlide = 0;
const slideInterval = 6000;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));

  // Handle wrapping
  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;

  slides[currentSlide].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

// Auto Play
let autoPlay = setInterval(nextSlide, slideInterval);

// Manual Controls (Reset Timer)
nextBtn.addEventListener('click', () => {
  nextSlide();
  clearInterval(autoPlay);
  autoPlay = setInterval(nextSlide, slideInterval);
});

prevBtn.addEventListener('click', () => {
  prevSlide();
  clearInterval(autoPlay);
  autoPlay = setInterval(nextSlide, slideInterval);
});


// --- Animated Counters ---
const statNumbers = document.querySelectorAll('.stat-number');
let statsStarted = false;

function animateStats() {
  statNumbers.forEach(num => {
    const target = +num.getAttribute('data-target');
    const speed = 200; // Lower is faster
    const increment = target / speed;

    let current = 0;
    const updateCount = () => {
      if (current < target) {
        current += increment;
        num.innerText = Math.ceil(current);
        requestAnimationFrame(updateCount);
      } else {
        num.innerText = target + "+";
      }
    };
    updateCount();
  });
}

// Trigger stats when visible
const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsStarted) {
    animateStats();
    statsStarted = true;
  }
});

if (statsSection) statsObserver.observe(statsSection);


// --- FAQ Accordion ---
const accordions = document.querySelectorAll('.accordion-item');

accordions.forEach(acc => {
  acc.querySelector('.accordion-header').addEventListener('click', () => {

    // Close others
    accordions.forEach(other => {
      if (other !== acc) other.classList.remove('active');
    });

    // Toggle current
    acc.classList.toggle('active');
  });
});


// --- Form Submission (Simulation) ---
const form = document.getElementById('leadForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerText;

    btn.innerText = "Processing...";
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Request Sent';
      btn.style.background = "#28a745"; // Success Green

      setTimeout(() => {
        form.reset();
        btn.innerText = originalText;
        btn.style.background = ""; // Reset
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}
