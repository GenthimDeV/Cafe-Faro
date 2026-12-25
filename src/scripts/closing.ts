import { Beam, lightFirstLine, still } from './beam';

// Aquí la luz va al revés que en la portada: se llega de día y, al bajar, anochece.
const scene = document.querySelector<HTMLElement>('[data-scene="closing"]')!;
const rest = () => (innerWidth <= 820 ? { angle: 292, width: 24 } : lightFirstLine(scene, 15));
const beam = new Beam(scene, rest);
let touched = false;
beam.onTouch = () => (touched = true);
scene.querySelector('[data-lamp]')!.addEventListener('click', () => (touched = true));

let queued = false;
const follow = () => {
  queued = false;
  if (touched || still.matches) return;
  const { top, height } = scene.getBoundingClientRect();
  if (top > innerHeight || top + height < 0) return;
  const k = Math.min(1, Math.max(0, (innerHeight - top - height * 0.42) / (height * 0.5)));
  const { angle, width } = rest();
  if (k < 1 || Math.abs(beam.aim.width - width) > 1) beam.set({ angle, width: 180 - (180 - width) * k });
};
addEventListener('scroll', () => {
  if (!queued) requestAnimationFrame(follow);
  queued = true;
}, { passive: true });
follow();
