const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
const trigger = menu?.querySelector('summary');
const header = document.querySelector<HTMLElement>('[data-header]');
const floating = document.querySelector<HTMLAnchorElement>('[data-floating-contact]');

if (menu?.open) menu.open = false;

menu?.addEventListener('keydown', (event) => {
  if (!menu.open) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    menu.open = false;
    trigger?.focus();
  }
  if (event.key === 'Tab' && trigger) {
    const last = menu.querySelector<HTMLAnchorElement>('nav a:last-child');
    if (event.shiftKey && document.activeElement === trigger && last) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      trigger.focus();
    }
  }
});

menu?.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
});

document.addEventListener('pointerdown', (event) => {
  if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
});

matchMedia('(min-width: 931px)').addEventListener('change', (event) => {
  if (event.matches && menu) menu.open = false;
});

function syncHeader() {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
}
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

if (floating) {
  const onScreen = new Set<Element>();
  const mobile = matchMedia('(max-width: 760px)');
  function syncFloating() {
    floating!.hidden = !mobile.matches || onScreen.size > 0 || Boolean(menu?.open);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    }
    syncFloating();
  }, { rootMargin: '-64px 0px 0px 0px' });
  document.querySelectorAll('[data-primary-whatsapp], #historias, #investigaciones, #preguntas, #contacto, .site-footer').forEach((item) => observer.observe(item));
  mobile.addEventListener('change', syncFloating);
  menu?.addEventListener('toggle', syncFloating);
}
