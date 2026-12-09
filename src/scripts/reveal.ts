// Chorégraphie sobre : apparitions au défilement, titres découpés mot à mot et barre de progression.
// Zéro tilt 3D sur les cartes, zéro compteur gadget ; tout reste visible sans JS et en reduced-motion.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Titres mot à mot -------------------------------------------------------
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  if (reduced) return;
  const text = el.textContent?.trim() ?? '';
  el.setAttribute('aria-label', text);
  el.innerHTML = text
    .split(/\s+/)
    .map((w, i) => `<span class="w" aria-hidden="true"><span style="--wi:${Math.min(i, 7)}">${w.replace(/</g, '&lt;')}</span></span>`)
    .join(' ');
  el.setAttribute('data-reveal', '');
});

// ---- Apparitions une seule fois au défilement -------------------------------
const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduced || !('IntersectionObserver' in window)) {
  els.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px 40px 0px', threshold: 0.01 },
  );
  els.forEach((el) => io.observe(el));
}

// ---- Barre de progression de lecture (fallback si animation-timeline absent) -
const progress = document.querySelector<HTMLElement>('[data-progress]');
if (progress && !reduced && !CSS.supports('animation-timeline: scroll()')) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', update);
  update();
}
