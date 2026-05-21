/* ----------------------------------------------------
   L'Aroma Espresso - Interactive JavaScript
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Header & Scroll Spy Active Links
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  const handleScroll = () => {
    // Toggle sticky navbar background
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy active navigation link highlighting
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      // Offset by navbar height (approx 80px) for precise triggering
      if (window.scrollY >= sectionTop - 120) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger immediately in case page loads scrolled down


  // ==========================================
  // 2. Mobile Responsive Burger Menu
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

  const toggleMobileMenu = () => {
    mobileToggle.classList.toggle('open');
    mobileMenuOverlay.classList.toggle('open');
    // Lock body scrolling when overlay is active
    if (mobileMenuOverlay.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when a nav link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenuOverlay.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });


  // ==========================================
  // 3. Specialty Menu Tab Switcher
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const categoryPanes = document.querySelectorAll('.menu-category-pane');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedCategory = button.getAttribute('data-tab');

      // Update active state of buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Switch active tab pane with smooth fade transition
      categoryPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.getAttribute('id') === `tab-${selectedCategory}`) {
          // Micro timeout to allow clean display toggling and opacity fade
          pane.classList.add('active');
        }
      });
    });
  });


  // ==========================================
  // 4. Testimonials Review Slider / Carousel
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let currentSlideIndex = 0;
  let autoplayInterval;

  const showSlide = (index) => {
    // Handle bounds
    if (index >= slides.length) {
      currentSlideIndex = 0;
    } else if (index < 0) {
      currentSlideIndex = slides.length - 1;
    } else {
      currentSlideIndex = index;
    }

    // Toggle active slide
    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlideIndex].classList.add('active');

    // Toggle active dot
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentSlideIndex].classList.add('active');
  };

  const nextSlide = () => {
    showSlide(currentSlideIndex + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlideIndex - 1);
  };

  // Click controls
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  // Click dots
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      resetAutoplay();
    });
  });

  // Autoplay Rotation Timer
  const startAutoplay = () => {
    autoplayInterval = setInterval(nextSlide, 6000); // Rotate every 6 seconds
  };

  const resetAutoplay = () => {
    clearInterval(autoplayInterval);
    startAutoplay();
  };

  startAutoplay();


  // ==========================================
  // 5. Scroll Reveal Intersection Observer
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once shown to prevent repeated triggers
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // ==========================================
  // 6. Reservation Modal Open / Close Logic
  // ==========================================
  const reserveModal = document.getElementById('reserve-modal');
  const openReserveBtns = [
    document.getElementById('open-reserve-btn'),
    document.getElementById('mobile-reserve-btn')
  ];
  const closeReserveBtn = document.getElementById('close-reserve-btn');

  const openModal = () => {
    reserveModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock scrolling
    
    // Auto-set the date input to tomorrow's date by default
    const dateInput = document.getElementById('res-date');
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }
  };

  const closeModal = () => {
    reserveModal.classList.remove('open');
    document.body.style.overflow = ''; // Unlock scrolling
  };

  openReserveBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', openModal);
  });

  if (closeReserveBtn) {
    closeReserveBtn.addEventListener('click', closeModal);
  }

  // Close on backdrop overlay click
  reserveModal.addEventListener('click', (e) => {
    if (e.target === reserveModal) {
      closeModal();
    }
  });

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reserveModal.classList.contains('open')) {
      closeModal();
    }
  });


  // ==========================================
  // 7. Interactive Form Handlers (Simulated)
  // ==========================================

  // A. Reservation Form Submission
  const resForm = document.getElementById('reservation-form');
  const resStatus = document.getElementById('reservation-status');

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = resForm.querySelector('button[type="submit"]');
      const nameVal = document.getElementById('res-name').value;
      const dateVal = document.getElementById('res-date').value;
      const timeVal = document.getElementById('res-time').value;
      const guestsVal = document.getElementById('res-guests').value;

      // Loading state styling
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Reserving...';
      resStatus.className = 'form-status';
      resStatus.textContent = '';

      // Simulate API verification
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Output luxury confirmation
        resStatus.className = 'form-status success';
        resStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${nameVal}! We have reserved a table for <strong>${guestsVal} guests</strong> on <strong>${dateVal}</strong> at <strong>${timeVal}</strong>. A confirmation email has been dispatched.`;
        
        // Reset form details
        resForm.reset();
        
        // Automatically close modal after 4 seconds
        setTimeout(() => {
          closeModal();
          // Reset status text so it's clean for next time
          setTimeout(() => {
            resStatus.innerHTML = '';
          }, 500);
        }, 4000);

      }, 1800);
    });
  }

  // B. Newsletter Form Submission
  const newsForm = document.getElementById('newsletter-form');
  const newsStatus = document.getElementById('newsletter-status');

  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = newsForm.querySelector('button[type="submit"]');
      const emailVal = document.getElementById('news-email').value;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Joining...';
      newsStatus.className = 'form-status';
      newsStatus.textContent = '';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Join Club';
        
        newsStatus.className = 'form-status success';
        newsStatus.innerHTML = `<i class="fa-solid fa-check"></i> Welcome, <strong>${emailVal}</strong>! Check your inbox for your 10% discount voucher.`;
        
        newsForm.reset();
        
        // Fade out status after 5 seconds
        setTimeout(() => {
          newsStatus.innerHTML = '';
        }, 5000);
      }, 1200);
    });
  }

  // C. Contact Message Form Submission
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const nameVal = document.getElementById('contact-name').value;

      submitBtn.disabled = true;
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Sending Message...';
      contactStatus.className = 'form-status';
      contactStatus.textContent = '';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;

        contactStatus.className = 'form-status success';
        contactStatus.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Thank you, <strong>${nameVal}</strong>! Your message has been safely received. We will respond within 24 hours.`;

        contactForm.reset();

        setTimeout(() => {
          contactStatus.innerHTML = '';
        }, 6000);
      }, 1500);
    });
  }

});
