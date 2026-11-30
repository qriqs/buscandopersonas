import Lenis from 'lenis';
import { animate, inView, scroll } from 'motion';
import 'lenis/dist/lenis.css';

const preference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const verticalProcess = matchMedia('(max-width: 760px)');
const hero = document.querySelector<HTMLElement>('.hero');
const atlas = hero?.querySelector<HTMLElement>('[data-atlas]');
const globe = atlas?.querySelector<HTMLImageElement>('.atlas-globe');
const traces = atlas?.querySelectorAll<SVGPathElement>('[data-gold-trace]');
const halo = atlas?.querySelector<SVGCircleElement>('[data-lima-halo]');
const process = document.querySelector<HTMLElement>('[data-process]');
const thread = process?.querySelector<HTMLElement>('[data-process-thread]');
const ease = [0.22, 1, 0.36, 1] as const;
let release = () => {};

function syncMotion() {
  release();
  if (preference.matches) return;

  const cleanups: Array<() => void> = [];
  if (finePointer.matches) {
    const lenis = new Lenis({ autoRaf: true, anchors: false, syncTouch: false, duration: 0.72 });
    cleanups.push(() => lenis.destroy());
  }

  if (hero && atlas && globe && traces?.length && halo) {
    const removeRotation = scroll((progress) => {
      globe.style.transform = `rotate(${progress * 9}deg)`;
    }, { target: hero, offset: ['start start', 'end start'] });
    cleanups.push(removeRotation, () => { globe.style.transform = ''; });

    cleanups.push(inView(atlas, () => {
      const sweeps = [...traces].map((trace, index) => animate(trace, { pathLength: [0, 1], opacity: [0, 1, 0] }, {
        delay: 0.18 + index * 0.35,
        duration: 2.25,
        ease,
        times: [0, 0.84, 1],
      }));
      const glow = animate(halo, { opacity: [0.16, 0.5, 0.16] }, { delay: 1.9, duration: 1.15 });
      cleanups.push(() => {
        sweeps.forEach((sweep) => sweep.cancel());
        glow.cancel();
      });
    }, { amount: 0.18 }));
  }

  if (process && thread) {
    const stopScroll = scroll((progress) => {
      const scale = Math.max(.015, progress);
      thread.style.transform = verticalProcess.matches ? `scaleY(${scale})` : `scaleX(${scale})`;
    }, { target: process, offset: ['start 0.87', 'end 0.72'] });
    cleanups.push(stopScroll, () => { thread.style.transform = ''; });
  }

  const titles = document.querySelectorAll<HTMLElement>('.search-page h2, .process-head h2, .team-details h2, .contact-info h2');
  cleanups.push(inView(titles, (title) => {
    const reveal = animate(title, { y: [9, 0], opacity: [.84, 1] }, { duration: .58, ease });
    cleanups.push(() => reveal.cancel());
  }, { amount: .28 }));

  release = () => cleanups.forEach((cleanup) => cleanup());
}

syncMotion();
preference.addEventListener('change', syncMotion);
finePointer.addEventListener('change', syncMotion);
verticalProcess.addEventListener('change', syncMotion);
