document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.getElementById('header-nav');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = navMenu.classList.toggle('active');
      hamburgerBtn.classList.toggle('active');
      
      hamburgerBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          hamburgerBtn.classList.remove('active');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (hamburgerBtn) {
          hamburgerBtn.classList.remove('active');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  const updateOnScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }

    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    const sections = document.querySelectorAll('.group-div[id]');
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  updateOnScroll();
  window.addEventListener('scroll', updateOnScroll, { passive: true });

  const animatedSegments = document.querySelectorAll('.segment-1, .segment-2, .segment-3, .segment-4');

  if (animatedSegments.length > 0 && 'IntersectionObserver' in window) {
    const segmentObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            segmentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    animatedSegments.forEach((segment) => segmentObserver.observe(segment));
  } else {
    animatedSegments.forEach((segment) => segment.classList.add('in-view'));
  }

  const segment1 = document.querySelector('.segment-1');
  const slides = document.querySelectorAll('.segment-1 .slide-img');

  if (segment1 && slides.length > 0) {
    let slideInterval = null;
    let currentSlide = 0;

    const startSlideshow = () => {
      if (slideInterval) return;
      slideInterval = setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
      }, 4000);
    };

    if ('IntersectionObserver' in window) {
      const slideObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startSlideshow();
            } else if (slideInterval) {
              clearInterval(slideInterval);
              slideInterval = null;
            }
          });
        },
        { threshold: 0.25 }
      );
      slideObserver.observe(segment1);
    } else {
      startSlideshow();
    }
  }

  const hoverImgCards = document.querySelectorAll('.hover-img-card');

  hoverImgCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      const segment = card.closest('.segment-2, .segment-4');
      if (!segment?.classList.contains('in-view')) return;

      const href = card.getAttribute('href');
      if (href && href !== '#') return;

      e.preventDefault();
      card.classList.toggle('is-active');
    });
  });

  // Logo berganti berkala: fu.png <-> fu.gif
  const logoImg = document.getElementById('logo-img');

  if (logoImg) {
    const staticSrc = logoImg.dataset.static || 'fu.png';
    const gifSrc = logoImg.dataset.gif || 'fu.gif';

    const STATIC_DURATION = 6000; // durasi tampil fu.png (ms)
    const GIF_DURATION = 3000;    // durasi tampil fu.gif (ms)

    const runLogoCycle = () => {
      setTimeout(() => {
        logoImg.src = gifSrc;
        setTimeout(() => {
          logoImg.src = staticSrc;
          runLogoCycle();
        }, GIF_DURATION);
      }, STATIC_DURATION);
    };

    runLogoCycle();
  }
});