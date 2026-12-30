/** Blog articles: phone menu only. The lead form lives on the page each article links to. */
(function () {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('siteNav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });
})();
