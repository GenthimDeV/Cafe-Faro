import { DAYS, cupsLeft, phaseOf, phases } from '../data/month';
import { still } from './beam';

const root = document.querySelector<HTMLElement>('[data-month]')!;
const dial = root.querySelector<HTMLElement>('.dial')!;
const light = root.querySelector<HTMLElement>('.light')!;
const top = root.querySelector<HTMLElement>('.top')!;
const marks = [...root.querySelectorAll<HTMLElement>('.day')];
const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-go]')];
const which = root.querySelector('[data-which]')!;
const name = root.querySelector('[data-name]')!;
const what = root.querySelector('[data-what]')!;
const copy: { name: string; text: string; last?: string }[] = JSON.parse(root.dataset.phases!);
const STEP = 360 / DAYS;
let turn = 0; // grados acumulados: así el haz nunca da la vuelta por el lado largo
let goal = 0;
let frame = 0;
let day = 0;

const show = (d: number) => {
  if (d === day) return;
  day = d;
  const i = phaseOf(d);
  const label = root.dataset.dayLabel!.replace('{n}', String(d));
  which.textContent = label;
  name.textContent = copy[i].name;
  what.textContent = d === phases[2].to ? copy[i].last! : copy[i].text.replace('{n}', String(cupsLeft(d)));
  dial.setAttribute('aria-valuenow', String(d));
  dial.setAttribute('aria-valuetext', `${label}: ${copy[i].name}`);
  buttons.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
};
const paint = () => {
  light.style.transform = `rotate(${turn.toFixed(2)}deg)`;
  top.style.transform = `translate(-50%, -50%) rotate(${(turn + 90).toFixed(2)}deg)`;
  const at = (((turn / STEP) % DAYS) + DAYS) % DAYS;
  show((Math.round(at) % DAYS) + 1);
  marks.forEach((m, i) => {
    const far = Math.abs(((i - at + DAYS * 1.5) % DAYS) - DAYS / 2);
    m.classList.toggle('lit', far < 1.6);
    m.classList.toggle('on', i + 1 === day);
  });
};
const run = () => {
  const d = goal - turn;
  turn = still.matches || Math.abs(d) < 0.1 ? goal : turn + d * 0.14;
  paint();
  frame = turn === goal ? 0 : requestAnimationFrame(run);
};
/** Lleva el haz a un ángulo por el camino más corto. */
const aim = (deg: number) => {
  goal = turn + ((((deg - turn) % 360) + 540) % 360) - 180;
  if (!frame) frame = requestAnimationFrame(run);
};
const toDay = (d: number) => aim((((d - 1 + DAYS) % DAYS) * 360) / DAYS);
const angleOf = (e: PointerEvent) => {
  const r = dial.getBoundingClientRect();
  return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI + 90;
};

let holding = false;
dial.addEventListener('pointerdown', (e) => {
  holding = true;
  if (e.pointerType === 'mouse') dial.setPointerCapture(e.pointerId);
  aim(angleOf(e));
});
dial.addEventListener('pointermove', (e) => holding && aim(angleOf(e)));
const drop = () => {
  if (!holding) return;
  holding = false;
  aim(Math.round(goal / STEP) * STEP);
};
dial.addEventListener('pointerup', drop);
dial.addEventListener('pointercancel', drop);
dial.addEventListener('keydown', (e) => {
  const move: Record<string, number> = { ArrowRight: day + 1, ArrowUp: day + 1, ArrowLeft: day - 1, ArrowDown: day - 1, Home: 1, End: DAYS, PageUp: day + 5, PageDown: day - 5 };
  if (!(e.key in move)) return;
  e.preventDefault();
  toDay((((move[e.key] - 1) % DAYS) + DAYS) % DAYS + 1);
});
buttons.forEach((b) => b.addEventListener('click', () => toDay(Number(b.dataset.go))));

// Al llegar, el haz da una vuelta al mes y se para en el día 1.
if (!still.matches) {
  turn = -150;
  new IntersectionObserver((entries, io) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    goal = 0;
    if (!frame) frame = requestAnimationFrame(run);
  }, { threshold: 0.45 }).observe(dial);
}
paint();
