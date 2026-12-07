const SHIVAPUTRA_WHATSAPP = "917338939339";

const IS_IN_PAGES = /\/pages\//i.test(window.location.pathname);
const ROOT_PREFIX = IS_IN_PAGES ? '../' : '';

const PAGE_ROUTES = {
  'home': 'index.html',
  'urbania': 'pages/urbania-rental-chennai.html',
  'force-urbania': 'pages/urbania-rental-chennai.html',
  'local-rental': 'pages/local-rental-chennai.html',
  'local': 'pages/local-rental-chennai.html',
  'cab-rental': 'pages/local-rental-chennai.html',
  'car-rental': 'pages/local-rental-chennai.html',
  'airport': 'pages/local-rental-chennai.html',
  'outstation-packages': 'pages/outstation-cab-packages-chennai.html',
  'holiday-packages': 'pages/holiday-tour-packages-chennai.html',
  'tirupati-packages': 'pages/chennai-to-tirupati-car-packages.html',
  'temple-packages': 'pages/temple-tour-packages-chennai.html',
  'packages': 'pages/tour-packages-chennai.html',
  'corporate': 'pages/corporate-car-rental-chennai.html',
  'about': 'pages/about-us.html',
  'contact': 'pages/contact-us.html',
  'terms': 'pages/contact-us.html#terms-section',
  'terms-section': 'pages/contact-us.html#terms-section'
};

// 1. Multi-Page Router (navigates to standalone page URLs or scrolls if already on page)
function showPage(pageId) {
  let actualPageId = pageId;
  if (typeof actualPageId === 'string') {
    if (actualPageId.startsWith('#page-')) actualPageId = actualPageId.replace('#page-', '');
    else if (actualPageId.startsWith('page-')) actualPageId = actualPageId.replace('page-', '');
    else if (actualPageId.startsWith('#')) actualPageId = actualPageId.replace('#', '');
  }

  const targetEl = document.getElementById('page-' + actualPageId);
  if (targetEl) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const targetUrl = PAGE_ROUTES[actualPageId] || 'index.html';
  window.location.href = ROOT_PREFIX + targetUrl;
}

// Package Category Switcher
function filterPackages(category) {
  switchTourTab(category);
}

function switchTourTab(category) {
  if (category === 'holiday') {
    showPage('holiday-packages');
  } else if (category === 'tirupati') {
    showPage('tirupati-packages');
  } else if (category === 'outstation') {
    showPage('outstation-packages');
  } else if (category === 'temple') {
    showPage('temple-packages');
  } else {
    showPage(category);
  }
}

function handleDrawerSubNav(category) {
  toggleMobileMenu(false);
  switchTourTab(category);
}

// 3. Central WhatsApp Link Dispatcher
function sendToWhatsApp(message) {
  const encodedMsg = encodeURIComponent(message);
  const url = `https://wa.me/${SHIVAPUTRA_WHATSAPP}?text=${encodedMsg}`;
  window.open(url, '_blank');
}

function openDirectWhatsApp(context) {
  sendToWhatsApp(`Hello Shivaputhra Travels! I would like to inquire about: ${context}`);
}

// 4. Package Pricing Query Trigger
function enquirePackage(packageName) {
  const msg = `Hello Shivaputhra Travels! I am interested in booking the "${packageName}". Please share the pricing details, inclusions, and available vehicle options.`;
  sendToWhatsApp(msg);
}

// 5. Vehicle Pricing Query Trigger
function enquireVehicle(vehicleName) {
  const msg = `Hello Shivaputhra Travels! I would like to know the rental pricing and availability for your "${vehicleName}".`;
  sendToWhatsApp(msg);
}

