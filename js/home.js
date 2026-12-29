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
  const playInline = (button, box, path, title) => $(button).addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube.com/embed/' + path + 'autoplay=1&rel=0&enablejsapi=1';
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    $(box).replaceChildren(frame);
  });
  playInline('playVideo', 'videoContainer', 'Pobp8ena5Hg?', 'Meet Mostafizur Rahman, Google Ads specialist');
  // The channel's "uploads" playlist (channel id with UU in place of UC), so new videos appear by themselves
  playInline('playChannel', 'channelPlayer', 'videoseries?list=UUwPLziDz1aqejJJ0T5q7hlA&', 'Latest videos from PPC Mostafiz');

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

  // Motion: skipped when the visitor prefers less of it
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      const decimals = (el.dataset.count.split('.')[1] || '').length;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(Math.max(now - start, 0) / 1400, 1);
        const n = target * (1 - Math.pow(1 - t, 3));
        el.textContent = (el.dataset.prefix || '') + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.card, .review, .screen, .tools, .results, .proof, .tiles4 > div, .steps li, .circles, .compare, .checks > div, .banner').forEach((el) => {
      // Only hide what is still below the screen, so nothing visible flickers
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rise');
      seen.observe(el);
    });
  }

  // Hide the phone action bar while the form is on screen
  new IntersectionObserver(([entry]) => {
    $('actionBar').classList.toggle('away', entry.isIntersecting);
  }).observe($('contact'));
})();
