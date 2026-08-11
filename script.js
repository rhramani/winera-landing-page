document.addEventListener("DOMContentLoaded", () => {
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
if (window.scrollY > 20) {
header.classList.add("scrolled");
} else {
header.classList.remove("scrolled");
}
}, { passive: true });
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
const questionBtn = item.querySelector(".faq-question");
if (questionBtn) {
questionBtn.addEventListener("click", () => {
const isActive = item.classList.contains("active");
faqItems.forEach((otherItem) => {
if (otherItem !== item) {
otherItem.classList.remove("active");
}
});
if (isActive) {
item.classList.remove("active");
} else {
item.classList.add("active");
}
});
}
});
const modalOverlay = document.getElementById("consultationModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const openModalBtns = document.querySelectorAll(".js-open-modal");
const leadForm = document.getElementById("leadForm");
const formSuccessMsg = document.getElementById("formSuccessMsg");
const openModal = (e) => {
if (e) e.preventDefault();
if (modalOverlay) {
modalOverlay.classList.add("active");
document.body.style.overflow = "hidden";
}
};
const closeModal = () => {
if (modalOverlay) {
modalOverlay.classList.remove("active");
document.body.style.overflow = "";
if (formSuccessMsg) formSuccessMsg.style.display = "none";
if (leadForm) leadForm.style.display = "flex";
}
};
openModalBtns.forEach((btn) => {
btn.addEventListener("click", openModal);
});
if (modalCloseBtn) {
modalCloseBtn.addEventListener("click", closeModal);
}
if (modalOverlay) {
modalOverlay.addEventListener("click", (e) => {
if (e.target === modalOverlay) {
closeModal();
}
});
}
document.addEventListener("keydown", (e) => {
if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("active")) {
closeModal();
}
});
const GOOGLE_SHEET_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxF16x1hcICz5VAV7wwuva-SKRZhInDH1l1EjT1zcpHChZ5tSffZeuKprkX2idV4_iMJA/exec";

const nameInputEl = document.getElementById("leadName");
if (nameInputEl) {
  nameInputEl.addEventListener("input", () => {
    nameInputEl.value = nameInputEl.value.replace(/[^a-zA-Z\s]/g, "");
  });
}

const whatsappInputEl = document.getElementById("leadWhatsapp");
if (whatsappInputEl) {
  whatsappInputEl.addEventListener("input", () => {
    whatsappInputEl.value = whatsappInputEl.value.replace(/[^0-9]/g, "").slice(0, 10);
  });
}

const cityInputEl = document.getElementById("leadCity");
if (cityInputEl) {
  cityInputEl.addEventListener("input", () => {
    cityInputEl.value = cityInputEl.value.replace(/[^a-zA-Z\s]/g, "");
  });
}

if (leadForm) {
leadForm.addEventListener("submit", (e) => {
e.preventDefault();
const nameInput = document.getElementById("leadName");
const whatsappInput = document.getElementById("leadWhatsapp");
const cityInput = document.getElementById("leadCity");
const name = nameInput ? nameInput.value.trim() : "";
const whatsappRaw = whatsappInput ? whatsappInput.value.trim() : "";
const whatsapp = whatsappRaw.replace(/[^0-9]/g, "");
const city = cityInput ? cityInput.value.trim() : "";

if (!name) {
if (nameInput) nameInput.focus();
return;
}

if (whatsapp.length !== 10) {
alert("Please enter a valid 10-digit mobile number.");
if (whatsappInput) whatsappInput.focus();
return;
}

if (!city) {
if (cityInput) cityInput.focus();
return;
}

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
if (typeof window.fbq === "function") {
window.fbq("track", "Lead", {
content_name: "Consultation Form Submission",
city: city || "Not Specified",
});
}
if (typeof window.gtag === "function") {
window.gtag("event", "conversion", {
send_to: "AW-18360237960/8-plCPKl-9gcEIj_67JE",
value: 1.0,
currency: "INR",
});
}
const targetNumber = "919157873576";
let message = `Hello Winera International,\n\nI would like to book a Free Consultation.\n\n*Name:* ${name}\n*WhatsApp Number:* ${whatsapp}`;
if (city) {
message += `\n*City:* ${city}`;
}
const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
if (formSuccessMsg) {
leadForm.style.display = "none";
formSuccessMsg.style.display = "flex";
}
leadForm.reset();
window.open(whatsappUrl, "_blank");
setTimeout(() => {
closeModal();
}, 3000);
});
}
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
sectionTimers[sectionName] = Date.now();
} else {
if (sectionTimers[sectionName]) {
const durationSeconds = Math.round(
(Date.now() - sectionTimers[sectionName]) / 1000
);
if (durationSeconds >= 4) {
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
{ threshold: 0.4 }
);
document.querySelectorAll("section").forEach((sec) => {
sectionObserver.observe(sec);
});
});