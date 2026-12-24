import type { Locale } from '../i18n';

// Precio del plan: único sitio donde se define. Los diccionarios lo piden ya con formato.
export const plan = { price: 18, currency: '$', grams: 250 } as const;

/** «18 $» en español y «$18» en inglés. */
export const priceIn = (lang: Locale) =>
  lang === 'es' ? `${plan.price} ${plan.currency}` : `${plan.currency}${plan.price}`;
