const navLinks = document.querySelectorAll('a[href$=".html"]');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = link.getAttribute('href');
    if (link.hasAttribute('aria-current')) {
      event.preventDefault();
      return;
    }
    if (target && !event.ctrlKey ) {
      event.preventDefault();
      document.body.classList.add('page-exit');
      setTimeout(() => {
        window.location.href = target;
      }, 210);
    }
  });
});

const filterButtons = document.querySelectorAll('.filter-btn');
const photoCards = document.querySelectorAll('.photo-item');

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const chosen = btn.dataset.cat;
      photoCards.forEach((card) => {
        const match = chosen === 'all' || card.dataset.cat === chosen;
        card.hidden = !match;
      });
    });
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const zoomableImages = document.querySelectorAll('.zoomable');

if (lightbox && lightboxImg && lightboxClose) {
  zoomableImages.forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
    });
  });

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

const faqButtons = document.querySelectorAll('.faq-btn');

if (faqButtons.length > 0) {
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.hidden = isOpen;
    });
  });
}

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameVal = document.getElementById('clientName').value.trim();
    const emailVal = document.getElementById('clientEmail').value.trim();
    const notesVal = document.getElementById('notes').value.trim();
    const errorBox = document.getElementById('formError');
    const successBox = document.getElementById('formSuccess');
    const successText = document.getElementById('successText');

    errorBox.textContent = '';

    if (nameVal.length < 2) {
      errorBox.textContent = 'Please enter your name (at least 2 characters).';
      return;
    }

    if (!emailVal.includes('@') || !emailVal.includes('.')) {
      errorBox.textContent = 'Please enter a valid email address.';
      return;
    }

    if (notesVal.length < 5) {
      errorBox.textContent = 'Please add your preferred date and location.';
      return;
    }

    bookingForm.hidden = true;
    successBox.hidden = false;
    successText.textContent = `Thanks, ${nameVal}! We received your request and will reply to ${emailVal} within 24 hours.`;
  });
}