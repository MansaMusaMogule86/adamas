// Level 1 motion + navigation behaviour. No scroll listeners: an IntersectionObserver drives the header state.
const header = document.querySelector<HTMLElement>('[data-header]');
const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
if (header && sentinel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);
}

// Mega menu: native <details> (works without JS); JS adds Escape, outside-click and focus-out dismissal.
const mega = document.querySelector<HTMLDetailsElement>('[data-mega]');
if (mega) {
  const summary = mega.querySelector('summary');
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mega.open) { mega.open = false; summary?.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (mega.open && !mega.contains(e.target as Node)) mega.open = false;
  });
  mega.addEventListener('focusout', (e) => {
    const next = e.relatedTarget as Node | null;
    if (next && !mega.contains(next)) mega.open = false;
  });
}

// Mobile drawer: native <dialog> gives focus trapping, Escape and inert background for free.
const drawer = document.querySelector<HTMLDialogElement>('[data-drawer]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-drawer-open]');
if (drawer && openBtn && typeof drawer.showModal === 'function') {
  const setOpen = (open: boolean) => {
    openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };
  openBtn.setAttribute('aria-expanded', 'false');
  openBtn.addEventListener('click', () => { drawer.showModal(); setOpen(true); });
  drawer.querySelector('[data-drawer-close]')?.addEventListener('click', () => drawer.close());
  drawer.addEventListener('close', () => { setOpen(false); openBtn.focus(); });
  drawer.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) drawer.close(); });
  // Close if the viewport grows past the mobile breakpoint.
  window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => { if (e.matches && drawer.open) drawer.close(); });
}
