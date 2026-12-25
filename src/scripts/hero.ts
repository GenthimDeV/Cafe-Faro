import { Beam, lightFirstLine } from './beam';

const scene = document.querySelector<HTMLElement>('[data-scene="hero"]')!;
const hint = scene.querySelector<HTMLElement>('[data-hint]')!;
const rest = () => (innerWidth <= 820 ? { angle: 222, width: 21 } : lightFirstLine(scene, 15));
const beam = new Beam(scene, rest);
hint.style.opacity = '1';
beam.onTouch = () => (hint.style.opacity = '0');
// La página ya se ve con el haz en su sitio; cuando están las imágenes, barre la costa una vez.
const images = [...scene.querySelectorAll('img')].map((i) => i.decode().catch(() => {}));
Promise.race([Promise.all(images), new Promise((r) => setTimeout(r, 2500))]).then(() => beam.sweep());
