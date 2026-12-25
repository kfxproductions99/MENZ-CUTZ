// ==========================================================================
// MENZ CUTZ - SCRIPT.JS
// High-End Luxury Salon: WhatsApp Booking, Scroll Reveal & Modals
// ==========================================================================

const WHATSAPP_PHONE = '923355707010';

// Hero Slider Dot Management (if required)
let currentHeroSlide = 0;
const totalHeroSlides = 3;

function setHeroSlide(index) {
  currentHeroSlide = index;
  const dots = document.querySelectorAll('.hero-dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });
}

function cycleHeroSlider(step) {
  currentHeroSlide = (currentHeroSlide + step + totalHeroSlides) % totalHeroSlides;
  setHeroSlide(currentHeroSlide);
}

// ==========================================================================
// MODAL SYSTEM
// ==========================================================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function handleOverlayClick(event, modalId) {
  if (event.target === document.getElementById(modalId)) {
    closeModal(modalId);
  }
}

// Open Specific Modals
function openBookingModal(defaultService) {
  if (defaultService) {
    const select = document.getElementById('bookingServiceSelect');
    if (select) {
      for (let option of select.options) {
        if (option.text.toLowerCase().includes(defaultService.toLowerCase()) || 
            defaultService.toLowerCase().includes(option.value.toLowerCase())) {
          option.selected = true;
          break;
        }
      }
    }
  }
  openModal('bookingModal');
}

function openClaimModal(offerName) {
  const title = document.getElementById('claimOfferTitle');
  if (title && offerName) {
    title.textContent = `CLAIM ${offerName}`;
  }
  openModal('claimModal');
}

function openReferModal() {
  openModal('referModal');
}

function openTalkModal() {
  openModal('talkModal');
}

function openAllServicesModal() {
  openBookingModal();
}

function openFullGalleryModal() {
  showToast("Explore all styles in our premium grooming collection!");
}

function openFaqModal() {
  showToast("Walk-ins & bookings welcome! Reach us on WhatsApp for instant assistance.");
}

function openPolicyModal(type) {
  showToast(`${type}: We respect your privacy and provide 100% hygienic salon services.`);
}

// Lightbox for Gallery
function openLightbox(imgSrc, title) {
  const img = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  if (img) img.src = imgSrc;
  if (titleEl && title) titleEl.textContent = title;
  openModal('lightboxModal');
}

// ==========================================================================
// 1. AUTOMATIC WHATSAPP APPOINTMENT BOOKING (HIGHEST PRIORITY)
// ==========================================================================

function formatBookingDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthName = months[parseInt(parts[1], 10) - 1] || parts[1];
    return `${parts[2]} ${monthName} ${parts[0]}`;
  }
  return dateStr;
}

function formatBookingTime(timeStr) {
  if (!timeStr) return '';
  const parts = timeStr.split(':');
  if (parts.length >= 2) {
    let hours = parseInt(parts[0], 10);
    const minutes = parts[1];
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    const hoursFormatted = hours < 10 ? '0' + hours : '' + hours;
    return `${hoursFormatted}:${minutes} ${ampm}`;
  }
  return timeStr;
}

