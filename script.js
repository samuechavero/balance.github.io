(() => {
  'use strict';

  /* Mobile navigation */
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    const closeNav = () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  /* Contact form validation */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    const fields = {
      nombre: {
        input: document.getElementById('nombre'),
        error: document.getElementById('error-nombre'),
        validate: (val) => {
          if (!val.trim()) return 'Por favor, ingrese su nombre completo.';
          if (val.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.';
          return '';
        },
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('error-email'),
        validate: (val) => {
          const trimmed = val.trim();
          if (!trimmed) return 'Por favor, ingrese su correo electrónico.';
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailRegex.test(trimmed)) return 'Ingrese un correo electrónico válido.';
          return '';
        },
      },
      telefono: {
        input: document.getElementById('telefono'),
        error: document.getElementById('error-telefono'),
        validate: (val) => {
          const digits = val.replace(/\D/g, '');
          if (!val.trim()) return 'Por favor, ingrese su número de teléfono.';
          if (digits.length < 7 || digits.length > 15) {
            return 'Ingrese un número telefónico válido (7 a 15 dígitos).';
          }
          return '';
        },
      },
      mensaje: {
        input: document.getElementById('mensaje'),
        error: document.getElementById('error-mensaje'),
        validate: (val) => {
          if (!val.trim()) return 'Por favor, describa brevemente su consulta.';
          if (val.trim().length < 10) return 'El mensaje debe contener al menos 10 caracteres.';
          return '';
        },
      },
    };

    const consentCheckbox = document.getElementById('consentimiento');
    const consentError = document.getElementById('error-consentimiento');

    const clearFieldError = (field) => {
      field.input.classList.remove('is-invalid');
      field.error.textContent = '';
    };

    Object.values(fields).forEach((field) => {
      field.input.addEventListener('input', () => {
        if (field.input.classList.contains('is-invalid')) {
          const msg = field.validate(field.input.value);
          if (!msg) clearFieldError(field);
        }
      });
    });

    if (consentCheckbox && consentError) {
      consentCheckbox.addEventListener('change', () => {
        if (consentCheckbox.checked) consentError.textContent = '';
      });
    }

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formSuccess) formSuccess.hidden = true;

      let firstInvalid = null;
      let isValid = true;

      Object.values(fields).forEach((field) => {
        const message = field.validate(field.input.value);
        if (message) {
          isValid = false;
          field.input.classList.add('is-invalid');
          field.error.textContent = message;
          if (!firstInvalid) firstInvalid = field.input;
        } else {
          clearFieldError(field);
        }
      });

      if (consentCheckbox && consentError && !consentCheckbox.checked) {
        isValid = false;
        consentError.textContent = 'Debe aceptar la Política de Privacidad para continuar.';
        if (!firstInvalid) firstInvalid = consentCheckbox;
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      contactForm.reset();
      if (consentCheckbox) consentCheckbox.checked = true;
      if (formSuccess) {
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* Legal Modals */
  let activeModal = null;
  let lastTrigger = null;

  const openModal = (modalId, triggerEl) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    if (activeModal) closeModal();

    lastTrigger = triggerEl || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.style.overflow = '';

    const toFocus = lastTrigger;
    activeModal = null;
    lastTrigger = null;
    if (toFocus && typeof toFocus.focus === 'function') {
      toFocus.focus();
    }
  };

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(trigger.getAttribute('data-modal'), trigger);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeModal();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeModal) {
      closeModal();
    }
  });

  const handleLegalHash = () => {
    const hash = window.location.hash;
    if (hash === '#privacidad') {
      openModal('modal-privacidad');
    } else if (hash === '#terminos') {
      openModal('modal-terminos');
    }
  };

  window.addEventListener('hashchange', handleLegalHash);
  handleLegalHash();
})();
