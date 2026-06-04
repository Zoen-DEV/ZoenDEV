/*
 * Constantes globales del sitio: enlaces de contacto y CV.
 * Lenguaje-neutro. Fuente única para evitar URLs duplicadas por el código.
 */

export const site = {
  name: 'Enzo Holgado',
  role: 'Full Stack Developer',
  url: 'https://enzoholgado.vercel.app',
} as const;

export const contact = {
  email: 'holasumaqstudios@gmail.com',
  whatsapp: 'https://wa.me/573223804216',
  linkedin: 'https://www.linkedin.com/in/enzo-gabriel-holgado',
  github: 'https://github.com/Zoen-DEV',
  // CV en Drive (no PDF local). Abre en pestaña nueva.
  cv: 'https://drive.google.com/file/d/1p-cWGYZGSQ8bYNy391D9JP4J5nAJADCG/view',
} as const;