function clearFieldErrors() {
  const inputs = document.querySelectorAll('#bookingForm .form-input, #bookingForm .form-select');
  inputs.forEach(input => input.classList.remove('is-invalid'));
  
  const errorTexts = document.querySelectorAll('#bookingForm .form-error-text');
  errorTexts.forEach(el => el.classList.remove('active'));
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) input.classList.add('is-invalid');
  if (errorEl) {
    if (message) errorEl.textContent = message;
    errorEl.classList.add('active');
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();
  clearFieldErrors();

  const nameInput = document.getElementById('bookingName');
  const phoneInput = document.getElementById('bookingPhone');
  const serviceSelect = document.getElementById('bookingServiceSelect');
  const dateInput = document.getElementById('bookingDate');
  const timeInput = document.getElementById('bookingTime');

  const fullName = nameInput ? nameInput.value.trim() : '';
  const contactNumber = phoneInput ? phoneInput.value.trim() : '';
  const selectedService = serviceSelect ? serviceSelect.value : '';
  const appointmentDate = dateInput ? dateInput.value : '';
  const appointmentTime = timeInput ? timeInput.value : '';

  let isValid = true;
  let firstInvalidEl = null;

  // 1. Validate Full Name
  if (!fullName || fullName.length < 2) {
    setFieldError('bookingName', 'bookingNameError', 'Please enter your full name (at least 2 characters).');
    isValid = false;
    if (!firstInvalidEl) firstInvalidEl = nameInput;
  }

  // 2. Validate Contact Number
  const cleanPhoneDigits = contactNumber.replace(/\D/g, '');
  if (!contactNumber || cleanPhoneDigits.length < 8) {
    setFieldError('bookingPhone', 'bookingPhoneError', 'Please enter a valid contact number (e.g. 0335 1234567).');
    isValid = false;
    if (!firstInvalidEl) firstInvalidEl = phoneInput;
  }

  // 3. Validate Service Selection
  if (!selectedService) {
    setFieldError('bookingServiceSelect', 'bookingServiceError', 'Please select a salon service.');
    isValid = false;
    if (!firstInvalidEl) firstInvalidEl = serviceSelect;
  }

  // 4. Validate Date
  if (!appointmentDate) {
    setFieldError('bookingDate', 'bookingDateError', 'Please choose an appointment date.');
    isValid = false;
    if (!firstInvalidEl) firstInvalidEl = dateInput;
  }

  // 5. Validate Time
  if (!appointmentTime) {
    setFieldError('bookingTime', 'bookingTimeError', 'Please choose an appointment time.');
    isValid = false;
    if (!firstInvalidEl) firstInvalidEl = timeInput;
  }

  if (!isValid) {
    if (firstInvalidEl) firstInvalidEl.focus();
    return;
  }

  // Format date and time for readability
  const formattedDate = formatBookingDate(appointmentDate);
  const formattedTime = formatBookingTime(appointmentTime);

  // Exact WhatsApp Message Structure specified:
  // Hello MenzCutz! I’d like to book an appointment.
  //
  // Customer Name: [Full Name]
  // Contact Number: [Contact Number]
  // Selected Service: [Selected Service]
  // Appointment Date: [Date]
  // Appointment Time: [Time]
  //
  // Please confirm my appointment. Thank you!
  const whatsappMessage = [
    'Hello MenzCutz! I’d like to book an appointment.',
    '',
    `Customer Name: ${fullName}`,
    `Contact Number: ${contactNumber}`,
    `Selected Service: ${selectedService}`,
    `Appointment Date: ${formattedDate}`,
    `Appointment Time: ${formattedTime}`,
    '',
    'Please confirm my appointment. Thank you!'
  ].join('\n');

  // Build the WhatsApp click-to-chat URL
  const encodedText = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedText}`;

  // Close the modal
  closeModal('bookingModal');

  // Clear form fields
  if (event.target) event.target.reset();
  initBookingDateConstraints();

  // Truthful toast notification (Do not claim confirmed until customer sends & salon confirms)
  showToast("Opening WhatsApp with your booking details. Please tap 'Send' to dispatch your appointment request!");

  // Open WhatsApp in new tab / mobile app
  setTimeout(() => {
    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!openedWindow || openedWindow.closed || typeof openedWindow.closed === 'undefined') {
      // In case popup blocker intercepted window.open, redirect directly
      window.location.href = whatsappUrl;
    }
  }, 250);
}

// Other form handlers
function handleClaimSubmit(event) {
  event.preventDefault();
  closeModal('claimModal');
  showToast("Voucher code sent to your mobile & email!");
}

function handleNewsletter(event) {
  event.preventDefault();
  const input = document.getElementById('newsletterEmail');
  if (input) {
    input.value = '';
  }
  showToast("Thank you for subscribing to Menz Cutz!");
}

function copyReferralCode() {
  const input = document.getElementById('referralCodeInput');
  if (input) {
    input.select();
    navigator.clipboard.writeText(input.value).then(() => {
      showToast("Referral link copied to clipboard!");
    }).catch(() => {
      showToast("Referral code: " + input.value);
    });
  }
}

// Toast Notifications
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toastNotice');
  const msgSpan = document.getElementById('toastMessage');
  if (toast && msgSpan) {
    msgSpan.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
}

// Setup input listeners to clear error state on typing
function setupInputValidationListeners() {
  const fields = ['bookingName', 'bookingPhone', 'bookingDate', 'bookingTime'];
  fields.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      ['input', 'change'].forEach(evt => {
        input.addEventListener(evt, () => {
          input.classList.remove('is-invalid');
          const errEl = document.getElementById(`${id}Error`);
          if (errEl) errEl.classList.remove('active');
        });
      });
    }
  });

  const select = document.getElementById('bookingServiceSelect');
  if (select) {
    select.addEventListener('change', () => {
      select.classList.remove('is-invalid');
      const errEl = document.getElementById('bookingServiceError');
      if (errEl) errEl.classList.remove('active');
    });
  }
}

// Initialize Date constraints
function initBookingDateConstraints() {
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    if (!dateInput.value) {
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }
  }
  const timeInput = document.getElementById('bookingTime');
  if (timeInput && !timeInput.value) {
    timeInput.value = '14:00';
  }
}

// ==========================================================================
// 2. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
// Staggered, GPU-accelerated, unobserves after entrance to save memory
// ==========================================================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

// ==========================================================================
// 3. ACTIVE NAVIGATION SCROLLSPY
// ==========================================================================
function initNavScrollspy() {
  const navLinks = document.querySelectorAll('.nav-menu-list a');
  const sections = document.querySelectorAll('section[id], footer[id]');
  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 130;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentId}` || 
            (currentId === 'home' && href === '#about') ||
            (currentId === 'services' && href === '#pricing') ||
            (currentId === 'offers' && href === '#gallery') ||
            (currentId === 'contact' && href === '#blog')) {
          link.classList.add('active');
        }
      });
    }
  }, { passive: true });
}

// ==========================================================================
// INITIALIZATION ON DOM READY
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  setupInputValidationListeners();
  initBookingDateConstraints();
  initScrollReveal();
  initNavScrollspy();

  // Smooth entrance animation for KFX Productions Website Credit
  const kfxWrap = document.querySelector('.kfx-content-wrap');
  if (kfxWrap) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            kfxWrap.classList.add('kfx-in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      observer.observe(kfxWrap);
    } else {
      kfxWrap.classList.add('kfx-in-view');
    }
  }
});

// Keyboard ESC to close active modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const activeModal = document.querySelector('.modal-overlay.active');
    if (activeModal) {
      closeModal(activeModal.id);
    }
  }
});
