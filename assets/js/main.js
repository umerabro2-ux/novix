(() => {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks && !document.body.classList.contains('page-account') && !navLinks.querySelector('[data-account-link]')) {
    const accountLink = document.createElement('a');
    accountLink.href = 'account.html';
    accountLink.dataset.accountLink = '';
    accountLink.textContent = 'Sign in';
    const callToAction = navLinks.querySelector('.nav-cta');
    navLinks.insertBefore(accountLink, callToAction || null);
  }
  if (document.querySelector('#tool-directory')) {
    const styles = document.createElement('link');
    styles.rel = 'stylesheet'; styles.href = 'assets/css/toolbox.css'; document.head.append(styles);
  }
  const year = document.querySelector('[data-year]');
  if (year?.parentElement) {
    year.parentElement.classList.add('maker-credit');
    year.parentElement.textContent = 'Made by Umer Shahid';
  }
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  const newsletter = document.querySelector('#newsletter-form');
  if (newsletter) newsletter.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#newsletter-status');
    if (status) status.textContent = 'Thanks for your interest. Subscriptions are not active yet, and your address was not sent or saved.';
  });
})();
