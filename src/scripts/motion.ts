// Level 2 editorial reveals. One shared observer; elements are revealed once and then unobserved.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => io.observe(el));
  // Safety net: never leave content hidden if the observer fails to fire (e.g. print, odd embeds).
  window.addEventListener('beforeprint', () => targets.forEach((el) => el.classList.add('is-in')));
}
