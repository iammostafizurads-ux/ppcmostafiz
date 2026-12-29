/** Homepage behaviour: menu, video, audit form popup, phone action bar. */
(function () {
  const $ = (id) => document.getElementById(id);

  // Phone menu
  const menuBtn = $('mobileMenuBtn');
  const nav = $('siteNav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  // YouTube loads only when the visitor presses play, which keeps the page fast
  $('playVideo').addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube.com/embed/Pobp8ena5Hg?autoplay=1&rel=0&enablejsapi=1';
    frame.title = 'Meet Mostafizur Rahman, Google Ads specialist';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    $('videoContainer').replaceChildren(frame);
  });

  // Audit form (delivery lives in js/leads.js)
  const form = $('auditForm');
  const modal = $('formSuccessModal');
  const value = (id) => $(id).value.trim();
  window.setupLeadForm({
    form,
    modal,
    subject: 'New Google Ads audit request',
    greeting: "Hi Mostafiz, I'd like a free Google Ads audit.",
    receivedText: 'Thank you! Your details have been sent to Mostafizur Rahman, who will review them within 24 business hours.',
    getLead: () => ({
      Name: value('clientName'),
      Phone: value('clientPhone'),
      Email: value('clientEmail'),
      Website: value('clientWebsite'),
      'Monthly ad spend': value('clientBudget'),
      Goal: value('clientMessage') || 'Not specified'
    })
  });

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    $('submitAuditBtn').focus();
  };
  // Move keyboard focus into the popup when leads.js opens it
  new MutationObserver(() => {
    if (!modal.classList.contains('hidden')) $('auditWhatsAppBtn').focus();
  }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  $('closeModalBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });

  // Hide the phone action bar while the form is on screen
  new IntersectionObserver(([entry]) => {
    $('actionBar').classList.toggle('away', entry.isIntersecting);
  }).observe($('contact'));
})();
