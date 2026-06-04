/*
 * Skills curadas, NO exhaustivas (CLAUDE.md). ~12-15 agrupadas.
 * Se omiten deliberadamente las menos relevantes (Photoshop, Canva, etc.).
 * Los nombres de tecnología no se traducen; solo el título del grupo.
 */

import type { LocalizedText } from '@data/projects';

export interface SkillGroup {
  title: LocalizedText;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: { es: 'Frontend', en: 'Frontend' },
    items: [
      'React',
      'Next.js',
      'Astro',
      'TypeScript',
      'CSS / Sass',
      'Redux',
    ],
  },
  {
    title: { es: 'Backend', en: 'Backend' },
    items: [
      'Node.js',
      'Nest.js',
      'Express',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    title: { es: 'Tooling', en: 'Tooling' },
    items: ['Docker', 'Jest', 'Git'],
  },
];