// 5.5 Category Tour Packages Switcher for Plan Your Journey
const BOOKING_TOUR_OPTIONS = {
  tirupati: [
    { val: "Chennai to Tirupati 1 Day (All-Inclusive with Food & 300 Tickets)", label: "Chennai to Tirupati 1 Day (Food + 300 Tickets + Transport)" },
    { val: "Chennai to Tirupati and Padmavathi Temple (2 Days / 1 Night Transport Only)", label: "Chennai ➔ Tirupati ➔ Padmavathi (2D/1N Transport Only)" },
    { val: "Chennai to Tirupati - Padmavathi - Srikalahasti (2 Days / 1 Night Transport Only)", label: "Chennai ➔ Tirupati ➔ Padmavathi ➔ Srikalahasti (2D/1N Transport)" },
    { val: "Chennai to Sri Kalahasthi Temple Tour (1 Day / 2 Days)", label: "Chennai to Sri Kalahasthi Tour (1 Day / 2 Days)" }
  ],
  temple: [
    { val: "Grand South Indian Temple Tour (10 Days / 9 Nights)", label: "Grand South Indian Temple Tour (10 Days / 9 Nights) ⭐" },
    { val: "Chennai to Aarupadai Veedu (6 Days)", label: "Chennai to Aarupadai Veedu (6 Days)" },
    { val: "Navagraha Temple Tour (3 Days)", label: "Navagraha Temple Tour (3 Days)" },
    { val: "Thiruvannamalai Girivalam Special (1 Day)", label: "Thiruvannamalai Girivalam Special (1 Day)" },
    { val: "Kanchipuram & Mahabalipuram Temple Tour (1 Day)", label: "Kanchipuram & Mahabalipuram (1 Day)" },
    { val: "Rameshwaram & Madurai Divine Yatra (4 Days)", label: "Rameshwaram & Madurai Yatra (4 Days)" },
    { val: "Chidambaram & Kumbakonam Temple Tour (2 Days)", label: "Chidambaram & Kumbakonam (2 Days)" }
  ],
  holiday: [
    { val: "Ooty & Coonoor Hill Escape (3 Days)", label: "Ooty & Coonoor Hill Escape (3 Days)" },
    { val: "Kodaikanal Queen of Hills (3 Days)", label: "Kodaikanal Queen of Hills (3 Days)" },
    { val: "Pondicherry & ECR Beach Retreat (2 Days)", label: "Pondicherry & ECR Beach Retreat (2 Days)" },
    { val: "Munnar & Alleppey Backwaters (4 Days)", label: "Munnar & Alleppey Backwaters (4 Days)" },
    { val: "Yercaud Hill Station Getaway (2 Days)", label: "Yercaud Hill Station Getaway (2 Days)" },
    { val: "Wayanad Nature & Wildlife Tour (3 Days)", label: "Wayanad Nature & Wildlife Tour (3 Days)" }
  ],
  local: [
    { val: "Chennai Local (5 Hrs / 50 Kms)", label: "Chennai Local (5 Hrs / 50 Kms)" },
    { val: "Chennai Local Full Day (10 Hrs / 100 Kms)", label: "Chennai Local Full Day (10 Hrs / 100 Kms)" },
    { val: "Chennai Airport Transfer (Drop / Pickup)", label: "Chennai Airport Transfer (Drop / Pickup)" },
    { val: "Chennai Central / Egmore Railway Transfer", label: "Chennai Railway Transfer" }
  ],
  outstation: [
    { val: "Custom Outstation Trip (Per Km Basis)", label: "Custom Outstation Trip (Per Km Basis)" },
    { val: "Multi-City Tamil Nadu Tour", label: "Multi-City Tamil Nadu Tour" },
    { val: "Interstate South India Tour", label: "Interstate South India Tour" }
  ]
};

function setBookingCategory(category, btnElement) {
  if (btnElement) {
    document.querySelectorAll('.book-cat-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
  }
  const selectElem = document.getElementById('home-tour-type');
  if (!selectElem) return;

  const options = BOOKING_TOUR_OPTIONS[category] || BOOKING_TOUR_OPTIONS['temple'];
  const defaultOpt = `<option value="" disabled selected>-- Select Tour Package --</option>`;
  selectElem.innerHTML = defaultOpt + options.map(opt => `<option value="${opt.val}">${opt.label}</option>`).join('');
}

// 6. Plan Your Journey Form Submission
function submitHomeEnquiry() {
  const tour = document.getElementById('home-tour-type').value || "General Package Inquiry";
  const vehicle = document.getElementById('home-vehicle').value || "Vehicle to be suggested";
  const pickup = document.getElementById('home-pickup').value || "Chennai (Doorstep)";
  const date = document.getElementById('home-date').value || "Flexible / Not selected";
  const pax = document.getElementById('home-pax').value || "To be specified";

  const message = `*NEW TRIP ENQUIRY - SHIVAPUTHRA TRAVELS*\n` +
                  `━━━━━━━━━━━━━━━━━━━━━━\n` +
                  `🛕 *Package / Route:* ${tour}\n` +
                  `🚗 *Vehicle Preference:* ${vehicle}\n` +
                  `📍 *Pickup Location:* ${pickup}\n` +
                  `📅 *Date of Journey:* ${date}\n` +
                  `👥 *Passengers:* ${pax}\n` +
                  `━━━━━━━━━━━━━━━━━━━━━━\n` +
                  `Please share vehicle availability and the all-inclusive pricing quote.`;

  sendToWhatsApp(message);
}

// 7. Corporate Form Submission
function submitCorporateEnquiry() {
  const company = document.getElementById('corp-company')?.value || "Not specified";
  const person = document.getElementById('corp-name')?.value || "Corporate Representative";
  const email = document.getElementById('corp-email')?.value || "Not specified";
  const phone = document.getElementById('corp-phone')?.value || "Not specified";
  const fleet = document.getElementById('corp-fleet')?.value || "Executive Fleet";
  const req = document.getElementById('corp-req')?.value || "Fleet Rates & Tariff";

  const msg = `*CORPORATE MOBILITY ENQUIRY - SHIVAPUTHRA TRAVELS*\n` +
              `━━━━━━━━━━━━━━━━━━━━━━\n` +
              `🏢 *Company:* ${company}\n` +
              `👤 *Contact Person:* ${person}\n` +
              `✉️ *Work Email:* ${email}\n` +
              `📞 *Phone / WhatsApp:* ${phone}\n` +
              `🚗 *Fleet Required:* ${fleet}\n` +
              `📋 *Requirement Scope:* ${req}\n` +
              `━━━━━━━━━━━━━━━━━━━━━━\n` +
              `Please share your official corporate rate card and GST monthly account credit terms.`;
  sendToWhatsApp(msg);
}

// 7b. Contact Us Form Submission
function handleContactSubmit(event) {
  if (event) event.preventDefault();
  const name = document.getElementById('contact-name')?.value || "Customer";
  const phone = document.getElementById('contact-phone')?.value || "Not specified";
  const service = document.getElementById('contact-service')?.value || "General Query";
  const msgText = document.getElementById('contact-msg')?.value || "No additional message";

  const message = `*CONTACT US INQUIRY - SHIVAPUTHRA TRAVELS*\n` +
                  `━━━━━━━━━━━━━━━━━━━━━━\n` +
                  `👤 *Name:* ${name}\n` +
                  `📞 *Phone:* ${phone}\n` +
                  `🛕 *Service Interested:* ${service}\n` +
                  `💬 *Message:* ${msgText}\n` +
                  `━━━━━━━━━━━━━━━━━━━━━━\n` +
                  `Please get back to me with trip quote and details.`;

  sendToWhatsApp(message);
}

// 7b. Cab Rental Service Pillar Selection & Form Scroll
function selectCabRentalServiceType(serviceName) {
  const serviceSelect = document.getElementById('rental-service-type') || document.getElementById('airport-service-type');
  if (serviceSelect) {
    for (let i = 0; i < serviceSelect.options.length; i++) {
      if (serviceSelect.options[i].value.toLowerCase().includes(serviceName.toLowerCase()) ||
          serviceSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase())) {
        serviceSelect.selectedIndex = i;
        break;
      }
    }
  }
  const formSection = document.getElementById('cab-rental-booking-form-section') || document.getElementById('car-rental-booking-form-section');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    formSection.style.transition = 'all 0.4s ease';
    formSection.style.boxShadow = '0 0 0 3px rgba(217, 119, 6, 0.4), 0 20px 40px rgba(0,0,0,0.12)';
    setTimeout(() => {
      formSection.style.boxShadow = '';
    }, 1800);
  }
}

