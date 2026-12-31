/** Blog articles: phone menu and copy buttons. The lead form lives on the page each article links to. */
(function () {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('siteNav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });

  // Keyword lists: the buttons stay hidden without JavaScript
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const list = document.getElementById(btn.dataset.copy);
    const label = btn.textContent;
    btn.hidden = false;
    btn.setAttribute('aria-live', 'polite');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(list.textContent);
        btn.textContent = 'Copied';
      } catch (err) {
        getSelection().selectAllChildren(list);
        btn.textContent = 'Selected, now copy it';
      }
      setTimeout(() => { btn.textContent = label; }, 2500);
    });
  });
})();
