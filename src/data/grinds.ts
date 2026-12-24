import type { ImageMetadata } from 'astro';
import espresso from '../assets/espresso.webp';
import moka from '../assets/moka.webp';
import filter from '../assets/filtro.webp';
import mill from '../assets/molinillo.webp';

// De más fino a más grueso; mismo orden que `grind.items` en los diccionarios.
export const grinds: { id: string; image: ImageMetadata }[] = [
  { id: 'espresso', image: espresso },
  { id: 'moka', image: moka },
  { id: 'filter', image: filter },
  { id: 'whole', image: mill },
];

/** Molienda con la que se abre la sección: la moka es la cafetera de la marca. */
export const defaultGrind = 1;
