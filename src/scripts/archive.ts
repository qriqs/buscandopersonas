const archive = document.querySelector<HTMLElement>('[data-story-archive]');
const stage = archive?.querySelector<HTMLElement>('[data-story-stage]');
const view = archive?.querySelector<HTMLElement>('[data-story-window]');
const controls = archive?.querySelector<HTMLElement>('[data-story-controls]');
const position = controls?.querySelector<HTMLElement>('[data-story-position]');

if (archive && stage && view && controls && position) {
  const slides = [...view.querySelectorAll<HTMLElement>('[data-folio]')];
  const arrows = [...controls.querySelectorAll<HTMLButtonElement>('button')];
  const desktop = matchMedia('(min-width: 1080px) and (min-height: 780px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const number = view.querySelector<HTMLElement>('[data-years]');
  let active = 0;
  let distance = 0;
  let ticking = false;
  let counted = false;

  function baseTop() {
    const stickyTop = Number.parseFloat(getComputedStyle(stage!).top) || 0;
    const padding = Number.parseFloat(getComputedStyle(archive!).paddingTop) || 0;
    return window.scrollY + archive!.getBoundingClientRect().top + padding - stickyTop;
  }

  function updatePosition() {
    const current = slides.reduce((best, slide, index) =>
      Math.abs(slide.offsetLeft - view!.scrollLeft) < Math.abs(slides[best].offsetLeft - view!.scrollLeft) ? index : best, 0);
    if (current !== active) active = current;
    position!.textContent = `${active + 1} / ${slides.length}`;
    arrows[0].setAttribute('aria-disabled', String(active === 0));
    arrows[1].setAttribute('aria-disabled', String(active === slides.length - 1));
  }

  function draw() {
    ticking = false;
    if (archive!.dataset.pinned === 'true' && distance > 0) {
      const progress = Math.min(1, Math.max(0, (scrollY - baseTop()) / distance));
      view!.scrollLeft = progress * (view!.scrollWidth - view!.clientWidth);
    }
    updatePosition();
  }

  function queueDraw() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(draw);
    }
  }

  function measure() {
    const stickyTop = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 76;
    const pinned = desktop.matches && stage!.offsetHeight <= innerHeight - stickyTop - 8;
    distance = pinned ? Math.min(1350, view!.clientWidth * 1.06) : 0;
    archive!.dataset.pinned = String(pinned);
    archive!.style.setProperty('--story-travel', distance + 'px');
    queueDraw();
  }

  function move(direction: number) {
    const target = Math.max(0, Math.min(slides.length - 1, active + direction));
    if (target === active) return;
    const left = slides[target].offsetLeft;
    if (archive!.dataset.pinned === 'true') {
      const maximum = view!.scrollWidth - view!.clientWidth;
      window.scrollTo({ top: baseTop() + Math.min(1, left / maximum) * distance, behavior: 'auto' });
    } else {
      view!.scrollTo({ left, behavior: reduced.matches ? 'auto' : 'smooth' });
    }
  }

  controls.hidden = false;
  arrows.forEach((arrow) => arrow.addEventListener('click', () => move(Number(arrow.dataset.storyArrow))));
  view.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  view.addEventListener('scroll', updatePosition, { passive: true });
  window.addEventListener('scroll', queueDraw, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  desktop.addEventListener('change', measure);
  new ResizeObserver(measure).observe(stage);
  measure();

  if (number) {
    const count = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || counted) return;
      counted = true;
      count.disconnect();
      if (reduced.matches) return;
      const end = Number(number.dataset.years);
      const started = performance.now();
      function frame(time: number) {
        const elapsed = Math.min(1, (time - started) / 610);
        number!.textContent = String(Math.round(end * (1 - (1 - elapsed) ** 3)));
        if (elapsed < 1 && !reduced.matches) requestAnimationFrame(frame);
        else number!.textContent = String(end);
      }
      requestAnimationFrame(frame);
    }, { root: view, threshold: 0.7 });
    count.observe(number);
  }
}
