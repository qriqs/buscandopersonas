import Lenis from 'lenis';
import { animate, inView, scroll } from 'motion';
import 'lenis/dist/lenis.css';

const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const atlas = document.querySelector<HTMLElement>('[data-atlas]');
const timeline = document.querySelector<HTMLElement>('[data-story-timeline]');
const storyThread = timeline?.querySelector<HTMLElement>('[data-story-thread]');
const trace = atlas?.querySelector<SVGPathElement>('[data-gold-trace]');
const halo = atlas?.querySelector<SVGCircleElement>('[data-lima-halo]');
let stopMotion = () => {};

function syncMotion() {
  stopMotion();
  if (preference.matches) return;

  const cleanups: Array<() => void> = [];
  if (finePointer.matches) {
    const lenis = new Lenis({ autoRaf: true, anchors: false, syncTouch: false, duration: 0.75 });
    cleanups.push(() => lenis.destroy());
  }

  if (atlas && trace && halo) {
    const stopObserving = inView(atlas, () => {
      const entrance = animate(atlas, { y: [7, 0], opacity: [0.94, 1] }, { duration: 0.85, ease: [0.22, 1, 0.36, 1] });
      const sweep = animate(trace, { pathLength: [0, 1], opacity: [0.15, 1, 0] }, {
        delay: 0.25,
        duration: 1.9,
        ease: [0.22, 1, 0.36, 1],
        times: [0, 0.8, 1],
      });
      const glow = animate(halo, { opacity: [0.16, 0.48, 0.16] }, { delay: 1.6, duration: 0.85 });
      cleanups.push(() => {
        entrance.cancel();
        sweep.cancel();
        glow.cancel();
      });
    }, { amount: 0.2 });
    cleanups.push(stopObserving);
  }

  if (timeline && storyThread) {
    const light = animate(storyThread, { scaleY: [0.12, 1] }, { ease: 'linear' });
    const stopScroll = scroll(light, { target: timeline, offset: ['start 0.78', 'end 0.58'] });
    cleanups.push(() => {
      stopScroll();
      light.cancel();
    });
  }

  stopMotion = () => cleanups.forEach((stop) => stop());
}

syncMotion();
preference.addEventListener('change', syncMotion);
finePointer.addEventListener('change', syncMotion);
