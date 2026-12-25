import { beamShape, still } from './beam';

// Sin JavaScript, los botones «Suscribirme» siguen llevando al plan. Con él abren esta hoja.
// Todo vive en memoria: no se envía ni se guarda nada.
const dialog = document.querySelector<HTMLDialogElement>('[data-dialog]')!;
const $ = <T extends HTMLElement>(s: string) => dialog.querySelector<T>(s)!;
const $$ = <T extends HTMLElement>(s: string) => [...dialog.querySelectorAll<T>(s)];
const msg: Record<string, string> = JSON.parse(dialog.dataset.messages!);
const sheet = $('.sheet');
const form = $<HTMLFormElement>('form');
const steps = $$('[data-step]');
const bags = $$('.bag');
const coffees = $$<HTMLInputElement>('[name="coffee"]');
const fields = $$<HTMLInputElement>('[data-field]');
const choiceError = $('[data-choice-error]');
const confirmButton = $<HTMLButtonElement>('[data-confirm]');
const done = $('[data-done]');
let step = 1;
let wait = 0;
let frame = 0;

const chosen = (name: string) => form.querySelector<HTMLInputElement>(`[name="${name}"]:checked`);
const value = (name: string) => form.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value.trim();

const go = (n: number, focus = true) => {
  step = n;
  steps.forEach((s, i) => (s.hidden = i + 1 !== n));
  $('[data-progress]').textContent = msg.progress.replace('{n}', String(n)).replace('{total}', String(steps.length));
  $('[data-back]').hidden = n === 1;
  $('[data-next]').hidden = n === steps.length;
  confirmButton.hidden = n !== steps.length;
  choiceError.hidden = true;
  if (n === steps.length) {
    $('[data-sum="coffee"]').textContent = `${chosen('coffee')!.value}\n${chosen('grind')!.dataset.label}`;
    $('[data-sum="delivery"]').textContent = `${value('name')}\n${value('address')}\n${value('postal')} ${value('city')}\n${value('email')}`;
  }
  form.scrollTop = 0;
  if (focus) steps[n - 1].querySelector('h2')!.focus();
};

const paintBag = () => {
  const i = Math.max(0, coffees.findIndex((c) => c.checked));
  sheet.style.cssText = coffees[i].dataset.vars!;
  bags.forEach((b, k) => b.classList.toggle('on', k === i));
};
form.addEventListener('change', () => {
  paintBag();
  if (chosen('coffee') && chosen('grind')) choiceError.hidden = true;
});

const problem = (input: HTMLInputElement) => {
  const v = input.value.trim();
  if (!v) return msg.required;
  if (input.name === 'email' && !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v)) return msg.email;
  if (input.name === 'postal' && !/^[A-Za-z0-9][A-Za-z0-9 -]{2,8}[A-Za-z0-9]$/.test(v)) return msg.postal;
  return '';
};
const check = (input: HTMLInputElement) => {
  const text = problem(input);
  const out = $(`#${input.id}-error`);
  out.textContent = text;
  out.hidden = !text;
  if (text) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  return !text;
};
// Un campo no se queja hasta que se ha pasado por él.
fields.forEach((input) => {
  input.addEventListener('blur', () => {
    if (!input.value && !input.dataset.touched) return;
    input.dataset.touched = 'true';
    check(input);
  });
  input.addEventListener('input', () => input.dataset.touched && check(input));
});

const advance = () => {
  if (step === 1 && !(chosen('coffee') && chosen('grind'))) {
    choiceError.hidden = false;
    form.querySelector<HTMLInputElement>(`[name="${chosen('coffee') ? 'grind' : 'coffee'}"]`)!.focus();
    return;
  }
  if (step === 2) {
    const wrong = fields.filter((input) => {
      input.dataset.touched = 'true';
      return !check(input);
    });
    if (wrong.length) return wrong[0].focus();
  }
  if (step < steps.length) go(step + 1);
};

const dawn = () => {
  $('[data-done-title]').textContent = msg.title.replace('{name}', value('name').split(/\s+/)[0]);
  $('[data-done-text]').textContent = msg.text.replace('{coffee}', chosen('coffee')!.value);
  done.hidden = false;
  const tower = done.querySelector('.tower')!.getBoundingClientRect();
  const box = done.getBoundingClientRect();
  const x = tower.left - box.left + tower.width * 0.472;
  const y = tower.top - box.top + tower.height * 0.2575;
  const t0 = performance.now();
  const open = () => {
    const k = still.matches ? 1 : Math.min(1, (performance.now() - t0) / 1100);
    done.style.setProperty('--beam', beamShape(x, y, { angle: 20 - 60 * (1 - k), width: 8 + 172 * k ** 3 }));
    if (k < 1) frame = requestAnimationFrame(open);
    else $('[data-done-title]').focus();
  };
  open();
};
const busy = (on: boolean) => {
  confirmButton.disabled = on;
  confirmButton.setAttribute('aria-busy', String(on));
  confirmButton.textContent = on ? msg.confirming : msg.confirm;
};
confirmButton.addEventListener('click', () => {
  busy(true);
  wait = window.setTimeout(() => {
    busy(false);
    dawn();
  }, 900);
});

$('[data-next]').addEventListener('click', advance);
$('[data-back]').addEventListener('click', () => go(step - 1));
$$('[data-goto]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.goto))));
$$('[data-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || (e.target as Element).tagName !== 'INPUT') return;
  e.preventDefault();
  advance();
});
dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());

const reset = () => {
  clearTimeout(wait);
  cancelAnimationFrame(frame);
  busy(false);
  form.reset();
  done.hidden = true;
  fields.forEach((input) => {
    delete input.dataset.touched;
    input.removeAttribute('aria-invalid');
    $(`#${input.id}-error`).hidden = true;
  });
};

document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLElement>('[data-subscribe]');
  if (!link) return;
  e.preventDefault();
  e.stopPropagation();
  reset();
  // Lo que se haya estado mirando en la página llega ya marcado.
  const coffee = link.dataset.coffee ?? document.querySelector('[data-coffees] [aria-pressed="true"]')?.textContent;
  const seen = document.querySelector<HTMLInputElement>('[name="grind-view"]:checked');
  const grinds = $$<HTMLInputElement>('[name="grind"]');
  const grind = link.dataset.grindId ? grinds.find((g) => g.value === link.dataset.grindId) : grinds[Number(seen?.value ?? 1)];
  coffees.forEach((c) => (c.checked = c.value === coffee));
  if (grind) grind.checked = true;
  paintBag();
  go(1, false);
  dialog.showModal();
  steps[0].querySelector('h2')!.focus();
}, true);
