/**
 * Lead delivery shared by the homepage and taxi page audit forms.
 * Sends the lead by email through FormSubmit. Until the inbox owner confirms
 * FormSubmit's activation email, or if sending fails, the popup asks the visitor
 * to send the same details on WhatsApp.
 */
(function () {
  // After activation, FormSubmit emails a random alias that can replace this address to hide it
  const FORMSUBMIT_RECIPIENT = 'iammostafizurads@gmail.com';
  const WHATSAPP_NUMBER = '8801531986507';

  async function sendEmail(lead, subject, honeypot) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_RECIPIENT}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          _replyto: lead.Email,
          _template: 'table',
          _honey: honeypot,
          ...lead
        }),
        signal: controller.signal
      });
      const result = await response.json();
      // FormSubmit returns success as a string, and "false" while the form awaits activation
      const accepted = response.ok && String(result.success) === 'true';
      if (!accepted) console.warn('Lead email not accepted:', result.message);
      return accepted;
    } catch (err) {
      console.warn('Lead email failed:', err);
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * getLead() returns { Label: value }. The modal needs [data-lead-title],
   * [data-lead-text] and [data-lead-whatsapp] elements.
   */
  window.setupLeadForm = function ({ form, modal, getLead, subject, greeting, receivedText }) {
    const title = modal.querySelector('[data-lead-title]');
    const text = modal.querySelector('[data-lead-text]');
    const whatsApp = modal.querySelector('[data-lead-whatsapp]');
    const whatsAppLabel = whatsApp.querySelector('span');
    const submitBtn = form.querySelector('[type="submit"]');
    const submitLabel = submitBtn.querySelector('span');
    const pending = {
      title: title.textContent,
      text: text.textContent,
      whatsApp: whatsAppLabel.textContent,
      submit: submitLabel.textContent
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitBtn.disabled) return;

      const lead = getLead();
      const lines = Object.entries(lead).map(([label, value]) => `${label}: ${value}`);
      whatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent([greeting, ...lines].join('\n'))}`;

      submitBtn.disabled = true;
      submitLabel.textContent = 'Sending...';
      const emailed = await sendEmail(lead, subject, form.querySelector('[name="_honey"]').value);
      submitBtn.disabled = false;
      submitLabel.textContent = pending.submit;

      title.textContent = emailed ? 'Audit Request Received!' : pending.title;
      text.textContent = emailed ? receivedText : pending.text;
      whatsAppLabel.textContent = emailed ? 'Message Me on WhatsApp Too' : pending.whatsApp;
      // Keep the entered details unless the email was accepted
      if (emailed) form.reset();

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  };
})();
