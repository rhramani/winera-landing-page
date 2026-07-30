/* ==========================================================================
   WINERA INTERNATIONAL - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* --------------------------------------------------------------------------
     1. STICKY HEADER & MOBILE NAV TOGGLE
     -------------------------------------------------------------------------- */
  const header = document.querySelector(".site-header");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Scroll Header Shadow
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggle
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      const isExpanded = navMenu.classList.contains("active");
      hamburgerBtn.setAttribute("aria-expanded", isExpanded);
      hamburgerBtn.innerHTML = isExpanded
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
    });

    // Close menu when link clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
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
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (questionBtn) {
      questionBtn.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all other items
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove("active");
        } else {
          item.classList.add("active");
        }
      });
    }
  });

  /* --------------------------------------------------------------------------
     4. CONSULTATION LEAD MODAL & FORM VALIDATION
     -------------------------------------------------------------------------- */
  const modalOverlay = document.getElementById("consultationModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const openModalBtns = document.querySelectorAll(".js-open-modal");
  const leadForm = document.getElementById("leadForm");
  const formSuccessMsg = document.getElementById("formSuccessMsg");

  // Open Modal Function
  const openModal = (e) => {
    if (e) e.preventDefault();
    if (modalOverlay) {
      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden"; // prevent scroll
    }
  };

  // Close Modal Function
  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
      if (formSuccessMsg) formSuccessMsg.style.display = "none";
      if (leadForm) leadForm.style.display = "flex";
    }
  };

  // Attach Open Listeners to CTAs
  openModalBtns.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  // Attach Close Listener
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  // Close on Backdrop Click
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close on Escape Key
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      modalOverlay &&
      modalOverlay.classList.contains("active")
    ) {
      closeModal();
    }
  });

  // Google Sheet Integration URL (Replace with your deployed Apps Script Web App URL)
  const GOOGLE_SHEET_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxF16x1hcICz5VAV7wwuva-SKRZhInDH1l1EjT1zcpHChZ5tSffZeuKprkX2idV4_iMJA/exec";

  // Form Submit Handler (Redirect to WhatsApp & Save to Google Sheet)
  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("leadName");
      const whatsappInput = document.getElementById("leadWhatsapp");
      const cityInput = document.getElementById("leadCity");

      const name = nameInput ? nameInput.value.trim() : "";
      const whatsapp = whatsappInput ? whatsappInput.value.trim() : "";
      const city = cityInput ? cityInput.value.trim() : "";

      // 1. Send data to Google Sheet (if URL is set)
      if (GOOGLE_SHEET_SCRIPT_URL) {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("whatsapp", whatsapp);
        formData.append("city", city);
        formData.append("timestamp", new Date().toLocaleString());

        fetch(GOOGLE_SHEET_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: formData,
        }).catch((err) => console.error("Error saving to Google Sheet:", err));
      }

      // 2. Track Meta Pixel Lead Event
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", {
          content_name: "Consultation Form Submission",
          city: city || "Not Specified"
        });
      }

      // 3. Prepare and Open WhatsApp link
      const targetNumber = "919157873576";

      let message = `Hello Winera International,\n\nI would like to book a Free Consultation.\n\n*Name:* ${name}\n*WhatsApp Number:* ${whatsapp}`;
      if (city) {
        message += `\n*City:* ${city}`;
      }

      const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;

      // Show inline success message
      if (formSuccessMsg) {
        leadForm.style.display = "none";
        formSuccessMsg.style.display = "flex";
      }

      // Reset form
      leadForm.reset();

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, "_blank");

      // Auto close modal after 3 seconds
      setTimeout(() => {
        closeModal();
      }, 3000);
    });
  }

  /* --------------------------------------------------------------------------
     5. META PIXEL SECTION DWELL TIME & ENGAGEMENT TRACKER
     Tracks how many seconds visitors spend reading each section
     -------------------------------------------------------------------------- */
  const sectionTimers = {};

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const secElement = entry.target;
        const sectionName =
          secElement.id ||
          secElement.getAttribute("data-section") ||
          secElement.className.split(" ")[0] ||
          "unnamed-section";

        if (entry.isIntersecting) {
          // Record start timestamp when section becomes 40%+ visible
          sectionTimers[sectionName] = Date.now();
        } else {
          // Calculate time spent when user scrolls out of section
          if (sectionTimers[sectionName]) {
            const durationSeconds = Math.round(
              (Date.now() - sectionTimers[sectionName]) / 1000
            );

            // Track event if visitor spent 4+ seconds in section
            if (durationSeconds >= 4) {
              console.log(
                `[Meta Pixel] Spent ${durationSeconds}s in section: ${sectionName}`
              );

              if (typeof window.fbq === "function") {
                window.fbq("trackCustom", "SectionTimeSpent", {
                  section: sectionName,
                  duration_seconds: durationSeconds,
                });
              }
            }
            delete sectionTimers[sectionName];
          }
        }
      });
    },
    { threshold: 0.4 } // Trigger when 40% of section is in viewport
  );

  // Observe all sections on the page
  document.querySelectorAll("section").forEach((sec) => {
    sectionObserver.observe(sec);
  });
});

