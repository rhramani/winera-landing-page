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
     2. CONTINUOUS ROTATION TRACKS
     Note: What We Build, Testimonials, and Products We Serve sections now run
     on CSS marquee animations (@keyframes) for smooth infinite rotation.
     -------------------------------------------------------------------------- */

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

  // Form Submit Handler (Redirect to WhatsApp)
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('leadName');
      const whatsappInput = document.getElementById('leadWhatsapp');
      const cityInput = document.getElementById('leadCity');

      const name = nameInput ? nameInput.value.trim() : '';
      const whatsapp = whatsappInput ? whatsappInput.value.trim() : '';
      const city = cityInput ? cityInput.value.trim() : '';

      const targetNumber = '919510859519';
      
      let message = `Hello Winera International,\n\nI would like to book a Free Consultation.\n\n*Name:* ${name}\n*WhatsApp Number:* ${whatsapp}`;
      if (city) {
        message += `\n*City:* ${city}`;
      }

      const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');

      // Reset form and close modal
      leadForm.reset();
      closeModal();
    });
  }

});