// Aliases for backwards compatibility
function selectRentalServiceType(serviceName) {
  selectCabRentalServiceType(serviceName);
}
function selectAirportServiceType(serviceName) {
  selectCabRentalServiceType(serviceName);
}

// 7c. Airport Booking Legacy Handler (routed to car rental submission)
function submitAirportBookingEnquiry() {
  submitCarRentalEnquiry();
}

// 7d. Filter Fleet on Car Rental Page
function filterCarRentalFleet(category) {
  const tabBtns = document.querySelectorAll('.car-filter-btn');
  tabBtns.forEach(btn => btn.classList.remove('active'));
  
  const activeBtn = document.getElementById(`car-tab-${category}`);
  if (activeBtn) activeBtn.classList.add('active');

  const cards = document.querySelectorAll('.car-fleet-card-item');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// 7e. Cab Rental Form Submission
function submitCarRentalEnquiry() {
  const name = document.getElementById('rental-name')?.value?.trim() || "Customer";
  const phone = document.getElementById('rental-phone')?.value?.trim() || "Not specified";
  const serviceType = document.getElementById('rental-service-type')?.value || "Airport Transfer";
  const vehicle = document.getElementById('rental-vehicle')?.value || "Vehicle Rental";
  const pickup = document.getElementById('rental-pickup')?.value?.trim() || "Not specified";
  const drop = document.getElementById('rental-drop')?.value?.trim() || "Not specified";
  const date = document.getElementById('rental-date')?.value || "Not specified";
  const pickupTime = document.getElementById('rental-pickup-time')?.value || "Not specified";
  const passengers = document.getElementById('rental-passengers')?.value || "Not specified";
  const citizenship = document.getElementById('rental-citizenship')?.value || "Indian citizen";
  const notes = document.getElementById('rental-notes')?.value?.trim() || "";

  let msg = `*🚗 CAB RENTAL BOOKING ENQUIRY - SHIVAPUTHRA TRAVELS*\n` +
            `━━━━━━━━━━━━━━━━━━━━━━\n` +
            `👤 *Customer Name:* ${name}\n` +
            `📞 *WhatsApp / Phone:* ${phone}\n` +
            `🌐 *Citizenship / Category:* ${citizenship}\n` +
            `🛎️ *Service Type:* ${serviceType}\n` +
            `🚘 *Vehicle Model:* ${vehicle}\n` +
            `📍 *Pickup Location:* ${pickup}\n` +
            `🏁 *Drop / Destination:* ${drop}\n` +
            `📅 *Travel Date:* ${date}\n` +
            `⏰ *Pickup Time:* ${pickupTime}\n` +
            `👥 *Travelers Count:* ${passengers}\n`;

  if (notes) {
    msg += `📝 *Notes / Flight No:* ${notes}\n`;
  }

  msg += `━━━━━━━━━━━━━━━━━━━━━━\n` +
         `Please share confirmation, vehicle availability, and total rental quote.`;

  sendToWhatsApp(msg);
}

// 8. Fleet Category Filter
function filterFleet(category, element) {
  document.querySelectorAll('.fleet-tab-btn').forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');

  const items = document.querySelectorAll('.fleet-item');
  items.forEach(item => {
    if (category === 'all') {
      item.style.display = 'flex';
    } else if (item.classList.contains('fleet-' + category)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

// 9. Direct Booking Action for Specific Vehicle
function bookFleetVehicle(vehicleName) {
  const msg = `Hello Shivaputhra Travels! I would like to book the "${vehicleName}" from your fleet. Please verify availability and share next booking steps.`;
  sendToWhatsApp(msg);
}

// 10. Automatic 1.5-second Hero Background Slider
// Synchronized 3-Second Hero Image & Content Slider with Dot Navigation
let currentSlideIndex = 0;
let slideInterval = null;
const slides = document.querySelectorAll('.hero-slide');
const textBlocks = document.querySelectorAll('.hero-text-block');
const heroDots = document.querySelectorAll('.hero-dot');

function goToSlide(index) {
  if (slides.length === 0 || textBlocks.length === 0) return;
  
  slides[currentSlideIndex].classList.remove('active-slide');
  textBlocks[currentSlideIndex].classList.remove('active-text');
  if (heroDots.length > currentSlideIndex) {
    heroDots[currentSlideIndex].classList.remove('active');
  }

  currentSlideIndex = index;

  slides[currentSlideIndex].classList.add('active-slide');
  textBlocks[currentSlideIndex].classList.add('active-text');
  if (heroDots.length > currentSlideIndex) {
    heroDots[currentSlideIndex].classList.add('active');
  }

  startSlideTimer();
}

function startSlideTimer() {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    let nextIndex = (currentSlideIndex + 1) % slides.length;
    goToSlide(nextIndex);
  }, 3000); // 3 seconds (3000ms) autoplay
}

if (slides.length > 0 && textBlocks.length > 0) {
  startSlideTimer();
}

// Mobile Side-Drawer Menu Handlers
function toggleMobileMenu(isOpen) {
  const drawer = document.getElementById('side-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const menuButton = document.querySelector('.mobile-menu-btn');
  if (!drawer || !overlay || !menuButton) return;

  const returnFocus = !isOpen && drawer.contains(document.activeElement);
  drawer.classList.toggle('active', isOpen);
  overlay.classList.toggle('active', isOpen);
  drawer.inert = !isOpen;
  menuButton.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
  if (isOpen) drawer.querySelector('.drawer-close-btn').focus();
  else if (returnFocus) menuButton.focus();
}

function toggleMobileSubmenu(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
    const target = e.currentTarget || e.target;
    const parentDropdown = target.closest ? target.closest('.drawer-item-dropdown') : null;
    if (parentDropdown) {
      const isOpen = parentDropdown.classList.toggle('open');
      target.setAttribute('aria-expanded', String(isOpen));
      return;
    }
  }
  const dropdown = document.getElementById('drawer-dropdown-item');
  if (dropdown) {
    dropdown.classList.toggle('open');
  }
}

function handleDrawerNav(pageId) {
  toggleMobileMenu(false);
  showPage(pageId);
}

// Close drawer on Escape key press
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    toggleMobileMenu(false);
  }
  if (e.key === ' ' && e.target.matches('.drawer-item-dropdown > [role="button"]')) {
    e.preventDefault();
    e.target.click();
  }
});

