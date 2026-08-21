/**
 * Ambreen's Beauty Lounge - Core Interactive Scripts
 * Mangla Road, Dina, Pakistan | 03125502243
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Navigation Active State
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split('/').pop() || 'index.html';
  
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html') || (currentPage === '/' && href === 'index.html')) {
      link.classList.add('active-nav');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active-nav');
    }
  });

  // 3. Mobile Hamburger Menu
  const menuBtn = document.getElementById('mobileMenuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileBackdrop = document.getElementById('mobileMenuBackdrop');

  function openMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.remove('translate-x-full');
      if (mobileBackdrop) mobileBackdrop.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.add('translate-x-full');
      if (mobileBackdrop) mobileBackdrop.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  if (menuBtn) menuBtn.addEventListener('click', openMobileMenu);
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);

  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // 4. Header Shadow on Scroll
  const header = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 30) {
        header.classList.add('shadow-lg', 'bg-emerald-950/95');
        header.classList.remove('bg-emerald-950/85');
      } else {
        header.classList.remove('shadow-lg', 'bg-emerald-950/95');
        header.classList.add('bg-emerald-950/85');
      }
    }
  });

  // 5. Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'invisible', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'visible', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'invisible', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'visible', 'translate-y-0');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 6. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  // 7. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-toggle');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Close all other items
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.faq-toggle');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
        // Toggle current item
        if (isOpen) {
          item.classList.remove('open');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('open');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // 8. Gallery Filter & Lightbox
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-emerald-800', 'text-white', 'border-rose-300');
          b.classList.add('bg-white', 'text-stone-700', 'border-stone-200');
        });
        btn.classList.add('bg-emerald-800', 'text-white', 'border-rose-300');
        btn.classList.remove('bg-white', 'text-stone-700', 'border-stone-200');

        const filterValue = btn.getAttribute('data-filter');
        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // Lightbox Implementation
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');
  const prevLightbox = document.getElementById('prevLightbox');
  const nextLightbox = document.getElementById('nextLightbox');

  let currentGalleryIndex = 0;
  let activeGalleryItems = [];

  function updateActiveGallery() {
    activeGalleryItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
  }

  function showLightbox(index) {
    updateActiveGallery();
    if (activeGalleryItems.length === 0) return;
    
    if (index < 0) index = activeGalleryItems.length - 1;
    if (index >= activeGalleryItems.length) index = 0;
    
    currentGalleryIndex = index;
    const targetItem = activeGalleryItems[currentGalleryIndex];
    const imgEl = targetItem.querySelector('img');
    const titleEl = targetItem.querySelector('.gallery-title') || targetItem.querySelector('h3');
    const categoryEl = targetItem.querySelector('.gallery-tag');

    if (lightboxImg && imgEl) {
      lightboxImg.src = imgEl.src;
      lightboxImg.alt = imgEl.alt || "Ambreen's Beauty Lounge Gallery";
    }

    if (lightboxCaption) {
      const title = titleEl ? titleEl.textContent : "Ambreen's Beauty Lounge";
      const tag = categoryEl ? categoryEl.textContent : "";
      lightboxCaption.innerHTML = `<span class="text-rose-300 text-xs uppercase tracking-wider block mb-1">${tag}</span><span class="font-serif text-lg text-white font-medium">${title}</span>`;
    }

    if (lightbox) {
      lightbox.classList.remove('hidden-lightbox');
      lightbox.classList.add('active-lightbox');
      document.body.style.overflow = 'hidden';
    }
  }

  function hideLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active-lightbox');
      lightbox.classList.add('hidden-lightbox');
      document.body.style.overflow = '';
    }
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      updateActiveGallery();
      const idx = activeGalleryItems.indexOf(item);
      if (idx !== -1) {
        showLightbox(idx);
      }
    });
  });

  if (closeLightbox) closeLightbox.addEventListener('click', hideLightbox);
  if (prevLightbox) {
    prevLightbox.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightbox(currentGalleryIndex - 1);
    });
  }
  if (nextLightbox) {
    nextLightbox.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightbox(currentGalleryIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-backdrop')) {
        hideLightbox();
      }
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active-lightbox')) {
      if (e.key === 'Escape') hideLightbox();
      if (e.key === 'ArrowLeft') showLightbox(currentGalleryIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(currentGalleryIndex + 1);
    }
    const modal = document.getElementById('appointmentModal');
    if (modal && modal.classList.contains('modal-visible') && e.key === 'Escape') {
      closeAppointmentModal();
    }
  });

  // 9. Appointment Booking Modal & WhatsApp Automation
  const appointmentModal = document.getElementById('appointmentModal');
  const appointmentForm = document.getElementById('appointmentForm');
  const serviceSelect = document.getElementById('modalService');

  window.openAppointmentModal = function(preselectedService = '') {
    if (appointmentModal) {
      if (serviceSelect && preselectedService) {
        serviceSelect.value = preselectedService;
      }
      appointmentModal.classList.remove('modal-hidden');
      appointmentModal.classList.add('modal-visible');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeAppointmentModal = function() {
    if (appointmentModal) {
      appointmentModal.classList.remove('modal-visible');
      appointmentModal.classList.add('modal-hidden');
      document.body.style.overflow = '';
    }
  };

  document.querySelectorAll('[data-open-modal="appointment"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openAppointmentModal(service);
    });
  });

  const closeAppointmentBtn = document.getElementById('closeAppointmentModal');
  if (closeAppointmentBtn) {
    closeAppointmentBtn.addEventListener('click', closeAppointmentModal);
  }

  if (appointmentModal) {
    appointmentModal.addEventListener('click', (e) => {
      if (e.target === appointmentModal || e.target.classList.contains('modal-backdrop')) {
        closeAppointmentModal();
      }
    });
  }

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName')?.value.trim() || 'Valued Client';
      const phone = document.getElementById('modalPhone')?.value.trim() || 'Not specified';
      const service = document.getElementById('modalService')?.value || 'General Consultation';
      const date = document.getElementById('modalDate')?.value || 'Flexible';
      const time = document.getElementById('modalTime')?.value || 'Flexible';
      const notes = document.getElementById('modalNotes')?.value.trim() || 'None';

      const whatsappText = `Hello Ambreen's Beauty Lounge,\n\nI would like to request an appointment:\n- *Client Name:* ${name}\n- *Phone:* ${phone}\n- *Service Requested:* ${service}\n- *Preferred Date:* ${date}\n- *Preferred Time:* ${time}\n- *Additional Notes:* ${notes}\n\nLocation: Mangla Road, Dina, Pakistan.\nPlease confirm availability. Thank you!`;

      const encoded = encodeURIComponent(whatsappText);
      window.open(`https://wa.me/923125502243?text=${encoded}`, '_blank');
      
      closeAppointmentModal();
      showToast('Appointment inquiry prepared! Opening WhatsApp...');
    });
  }

  // 10. Contact Page Form Handler
  const contactForm = document.getElementById('contactPageForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim() || 'Client';
      const phone = document.getElementById('contactPhone')?.value.trim() || 'Not specified';
      const service = document.getElementById('contactService')?.value || 'General Inquiry';
      const message = document.getElementById('contactMessage')?.value.trim() || '';

      const whatsappText = `Hello Ambreen's Beauty Lounge,\n\n*New Inquiry from Website:*\n- *Name:* ${name}\n- *Phone:* ${phone}\n- *Service of Interest:* ${service}\n- *Message:* ${message}\n\nLocation: Mangla Road, Dina.`;

      const encoded = encodeURIComponent(whatsappText);
      window.open(`https://wa.me/923125502243?text=${encoded}`, '_blank');
      
      contactForm.reset();
      showToast('Thank you! Redirecting your message to WhatsApp...');
    });
  }

  // 11. Toast Notification Helper
  function showToast(message) {
    let toast = document.getElementById('appToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'appToast';
      toast.className = 'fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-emerald-950 text-rose-100 px-6 py-3.5 rounded-full shadow-2xl z-50 text-sm font-medium border border-rose-300/40 transition-all duration-300 opacity-0 translate-y-4 pointer-events-none flex items-center gap-2';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-400"></i> ${message}`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    
    toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 4000);
  }
});
