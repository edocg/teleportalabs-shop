document.addEventListener('DOMContentLoaded', () => {

  // ⚠️ Cambia esta URL por la del backend real en producción (debe ser HTTPS)
  const CONTACT_ENDPOINT = 'http://localhost:3000/contact';

  // ==========================================
  // 1. LÓGICA SEGURA DEL MENÚ HAMBURGUER
  // ==========================================
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.classList.toggle('open');
      navLinks.classList.toggle('active', isOpen);
      menuBtn.setAttribute('aria-expanded', isOpen);
    });

    navLinks.addEventListener('click', (event) => {
      if (event.target.tagName === 'A') {
        menuBtn.classList.remove('open');
        navLinks.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ==========================================
  // 2. ENVÍO DE FORMULARIO (OWASP COMPLIANT)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const btn = document.getElementById('submitBtn');

  if (contactForm && btn) {
    // NOTA: #contactForm es un <div>, no un <form>, y #submitBtn es type="button",
    // por lo que el evento "submit" nunca se disparaba. Escuchamos "click" en el botón.
    btn.addEventListener('click', (event) => {
      // Evita cualquier comportamiento por defecto
      event.preventDefault();

      let valid = true;
      const fields = [
        { id: 'f-name', inp: 'inp-name', test: (v) => v.trim().length > 1 },
        { id: 'f-email', inp: 'inp-email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { id: 'f-service', inp: 'inp-service', test: (v) => v !== '' }
      ];

      // Validación de campos
      fields.forEach((f) => {
        const wrapper = document.getElementById(f.id);
        const input = document.getElementById(f.inp);
        
        if (input && wrapper) {
          if (!f.test(input.value)) {
            wrapper.classList.add('invalid');
            valid = false;
          } else {
            wrapper.classList.remove('invalid');
          }
        }
      });

      if (!valid) return;

      // Estado de carga seguro
      btn.disabled = true;
      btn.textContent = 'Sending…';

      // Captura de datos estructurada con variables de ámbito bloque (const)
      const data = {
        name: document.getElementById('inp-name')?.value || '',
        company: document.getElementById('inp-company')?.value || '',
        email: document.getElementById('inp-email')?.value || '',
        service: document.getElementById('inp-service')?.value || '',
        message: document.getElementById('inp-message')?.value || ''
      };

      // Petición AJAX controlada por la CSP
      // ⚠️ Reemplaza CONTACT_ENDPOINT por la URL real de tu backend en producción (HTTPS obligatorio)
      fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response error');
        }
        return response.json();
      })
      .then(() => {
        // Manipulación segura del DOM usando variables idénticas a tus estilos CSS
        const formFields = document.getElementById('formFields');
        const formSuccess = document.getElementById('formSuccess');
        
        if (formFields) formFields.style.display = 'none';
        if (formSuccess) formSuccess.style.display = 'block';
      })
      .catch(() => {
        // Restauración del estado usando textContent (Evita inyección de código de terceros)
        btn.disabled = false;
        btn.textContent = 'Try again — something went wrong';
      });
    });

    // Limpieza dinámica de alertas al escribir
    ['inp-name', 'inp-email', 'inp-service'].forEach((id) => {
      const inputElement = document.getElementById(id);
      if (inputElement) {
        inputElement.addEventListener('input', function() {
          const wrap = this.closest('.field');
          if (wrap) wrap.classList.remove('invalid');
        });
      }
    });
  }
});