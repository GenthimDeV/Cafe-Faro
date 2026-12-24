import type { ImageMetadata } from 'astro';
import huila from '../assets/huila.webp';
import sidamo from '../assets/sidamo.webp';
import cerrado from '../assets/cerrado.webp';

export interface Coffee {
  name: string;
  image: ImageMetadata;
  /** Fondo de la sección, haz de luz y letra: cada café tiñe la pantalla entera. */
  colors: { ground: string; light: string; ink: string };
}

// Mismo orden que `coffees.items` en los diccionarios.
export const coffees: Coffee[] = [
  { name: 'Huila', image: huila, colors: { ground: '#d93d24', light: '#ea5532', ink: '#fff6e4' } },
  { name: 'Sidamo', image: sidamo, colors: { ground: '#fbd348', light: '#ffe58c', ink: '#0b4a46' } },
  { name: 'Cerrado', image: cerrado, colors: { ground: '#4a1d10', light: '#6b2c18', ink: '#ffd9ad' } },
];
