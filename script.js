/* ==========================================================================
   WINERA INTERNATIONAL - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. STICKY HEADER & MOBILE NAV TOGGLE
     -------------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll Header Shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      hamburgerBtn.setAttribute('aria-expanded', isExpanded);
      hamburgerBtn.innerHTML = isExpanded 
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>` 
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
    });

    // Close menu when link clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburgerBtn) {
          hamburgerBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. WHAT WE BUILD GALLERY CAROUSEL
     -------------------------------------------------------------------------- */
  const track = document.getElementById('galleryTrack');
  const prevBtn = document.getElementById('galleryPrevBtn');
  const nextBtn = document.getElementById('galleryNextBtn');

  if (track && prevBtn && nextBtn) {
    let currentScroll = 0;
    
    const getCardWidth = () => {
      const card = track.querySelector('.gallery-frame-card');
      if (!card) return 320;
      const gap = parseFloat(window.getComputedStyle(track).gap) || 20;
      return card.getBoundingClientRect().width + gap;
    };

    const getMaxScroll = () => {
      const containerWidth = track.parentElement.clientWidth;
      return Math.max(0, track.scrollWidth - containerWidth);
    };

    const updatePosition = () => {
      const maxScroll = getMaxScroll();
      if (currentScroll > maxScroll + 5) currentScroll = 0;
      if (currentScroll < 0) currentScroll = maxScroll;
      track.style.transform = `translateX(-${currentScroll}px)`;
    };

    nextBtn.addEventListener('click', () => {
      const cardWidth = getCardWidth();
      const maxScroll = getMaxScroll();
      if (currentScroll >= maxScroll - 5) {
        currentScroll = 0;
      } else {
        currentScroll = Math.min(currentScroll + cardWidth, maxScroll);
      }
      track.style.transform = `translateX(-${currentScroll}px)`;
    });

    prevBtn.addEventListener('click', () => {
      const cardWidth = getCardWidth();
      const maxScroll = getMaxScroll();
      if (currentScroll <= 5) {
        currentScroll = maxScroll;
      } else {
        currentScroll = Math.max(0, currentScroll - cardWidth);
      }
      track.style.transform = `translateX(-${currentScroll}px)`;
    });

    window.addEventListener('resize', () => {
      currentScroll = 0;
      track.style.transform = `translateX(0px)`;
    });

    // Touch Swipe Handling
    let startX = 0;
    let isDragging = false;

    track.parentElement.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    track.parentElement.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;

      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          nextBtn.click();
        } else {
          prevBtn.click();
        }
      }
    }, { passive: true });

    // Auto slide every 6 seconds
    let autoSlideInterval = setInterval(() => {
      nextBtn.click();
    }, 6000);

    // Pause on hover
    const carouselContainer = document.querySelector('.gallery-carousel-wrapper');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
      carouselContainer.addEventListener('mouseleave', () => {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => nextBtn.click(), 6000);
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. FAQ ACCORDION TOGGLE
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
        } else {
          item.classList.add('active');
        }
      });
    }
  });

  /* --------------------------------------------------------------------------
     4. CONSULTATION LEAD MODAL & FORM VALIDATION
     -------------------------------------------------------------------------- */
  const modalOverlay = document.getElementById('consultationModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const openModalBtns = document.querySelectorAll('.js-open-modal');
  const leadForm = document.getElementById('leadForm');
  const formSuccessMsg = document.getElementById('formSuccessMsg');

  // Open Modal Function
  const openModal = (e) => {
    if (e) e.preventDefault();
    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent scroll
    }
  };

  // Close Modal Function
  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
      if (formSuccessMsg) formSuccessMsg.style.display = 'none';
      if (leadForm) leadForm.style.display = 'flex';
    }
  };

  // Attach Open Listeners to CTAs
  openModalBtns.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  // Attach Close Listener
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Close on Backdrop Click
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close on Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Form Submit Handler
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = leadForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Submitting...';
      submitBtn.disabled = true;

      // Simulate API submit delay
      setTimeout(() => {
        leadForm.style.display = 'none';
        if (formSuccessMsg) {
          formSuccessMsg.style.display = 'block';
        }
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        leadForm.reset();
      }, 1000);
    });
  }

  /* --------------------------------------------------------------------------
     TESTIMONIAL SLIDER — page switcher (4 pages of 3 cards each)
     -------------------------------------------------------------------------- */
  const testimonialPages = document.querySelectorAll('.testimonial-page');
  const sliderDots       = document.querySelectorAll('.slider-dot');
  const prevArrow        = document.getElementById('testimonialPrev');
  const nextArrow        = document.getElementById('testimonialNext');

  if (testimonialPages.length > 0) {
    let currentPage = 0;
    const total = testimonialPages.length;

    // Arrow SVG paths
    const leftSVGPath  = 'M9 2L4 7L9 12';
    const rightSVGPath = 'M5 2L10 7L5 12';

    const setArrowColors = (activeDirection) => {
      // 'right' = right arrow blue, left grey
      // 'left'  = left arrow blue, right grey
      if (!prevArrow || !nextArrow) return;

      if (activeDirection === 'right') {
        prevArrow.classList.remove('arrow-active');
        nextArrow.classList.add('arrow-active');
      } else {
        nextArrow.classList.remove('arrow-active');
        prevArrow.classList.add('arrow-active');
      }
    };

    const showPage = (index, direction) => {
      currentPage = (index + total) % total;

      // Show only the active page (full card — backdrop + content)
      testimonialPages.forEach((page, i) => {
        page.classList.toggle('active', i === currentPage);
      });

      // Update active dot
      sliderDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentPage);
      });

      // Swap arrow colors based on which direction was clicked
      if (direction) setArrowColors(direction);
    };

    // Dot clicks — reset arrows to default (right=blue)
    sliderDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showPage(i, i >= currentPage ? 'right' : 'left');
      });
    });

    // Arrow clicks
    if (prevArrow) prevArrow.addEventListener('click', () => showPage(currentPage - 1, 'left'));
    if (nextArrow) nextArrow.addEventListener('click', () => showPage(currentPage + 1, 'right'));

    // Initial state: right arrow is blue by default
    if (nextArrow) nextArrow.classList.add('arrow-active');
  }


  /* --------------------------------------------------------------------------
     PRODUCTS WE SERVE — Carousel (4 cards, index-based)
     -------------------------------------------------------------------------- */
  const pwsTrack   = document.getElementById('pwsTrack');
  const pwsPrev    = document.getElementById('pwsPrevBtn');
  const pwsNext    = document.getElementById('pwsNextBtn');
  const pwsDotEls  = document.querySelectorAll('.pws-dot');

  if (pwsTrack && pwsPrev && pwsNext) {
    const CARDS_VISIBLE = 4;
    const totalCards    = pwsTrack.querySelectorAll('.pws-card').length;
    let pwsCurrent      = 0;

    const getPwsCardWidth = () => {
      const card = pwsTrack.querySelector('.pws-card');
      if (!card) return 0;
      const gap = parseFloat(window.getComputedStyle(pwsTrack).gap) || 24;
      return card.getBoundingClientRect().width + gap;
    };

    const movePws = (index) => {
      pwsCurrent = Math.max(0, Math.min(index, totalCards - CARDS_VISIBLE));
      const offset = pwsCurrent * getPwsCardWidth();
      pwsTrack.style.transform = `translateX(-${offset}px)`;

      pwsDotEls.forEach((dot, i) => {
        dot.classList.toggle('active', i === pwsCurrent);
      });
    };

    pwsNext.addEventListener('click', () => {
      movePws(pwsCurrent < totalCards - CARDS_VISIBLE ? pwsCurrent + 1 : 0);
      pwsNext.classList.add('arrow-active');
      pwsPrev.classList.remove('arrow-active');
    });

    pwsPrev.addEventListener('click', () => {
      movePws(pwsCurrent > 0 ? pwsCurrent - 1 : totalCards - CARDS_VISIBLE);
      pwsPrev.classList.add('arrow-active');
      pwsNext.classList.remove('arrow-active');
    });

    pwsDotEls.forEach((dot, i) => {
      dot.addEventListener('click', () => movePws(i));
    });

    window.addEventListener('resize', () => movePws(0));

    // Touch swipe
    let pwsStartX = 0;
    pwsTrack.parentElement.addEventListener('touchstart', e => {
      pwsStartX = e.touches[0].clientX;
    }, { passive: true });
    pwsTrack.parentElement.addEventListener('touchend', e => {
      const diff = pwsStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? pwsNext.click() : pwsPrev.click();
    }, { passive: true });
  }

});