window.matchMedia('(min-width: 992px)').addEventListener('change', event => {
  if (event.matches && document.getElementById('side-drawer')?.classList.contains('active')) {
    toggleMobileMenu(false);
  }
});

// 11. Premium Overlapping Testimonial Stack Carousel
let currentStackIndex = 1;
const totalStackCards = 3;
let stackAutoTimer = null;

function updateStackCarousel() {
  const container = document.getElementById('testimonialStackContainer');
  if (!container) return;
  const cards = container.querySelectorAll('.stack-card');
  const dots = document.querySelectorAll('.review-dot');

  cards.forEach((card, idx) => {
    card.classList.remove('card-center', 'card-left', 'card-right', 'card-hidden');

    const diff = (idx - currentStackIndex + totalStackCards) % totalStackCards;

    if (diff === 0) {
      card.classList.add('card-center');
    } else if (diff === 1) {
      card.classList.add('card-right');
    } else if (diff === 2) {
      card.classList.add('card-left');
    } else {
      card.classList.add('card-hidden');
    }
  });

  dots.forEach((dot, idx) => {
    if (idx === currentStackIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function startStackAutoSlide() {
  if (stackAutoTimer) clearInterval(stackAutoTimer);
  stackAutoTimer = setInterval(() => {
    currentStackIndex = (currentStackIndex + 1) % totalStackCards;
    updateStackCarousel();
  }, 4000); // 4 Seconds Auto Slide
}

function nextStackCard() {
  currentStackIndex = (currentStackIndex + 1) % totalStackCards;
  updateStackCarousel();
  startStackAutoSlide();
}

function prevStackCard() {
  currentStackIndex = (currentStackIndex - 1 + totalStackCards) % totalStackCards;
  updateStackCarousel();
  startStackAutoSlide();
}

function goToStackCard(index) {
  currentStackIndex = index;
  updateStackCarousel();
  startStackAutoSlide();
}

let stackTouchStartX = 0;
let stackTouchEndX = 0;

document.addEventListener('DOMContentLoaded', () => {
  updateStackCarousel();
  startStackAutoSlide();

  const stackContainer = document.getElementById('testimonialStackContainer');
  if (stackContainer) {
    stackContainer.addEventListener('touchstart', e => {
      stackTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    stackContainer.addEventListener('touchend', e => {
      stackTouchEndX = e.changedTouches[0].screenX;
      const diff = stackTouchStartX - stackTouchEndX;
      if (Math.abs(diff) > 35) {
        if (diff > 0) {
          nextStackCard();
        } else {
          prevStackCard();
        }
      }
    }, { passive: true });
  }
});

// Reviews Auto-Moving Carousel Engine
let currentRevIndex = 0;
let currentRevSource = 'all';
let revAutoTimer = null;

function getActiveRevCards() {
  const cards = Array.from(document.querySelectorAll('.review-item-card'));
  if (currentRevSource === 'all') return cards;
  return cards.filter(c => c.getAttribute('data-source') === currentRevSource);
}

function updateRevCarousel() {
  const activeCards = getActiveRevCards();
  const allCards = document.querySelectorAll('.review-item-card');
  
  // Hide all cards first
  allCards.forEach(c => {
    c.classList.remove('active-slide');
    c.style.display = 'none';
  });

  if (activeCards.length === 0) return;

  if (currentRevIndex >= activeCards.length) currentRevIndex = 0;
  if (currentRevIndex < 0) currentRevIndex = activeCards.length - 1;

  const currentCard = activeCards[currentRevIndex];
  if (currentCard) {
    currentCard.style.display = 'block';
    currentCard.classList.add('active-slide');
  }

  // Render dots
  const dotsContainer = document.getElementById('rev-dots-container');
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    activeCards.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'rev-dot' + (idx === currentRevIndex ? ' active-dot' : '');
      dot.onclick = () => {
        currentRevIndex = idx;
        updateRevCarousel();
        resetRevTimer();
      };
      dotsContainer.appendChild(dot);
    });
  }

  // Update slide counter text
  const counter = document.getElementById('rev-slide-counter');
  if (counter) {
    counter.innerText = `${currentRevIndex + 1} / ${activeCards.length}`;
  }
}

function nextReviewSlide() {
  currentRevIndex++;
  updateRevCarousel();
}

function prevReviewSlide() {
  currentRevIndex--;
  updateRevCarousel();
}

function startRevTimer() {
  stopRevTimer();
  revAutoTimer = setInterval(() => {
    nextReviewSlide();
  }, 4500);
}

function stopRevTimer() {
  if (revAutoTimer) {
    clearInterval(revAutoTimer);
    revAutoTimer = null;
  }
}

function resetRevTimer() {
  startRevTimer();
}

function filterReviewSource(source) {
  currentRevSource = source;
  currentRevIndex = 0;

  const tabs = document.querySelectorAll('.rev-tab');
  tabs.forEach(t => {
    t.style.borderBottom = '3px solid transparent';
    t.style.color = 'var(--text-muted)';
    t.style.fontWeight = '600';
  });

  const activeTab = document.getElementById('rev-tab-' + source);
  if (activeTab) {
    activeTab.style.borderBottom = '3px solid var(--accent)';
    activeTab.style.color = 'var(--primary)';
    activeTab.style.fontWeight = '700';
  }

  updateRevCarousel();
  resetRevTimer();
}

// Auto-start carousel on page load & initialize mobile touch swipe listeners
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('rev-carousel-box');
  let touchStartX = 0;
  let touchEndX = 0;

  if (box) {
    box.addEventListener('mouseenter', stopRevTimer);
    box.addEventListener('mouseleave', startRevTimer);

    // Touch swipe support for mobile view
    box.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopRevTimer();
    }, { passive: true });

    box.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startRevTimer();
    }, { passive: true });
  }

  function handleSwipe() {
    const swipeThreshold = 35;
    if (touchEndX < touchStartX - swipeThreshold) {
      nextReviewSlide();
    } else if (touchEndX > touchStartX + swipeThreshold) {
      prevReviewSlide();
    }
  }

  updateRevCarousel();
  startRevTimer();
});

