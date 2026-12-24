import type { Locale } from '../i18n';

export type AnchorKey = 'content' | 'coffees' | 'grind' | 'month' | 'plan' | 'faq';

// Anclas en el idioma de cada versión.
export const anchors: Record<Locale, Record<AnchorKey, string>> = {
  es: {
    content: 'contenido',
    coffees: 'cafes',
    grind: 'molienda',
    month: 'como-funciona',
    plan: 'plan',
    faq: 'preguntas',
  },
  en: {
    content: 'content',
    coffees: 'coffees',
    grind: 'grind',
    month: 'how-it-works',
    plan: 'plan',
    faq: 'faq',
  },
};
