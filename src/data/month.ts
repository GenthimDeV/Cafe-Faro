// El mes del faro: en qué día empieza y acaba cada fase.
// Mismo orden que `month.phases` en los diccionarios.
export const DAYS = 30;
export const phases = [
  { from: 1, to: 2 },
  { from: 3, to: 4 },
  { from: 5, to: 24 },
  { from: 25, to: 28 },
  { from: 29, to: 30 },
] as const;

/** Tazas de filtro que salen de una bolsa de 250 g, a 15 g por taza. */
export const CUPS = 16;
export const phaseOf = (day: number) => phases.findIndex((p) => day >= p.from && day <= p.to);

/** Tazas que quedan en la bolsa un día dado, si se reparte a lo largo de la fase de disfrute. */
export const cupsLeft = (day: number) => {
  const { from, to } = phases[2];
  return Math.max(1, Math.round(CUPS * (1 - (day - from) / (to - from + 1))));
};