/* =========================================================
   MANDATORY ENTRY ENQUIRY MODAL CONTROLLER
   ========================================================= */

function closeEntryModal() {
  const overlay = document.getElementById('mandatory-modal-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    sessionStorage.setItem('shivaputhra_initial_enquiry_done', 'true');
  }
}

function initMandatoryEntryModal() {
  const overlay = document.getElementById('mandatory-modal-overlay');
  const card = document.getElementById('mandatory-modal-card');
  const dateInput = document.getElementById('entry-date');

  if (!overlay || !card) return;

  // Set minimum travel date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // Check if visitor has already submitted or closed during this session
  const hasSubmitted = sessionStorage.getItem('shivaputhra_initial_enquiry_done');
  
  if (!hasSubmitted) {
    // Show modal immediately on page load
    setTimeout(() => {
      overlay.classList.add('active');
      document.body.classList.add('modal-open');
    }, 250);
  }

  // Allow clicking outside on backdrop to close
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeEntryModal();
    }
  });

  // Allow Escape key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeEntryModal();
    }
  });

  // Remove field error highlight on user typing / selection
  const formInputs = overlay.querySelectorAll('input, select');
  formInputs.forEach(input => {
    input.addEventListener('input', () => clearFieldError(input));
    input.addEventListener('change', () => clearFieldError(input));
  });
}

