/* ==========================================================================
   Foresight Associates — Real Contact Form Submission Handler
   ========================================================================== */

(function () {
  'use strict';

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const statusBox = form.querySelector('[data-form-status]');
  const submitBtn = form.querySelector('[type="submit"]');
  const config = window.FORESIGHT_CONFIG || {};
  const formCfg = config.contactForm || {};
  const studioCfg = config.studio || {};

  const showStatus = (type, htmlMessage) => {
    if (!statusBox) return;
    statusBox.className = `form-status is-visible form-status--${type}`;
    statusBox.innerHTML = htmlMessage;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const endpoint = formCfg.endpoint || form.getAttribute('action');
    if (!endpoint) {
      showStatus(
        'error',
        'No form service endpoint is configured yet. Please contact us directly at <a href="mailto:foresightassociates19@gmail.com">foresightassociates19@gmail.com</a> or via WhatsApp.'
      );
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const projectType = String(formData.get('project_type') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Enquiry...';
    }

    if (statusBox) {
      statusBox.className = 'form-status';
      statusBox.textContent = '';
    }

    try {
      const response = await fetch(endpoint, {
        method: formCfg.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          project_type: projectType,
          message,
          _subject: `New Studio Enquiry (${projectType}) — ${name}`,
          _replyto: email
        })
      });

      const result = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (result.success === true || result.success === 'true' || result.ok === true);

      if (!isSuccess) {
        throw new Error(result.message || 'Unable to confirm delivery from the form service.');
      }

      form.reset();
      showStatus(
        'success',
        'Thank you. Your enquiry has been submitted to Foresight Associates. Our studio will respond shortly via email or phone.'
      );
    } catch (error) {
      const mailSubject = encodeURIComponent(`Project Enquiry (${projectType}) — ${name}`);
      const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nProject Type: ${projectType}\n\nProject Description:\n${message}`
      );
      const studioEmail = studioCfg.email || 'foresightassociates19@gmail.com';
      const whatsappNum = studioCfg.whatsappNumber || '919898877734';
      const waText = encodeURIComponent(
        `Hello Foresight Associates, I would like to discuss a ${projectType} project.\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nDetails: ${message}`
      );

      showStatus(
        'error',
        `We could not complete automated submission right now (${error.message}). Please send your enquiry directly via <a href="mailto:${studioEmail}?subject=${mailSubject}&body=${mailBody}"><strong>Email Client</strong></a> or <a href="https://wa.me/${whatsappNum}?text=${waText}" target="_blank" rel="noopener noreferrer"><strong>WhatsApp</strong></a>.`
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
})();
