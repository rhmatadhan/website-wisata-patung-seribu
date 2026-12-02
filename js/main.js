const toggle = document.querySelector('[data-nav-toggle]');
const menu = document.querySelector('[data-nav-menu]');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
      toggle.focus();
    }
  });
}

const currentFile = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('[data-nav-menu] a').forEach((link) => {
  if (link.getAttribute('href') === currentFile) {
    link.setAttribute('aria-current', 'page');
  }
});

const galleryFilters = document.querySelectorAll('[data-gallery-filter]');
const galleryItems = document.querySelectorAll('[data-gallery-group]');

if (galleryFilters.length && galleryItems.length) {
  galleryFilters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selectedGroup = filter.getAttribute('data-gallery-filter');

      galleryFilters.forEach((item) => {
        const isActive = item === filter;
        item.classList.toggle('gallery-filter-active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });

      galleryItems.forEach((item) => {
        const isVisible =
          selectedGroup === 'all' ||
          item.getAttribute('data-gallery-group') === selectedGroup;
        item.hidden = !isVisible;
      });
    });
  });
}