function clearFieldError(inputElem) {
  if (!inputElem) return;
  const wrapper = inputElem.closest('.input-icon-wrapper');
  if (wrapper) wrapper.classList.remove('has-error');
  const errText = document.getElementById('err-' + inputElem.id) || (inputElem.id === 'entry-drop-time' ? document.getElementById('err-entry-pickup-time') : null);
  if (errText) errText.classList.remove('visible');
}

function shakeMandatoryModal() {
  const card = document.getElementById('mandatory-modal-card');
  const alertBanner = document.getElementById('mandatory-alert-banner');
  if (!card) return;

  card.classList.remove('card-shake');
  // Trigger reflow
  void card.offsetWidth;
  card.classList.add('card-shake');

  if (alertBanner) {
    alertBanner.classList.add('visible');
  }

  setTimeout(() => {
    card.classList.remove('card-shake');
  }, 600);
}

function formatTime12Hr(timeStr) {
  if (!timeStr) return '';
  const parts = timeStr.split(':');
  if (parts.length < 2) return timeStr;
  let hours = parseInt(parts[0], 10);
  const minutes = parts[1];
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const formattedHours = hours < 10 ? '0' + hours : hours;
  return `${formattedHours}:${minutes} ${ampm}`;
}

function handleMandatoryEnquiry(event) {
  if (event) event.preventDefault();

  const serviceTypeInput = document.getElementById('entry-service-type');
  const vehicleCategoryInput = document.getElementById('entry-vehicle-category');
  const pickupInput = document.getElementById('entry-pickup');
  const dropInput = document.getElementById('entry-drop');
  const dateInput = document.getElementById('entry-date');
  const pickupTimeInput = document.getElementById('entry-pickup-time');
  const travelersInput = document.getElementById('entry-travelers');
  const nameInput = document.getElementById('entry-name');
  const phoneInput = document.getElementById('entry-phone');
  const citizenshipInput = document.getElementById('entry-citizenship');
  const sourceInput = document.getElementById('entry-source');
  const notesInput = document.getElementById('entry-notes');

  let isValid = true;
  let firstInvalid = null;

  function markError(inputElem, customMsg, errId) {
    isValid = false;
    if (!firstInvalid && inputElem) firstInvalid = inputElem;
    const wrapper = inputElem ? inputElem.closest('.input-icon-wrapper') : null;
    if (wrapper) wrapper.classList.add('has-error');
    const targetErrId = errId || (inputElem ? 'err-' + inputElem.id : null);
    if (targetErrId) {
      const errText = document.getElementById(targetErrId);
      if (errText) {
        if (customMsg) errText.textContent = customMsg;
        errText.classList.add('visible');
      }
    }
  }

  // 1. Service Type validation
  const serviceTypeVal = serviceTypeInput ? serviceTypeInput.value : '';
  if (!serviceTypeVal) {
    markError(serviceTypeInput, 'Please select a service type');
  }

  // 2. Vehicle Category validation
  const vehicleCategoryVal = vehicleCategoryInput ? vehicleCategoryInput.value : '';
  if (!vehicleCategoryVal) {
    markError(vehicleCategoryInput, 'Please select a vehicle model');
  }

  // 3. Pickup Location validation
  const pickupVal = pickupInput ? pickupInput.value.trim() : '';
  if (!pickupVal) {
    markError(pickupInput, 'Please enter pickup location');
  }

  // 4. Drop Destination validation
  const dropVal = dropInput ? dropInput.value.trim() : '';
  if (!dropVal) {
    markError(dropInput, 'Please enter drop destination');
  }

  // 5. Date of Travel validation
  const dateVal = dateInput ? dateInput.value : '';
  if (!dateVal) {
    markError(dateInput, 'Please select date of travel');
  }

  // 6. Pickup Time validation
  const pickupTimeVal = pickupTimeInput ? pickupTimeInput.value : '';
  if (!pickupTimeVal) {
    markError(pickupTimeInput, 'Please select pickup time');
  }

  // 7. Number of Travelers validation
  const travelersVal = travelersInput ? travelersInput.value : '';
  if (!travelersVal) {
    markError(travelersInput, 'Please select number of travelers');
  }

  // 8. Full Name validation
  const nameVal = nameInput ? nameInput.value.trim() : '';
  if (!nameVal || nameVal.length < 2) {
    markError(nameInput, 'Please enter your full name');
  }

  // 9. WhatsApp Number validation (10 digits)
  const phoneVal = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
  if (!phoneVal || phoneVal.length < 10) {
    markError(phoneInput, 'Please enter a valid 10-digit WhatsApp number');
  }

  // 10. Citizenship validation
  const citizenshipVal = citizenshipInput ? citizenshipInput.value : 'Indian citizen';

  // 11. How Did You Find Us validation
  const sourceVal = sourceInput ? sourceInput.value : '';
  if (!sourceVal) {
    markError(sourceInput, 'Please select how you found our website');
  }

  if (!isValid) {
    shakeMandatoryModal();
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const notesVal = notesInput ? notesInput.value.trim() : '';

  // Disable button and show progress state
  const submitBtn = document.getElementById('btn-mandatory-submit');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span><i class="fas fa-spinner fa-spin"></i> Submitting & Opening WhatsApp...</span>`;
  }

  // Format rich WhatsApp Enquiry Message
  const whatsappMessage = 
    `*✨ NEW TRIP ENQUIRY - SHIVAPUTHRA TRAVELS ✨*\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `👤 *Customer Name:* ${nameVal}\n` +
    `📱 *WhatsApp Number:* +91 ${phoneVal}\n` +
    `🌐 *Citizenship / Category:* ${citizenshipVal}\n` +
    `🚖 *Service Type:* ${serviceTypeVal}\n` +
    `🚗 *Vehicle Model:* ${vehicleCategoryVal}\n` +
    `📍 *Pickup Location:* ${pickupVal}\n` +
    `🏁 *Drop / Destination:* ${dropVal}\n` +
    `📅 *Date of Travel:* ${dateVal}\n` +
    `⏰ *Pickup Time:* ${pickupTimeVal}\n` +
    `👥 *Number of Travelers:* ${travelersVal}\n` +
    `📢 *Found Website Via:* ${sourceVal}\n` +
    (notesVal ? `💬 *Notes / Flight No:* ${notesVal}\n` : '') +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `Hello Shivaputhra Travels! Please share vehicle availability, tour package details, and best all-inclusive quote for this trip.`;

  // Save session & lead storage so user is registered
  sessionStorage.setItem('shivaputhra_initial_enquiry_done', 'true');
  try {
    localStorage.setItem('shivaputhra_lead_profile', JSON.stringify({
      name: nameVal,
      phone: phoneVal,
      citizenship: citizenshipVal,
      serviceType: serviceTypeVal,
      vehicle: vehicleCategoryVal,
      pickup: pickupVal,
      drop: dropVal,
      date: dateVal,
      pickupTime: pickupTimeVal,
      travelers: travelersVal,
      source: sourceVal,
      notes: notesVal,
      submittedAt: new Date().toISOString()
    }));
  } catch (e) {
    console.warn('LocalStorage save skipped:', e);
  }

  // Show success card in modal
  const formElem = document.getElementById('mandatory-enquiry-form');
  const successElem = document.getElementById('mandatory-success-state');
  const headerElem = document.querySelector('.mandatory-modal-header');
  const trustRow = document.querySelector('.mandatory-trust-row');
  const userNameElem = document.getElementById('success-user-name');

  if (userNameElem) userNameElem.textContent = nameVal;
  if (formElem) formElem.style.display = 'none';
  if (headerElem) headerElem.style.display = 'none';
  if (trustRow) trustRow.style.display = 'none';
  if (successElem) successElem.style.display = 'block';

  // Open WhatsApp in new window and smoothly close modal to unlock website
  setTimeout(() => {
    sendToWhatsApp(whatsappMessage);
    
    // Close modal
    const overlay = document.getElementById('mandatory-modal-overlay');
    if (overlay) overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
  }, 1400);
}

// Auto-slide Happy Clients Customer Photos Carousel (2-Second Slide Interval)
const happySlideIndices = {
  'temple-clients-slider': 0,
  'holiday-clients-slider': 0
};
const happySlideTimers = {};

function goToHappySlide(sliderId, index) {
  const container = document.getElementById(sliderId);
  if (!container) return;

  const slides = container.querySelectorAll('.happy-slide');
  const dots = container.querySelectorAll('.happy-dot');
  if (slides.length === 0) return;

  let targetIndex = index;
  if (targetIndex >= slides.length) targetIndex = 0;
  if (targetIndex < 0) targetIndex = slides.length - 1;

  happySlideIndices[sliderId] = targetIndex;

  slides.forEach((slide, idx) => {
    if (idx === targetIndex) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });

  dots.forEach((dot, idx) => {
    if (idx === targetIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  resetHappyProgress(container);
}

function manualHappySlide(sliderId, direction) {
  const currentIndex = happySlideIndices[sliderId] || 0;
  goToHappySlide(sliderId, currentIndex + direction);
  resetHappyAutoTimer(sliderId);
}

function resetHappyProgress(container) {
  const progressBar = container.querySelector('.happy-timer-progress');
  if (!progressBar) return;
  
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
  
  setTimeout(() => {
    progressBar.style.transition = 'width 2s linear';
    progressBar.style.width = '100%';
  }, 20);
}

function resetHappyAutoTimer(sliderId) {
  if (happySlideTimers[sliderId]) {
    clearInterval(happySlideTimers[sliderId]);
  }
  happySlideTimers[sliderId] = setInterval(() => {
    const currentIndex = happySlideIndices[sliderId] || 0;
    goToHappySlide(sliderId, currentIndex + 1);
  }, 2000);
}

function startHappyClientsAutoSlide() {
  const sliders = ['temple-clients-slider', 'holiday-clients-slider'];
  sliders.forEach(sliderId => {
    const container = document.getElementById(sliderId);
    if (container) {
      goToHappySlide(sliderId, 0);
      resetHappyAutoTimer(sliderId);
    }
  });
}

// Auto-initialize when page DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initMandatoryEntryModal();
    startCorpClientAutoSlide();
    startHappyClientsAutoSlide();
  });
} else {
  initMandatoryEntryModal();
  startCorpClientAutoSlide();
  startHappyClientsAutoSlide();
}

// Auto-slide corporate client cards on mobile screens
let corpSlideTimer = null;
let currentCorpSlide = 0;

function startCorpClientAutoSlide() {
  if (corpSlideTimer) clearInterval(corpSlideTimer);
  
  corpSlideTimer = setInterval(() => {
    const slider = document.getElementById('corp-clients-slider');
    if (slider && window.innerWidth <= 768) {
      const cards = slider.querySelectorAll('.corp-client-card');
      if (cards.length > 0) {
        currentCorpSlide = (currentCorpSlide + 1) % cards.length;
        const targetCard = cards[currentCorpSlide];
        
        if (currentCorpSlide === 0) {
          slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          slider.scrollTo({
            left: targetCard.offsetLeft - 16,
            behavior: 'smooth'
          });
        }
      }
    }
  }, 2500);
}

// FAQ Accordion Toggle Function
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;
  const isCurrentlyActive = item.classList.contains('active');
  
  document.querySelectorAll('.faq-item').forEach(el => {
    if (el !== item) {
      el.classList.remove('active');
      const qBtn = el.querySelector('.faq-question-btn');
      if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
    }
  });

  if (isCurrentlyActive) {
    item.classList.remove('active');
    btn.setAttribute('aria-expanded', 'false');
  } else {
    item.classList.add('active');
    btn.setAttribute('aria-expanded', 'true');
  }
}

