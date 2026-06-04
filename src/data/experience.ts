/*
 * Timeline de experiencia. Empresas reales, remoto e internacional => credibilidad.
 * Fechas y empresas no se traducen; el rol/resumen sí.
 */

import type { LocalizedText } from '@data/projects';

export interface Job {
  company: string;
  /** ubicación / modalidad: "Remoto · Bogotá" */
  location: LocalizedText;
  /** etiqueta de periodo ya formateada por idioma */
  period: LocalizedText;
  /** sigue activo => se marca como "Actualidad" */
  current?: boolean;
  role: LocalizedText;
}

export const jobs: Job[] = [
  {
    company: 'QBYK SAS',
    current: true,
    location: {
      es: 'Remoto · Bogotá',
      en: 'Remote · Bogotá',
    },
    period: {
      es: 'Sep 2024 — Actualidad',
      en: 'Sep 2024 — Present',
    },
    role: {
      es: 'Desarrollo full stack de aplicaciones web complejas.',
      en: 'Full stack development of complex web applications.',
    },
  },
  {
    company: 'Limboteams',
    location: {
      es: 'Remoto · La Plata',
      en: 'Remote · La Plata',
    },
    period: {
      es: 'Jun 2023 — May 2024',
      en: 'Jun 2023 — May 2024',
    },
    role: {
      es: 'Frontend y full stack en producto, con foco en experiencia de usuario.',
      en: 'Frontend and full stack product work, with a focus on user experience.',
    },
  },
  {
    company: 'We Exchange',
    location: {
      es: 'Remoto · Lima',
      en: 'Remote · Lima',
    },
    period: {
      es: 'Dic 2022 — May 2023',
      en: 'Dec 2022 — May 2023',
    },
    role: {
      es: 'Desarrollo de interfaces y features de producto.',
      en: 'Interface and product feature development.',
    },
  },
];
