/** Hacia dónde apunta el haz y cuánto abre a cada lado, en grados. A 180 ya es de día. */
export interface Aim {
  angle: number;
  width: number;
}

export const still = matchMedia('(prefers-reduced-motion: reduce)');
const REACH = 3000;
const DAY = 180;

/** Recorte en forma de haz que sale de (x, y). */
export function beamShape(x: number, y: number, { angle, width }: Aim, reach = REACH) {
  if (width >= DAY - 0.5) return 'none';
  const n = Math.max(2, Math.ceil(width / 8));
  const arc = Array.from({ length: n * 2 + 1 }, (_, i) => {
    const a = ((angle + (width * (i - n)) / n) * Math.PI) / 180;
    return `${(x + reach * Math.cos(a)).toFixed(1)}px ${(y + reach * Math.sin(a)).toFixed(1)}px`;
  });
  return `polygon(${x.toFixed(1)}px ${y.toFixed(1)}px,${arc.join(',')})`;
}

/** Sitio de la lámpara en la escena; en la imagen del faro está siempre en el mismo punto. */
function lampOf(scene: HTMLElement): [number, number] {
  const t = scene.querySelector('[data-day] .tower')!.getBoundingClientRect();
  const s = scene.getBoundingClientRect();
  return [t.left - s.left + t.width * 0.472, t.top - s.top + t.height * 0.2575];
}

/** El borde de abajo del haz pasa entre las dos líneas del titular: una queda de día y la otra, de noche. */
export function lightFirstLine(scene: HTMLElement, width: number): Aim {
  const [x, y] = lampOf(scene);
  const s = scene.getBoundingClientRect();
  const line = scene.querySelector('[data-day] .title span')!.getBoundingClientRect();
  const left = line.left - s.left < x;
  const far = (left ? line.left : scene.querySelector('[data-day] .title')!.getBoundingClientRect().right) - s.left;
  const edge = (Math.atan2(line.bottom - line.height * 0.02 - s.top - y, far - x) * 180) / Math.PI;
  return { angle: ((edge + 360) % 360) + (left ? width : -width), width };
}

/** La luz de una escena: se gira con el ratón o el dedo, y al tocar la lámpara amanece. */
export class Beam {
  aim: Aim;
  onTouch?: () => void;
  private day: HTMLElement;
  private lamp: HTMLButtonElement;
  private frame = 0;
  private turning = 0;
  private target = 0;
  private grab: { x: number; y: number } | null = null;
  private dragged = false;

  constructor(private scene: HTMLElement, private rest: () => Aim) {
    this.day = scene.querySelector('[data-day]')!;
    this.lamp = scene.querySelector('[data-lamp]')!;
    this.aim = rest();
    this.measure();
    new ResizeObserver(() => this.measure()).observe(scene);

    this.lamp.addEventListener('click', () => {
      if (this.dragged) return;
      this.onTouch?.();
      this.toggle();
    });
    scene.addEventListener('pointerdown', (e) => {
      if ((e.target as Element).closest('a')) return;
      this.grab = { x: e.clientX, y: e.clientY };
      this.dragged = false;
    });
    addEventListener('pointermove', (e) => this.move(e));
    const drop = () => {
      this.grab = null;
      setTimeout(() => (this.dragged = false), 50);
    };
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
  }

  get lit() {
    return this.aim.width > 120;
  }

  toggle() {
    const rest = this.rest();
    if (this.lit) this.to(rest, 800);
    else this.to({ angle: this.aim.angle, width: DAY }, 900);
  }

  /** Da una vuelta y se queda alumbrando el titular. */
  sweep() {
    const rest = this.rest();
    if (still.matches || this.lit) return;
    this.aim = { angle: rest.angle + 170, width: rest.width };
    this.to(rest, 2200);
  }

  set(aim: Aim) {
    cancelAnimationFrame(this.frame);
    this.aim = aim;
    this.paint();
  }

  private to(end: Aim, ms: number) {
    const start = { ...this.aim };
    const t0 = performance.now();
    cancelAnimationFrame(this.frame);
    const step = () => {
      const k = still.matches ? 1 : Math.min(1, (performance.now() - t0) / ms);
      const e = 1 - (1 - k) ** 3;
      this.aim = {
        angle: start.angle + (end.angle - start.angle) * e,
        width: start.width + (end.width - start.width) * e,
      };
      this.paint();
      if (k < 1) this.frame = requestAnimationFrame(step);
    };
    step();
  }

  private measure() {
    const [x, y] = lampOf(this.scene);
    this.scene.style.setProperty('--lx', `${x}px`);
    this.scene.style.setProperty('--ly', `${y}px`);
    this.paint();
  }

  private paint() {
    const [x, y] = lampOf(this.scene);
    this.day.style.setProperty('--beam', beamShape(x, y, this.aim));
    this.lamp.setAttribute('aria-label', (this.lit ? this.lamp.dataset.on : this.lamp.dataset.off) ?? '');
  }

  private move(e: PointerEvent) {
    if (this.lit) return;
    if (this.grab) {
      if (Math.hypot(e.clientX - this.grab.x, e.clientY - this.grab.y) > 8) {
        this.dragged = true;
        this.onTouch?.();
      }
      if (this.dragged) this.turn(e, 0.5);
    } else if (e.pointerType === 'mouse' && this.scene.contains(e.target as Node)) {
      this.turn(e, 0.12);
    }
  }

  private turn(e: PointerEvent, ease: number) {
    cancelAnimationFrame(this.frame);
    const s = this.scene.getBoundingClientRect();
    const [x, y] = lampOf(this.scene);
    this.target = (Math.atan2(e.clientY - s.top - y, e.clientX - s.left - x) * 180) / Math.PI;
    if (this.turning) return;
    const step = () => {
      const d = ((((this.target - this.aim.angle) % 360) + 540) % 360) - 180;
      this.aim = { ...this.aim, angle: this.aim.angle + d * ease };
      this.paint();
      this.turning = Math.abs(d) > 0.2 && !this.lit ? requestAnimationFrame(step) : 0;
    };
    this.turning = requestAnimationFrame(step);
  }
}
