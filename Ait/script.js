document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.ait-nav-links .nav-link');
  const navCollapse = document.getElementById('navbarSupportedContent');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');

      if (navCollapse && navCollapse.classList.contains('show') && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Before vs After Interactive Comparison Slider
  const baStage = document.getElementById('baStage');
  const baBeforeLayer = document.getElementById('baBeforeLayer');
  const baHandle = document.getElementById('baHandle');
  const baRange = document.getElementById('baRange');

  function updateComparison(percent) {
    const clamped = Math.max(5, Math.min(95, percent));
    if (baBeforeLayer) {
      baBeforeLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (baHandle) {
      baHandle.style.left = `${clamped}%`;
    }
    if (baRange) {
      baRange.value = String(Math.round(clamped));
    }
  }

  if (baRange) {
    baRange.addEventListener('input', (e) => {
      updateComparison(Number(e.target.value));
    });
  }

  if (baStage) {
    let isDragging = false;

    const handleMove = (clientX) => {
      const rect = baStage.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      updateComparison(pct);
    };

    baStage.addEventListener('mousedown', (e) => {
      isDragging = true;
      handleMove(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    baStage.addEventListener('touchstart', (e) => {
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    }, { passive: true });

    baStage.addEventListener('touchmove', (e) => {
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    }, { passive: true });
  }

  // Portfolio View Large Modal
  const portfolioModalEl = document.getElementById('portfolioModal');
  const modalTitle = document.getElementById('portfolioModalLabel');
  const modalClient = document.getElementById('portfolioModalClient');
  const modalImg = document.getElementById('portfolioModalImg');

  document.querySelectorAll('.port-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!portfolioModalEl || !window.bootstrap) return;
      modalTitle.textContent = btn.dataset.title || '';
      modalClient.textContent = `CLIENT: ${btn.dataset.client || ''}`;
      modalImg.src = btn.dataset.img || '';
      modalImg.alt = btn.dataset.title || '';
      const modal = new window.bootstrap.Modal(portfolioModalEl);
      modal.show();
    });
  });

  // FAQ Search Filter
  const faqSearch = document.getElementById('faqSearch');
  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      document.querySelectorAll('#aitFaqAccordion .faq-item').forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  // Contact Form -> WhatsApp
  const whatsappInquiryForm = document.getElementById('whatsappInquiryForm');
  if (whatsappInquiryForm) {
    whatsappInquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inqName')?.value.trim() || '';
      const business = document.getElementById('inqBusiness')?.value.trim() || 'N/A';
      const phone = document.getElementById('inqPhone')?.value.trim() || '';
      const service = document.getElementById('inqService')?.value || '';
      const details = document.getElementById('inqDetails')?.value.trim() || 'N/A';

      const msg = `Hi Abhi IT Solutions!%0A*New Project Inquiry*%0AName: ${encodeURIComponent(name)}%0ABusiness: ${encodeURIComponent(business)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ADetails: ${encodeURIComponent(details)}`;
      window.open(`https://wa.me/919635033854?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }
});