// Redirect legacy #page-* or #terms-section hashes to standalone pages
function handleInitialHashRoute() {
  const hash = window.location.hash;
  if (!hash) return;
  const cleanId = hash.replace('#page-', '').replace('#', '');
  if (!cleanId) return;
  if (document.getElementById('page-' + cleanId) || document.getElementById(cleanId)) return;
  const targetUrl = PAGE_ROUTES[cleanId];
  if (targetUrl) {
    window.location.replace(ROOT_PREFIX + targetUrl);
  }
}

window.addEventListener('hashchange', handleInitialHashRoute);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', handleInitialHashRoute);
} else {
  handleInitialHashRoute();
}



// 12. Force Urbania Gallery Slideshow Controller
let currentUrbaniaSlide = 0;
let urbaniaAutoTimer = null;

function setUrbaniaSlide(index, revealThumbnail = false) {
  const sliders = document.querySelectorAll('.urbania-slider-wrapper');
  if (!sliders.length) return;

  sliders.forEach(slider => {
    const slides = slider.querySelectorAll('.urbania-slide');
    if (!slides.length) return;

    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    currentUrbaniaSlide = index;

    slides.forEach((s, idx) => {
      s.classList.toggle('active', idx === currentUrbaniaSlide);
    });
  });

  const allThumbStrips = document.querySelectorAll('.urbania-thumbnails-strip');
  allThumbStrips.forEach(strip => {
    const thumbs = strip.querySelectorAll('.urbania-thumb-btn');
    thumbs.forEach((t, idx) => {
      const selected = idx === currentUrbaniaSlide;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-pressed', String(selected));
    });

    const selectedThumb = thumbs[currentUrbaniaSlide];
    if (!revealThumbnail || !selectedThumb || strip.scrollWidth <= strip.clientWidth) return;

    // Reveal the selected thumbnail without scrolling the page or moving focus.
    const stripBounds = strip.getBoundingClientRect();
    const thumbBounds = selectedThumb.getBoundingClientRect();
    const leftOverflow = Math.min(0, thumbBounds.left - stripBounds.left);
    const rightOverflow = Math.max(0, thumbBounds.right - stripBounds.right);
    strip.scrollBy({ left: leftOverflow + rightOverflow });
  });
}

function moveUrbaniaSlide(dir) {
  setUrbaniaSlide(currentUrbaniaSlide + dir, true);
  startUrbaniaAutoTimer();
}

function startUrbaniaAutoTimer() {
  if (urbaniaAutoTimer) clearInterval(urbaniaAutoTimer);
  urbaniaAutoTimer = setInterval(() => {
    setUrbaniaSlide(currentUrbaniaSlide + 1);
  }, 4000);
}

function initUrbaniaShowcase() {
  const gallery = document.querySelector('.urbania-slider-wrapper');
  if (!gallery) return;

  const slides = [...gallery.querySelectorAll('.urbania-slide')];
  currentUrbaniaSlide = Math.max(0, slides.findIndex(slide => slide.classList.contains('active')));
  startUrbaniaAutoTimer();

  const showcase = gallery.closest('.urbania-showcase');
  const shortcuts = document.querySelector('.urbania-rental .mobile-floating-actions');
  if (showcase && shortcuts) {
    new IntersectionObserver(([entry]) => {
      shortcuts.toggleAttribute('data-showcase-visible', entry.isIntersecting);
    }).observe(showcase);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initUrbaniaShowcase);
} else {
  initUrbaniaShowcase();
}
