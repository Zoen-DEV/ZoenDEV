/*
 * Diccionario de UI — Español (primario).
 * Tono: sobrio con un destello. El cruce diseño↔ingeniería.
 * Layouts toleran que EN sea ~20-30% más corto.
 */

const es = {
  meta: {
    title: 'Enzo Holgado — Full Stack Developer',
    description:
      'Desarrollador full stack con foco en frontend. Traduzco diseño a código pixel-perfect y me importa cómo se siente el producto, no solo que funcione.',
    ogAlt: 'Portafolio de Enzo Holgado, Full Stack Developer',
  },
  nav: {
    about: 'Sobre mí',
    projects: 'Proyectos',
    skills: 'Skills',
    experience: 'Experiencia',
    contact: 'Contacto',
    cv: 'Ver CV',
    skipToContent: 'Saltar al contenido',
    menu: 'Menú',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    toggleLanguageLabel: 'Cambiar a inglés',
    languageLabel: 'Idioma',
  },
  hero: {
    role: 'Disponible · Remoto',
    headline: 'Desarrollador full stack, con el frontend como especialidad.',
    subline:
      'Construyo aplicaciones web con React, Next.js y Nest.js para equipos internacionales en remoto.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Hablemos',
    scrollHint: 'Desliza',
  },
  about: {
    label: 'Sobre mí',
    title: 'El cruce entre diseño e ingeniería.',
    body: [
      'Soy desarrollador full stack con tres años construyendo aplicaciones web complejas y peso real en frontend. Me importa cómo se siente un producto, no solo que compile.',
      'Trabajo en remoto para equipos internacionales. Me muevo cómodo desde la arquitectura de un backend en Nest.js hasta el último píxel de una animación CSS.',
      'Este sitio es mi prueba de trabajo: rápido, accesible y cuidado en cada detalle.',
    ],
  },
  projects: {
    label: 'Proyectos',
    title: 'Trabajo seleccionado.',
    caseStudyTitle: 'Casos de estudio',
    caseStudySubtitle: 'Dos proyectos contados a fondo.',
    moreTitle: 'Más trabajo',
    viewCase: 'Ver caso de estudio',
    visitLive: 'Ver en vivo',
    publicDemo: 'Demo pública',
  },
  skills: {
    label: 'Skills',
    title: 'Herramientas que uso a diario.',
    note: 'Una selección, no un inventario.',
  },
  experience: {
    label: 'Experiencia',
    title: 'Dónde he trabajado.',
    present: 'Actualidad',
  },
  contact: {
    label: 'Contacto',
    title: '¿Construimos algo?',
    body: 'Estoy abierto a oportunidades y colaboraciones. La forma más rápida de llegar a mí:',
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  caseStudy: {
    back: 'Volver al inicio',
    overview: 'Resumen',
    problem: 'El problema',
    decision: 'Decisión técnica',
    result: 'Resultado',
    stack: 'Stack',
    visit: 'Visitar el proyecto',
    nextProject: 'Siguiente proyecto',
  },
  footer: {
    rights: 'Hecho con Astro, criterio y mucho café.',
    backToTop: 'Volver arriba',
  },
} as const;

export default es;

/*
 * `as const` infiere tipos literales (cada string es su propio tipo). Para que
 * en.ts pueda usar OTROS textos manteniendo la misma forma, ensanchamos los
 * literales a `string` recursivamente. Así el tipo solo exige paridad de claves
 * y estructura — no que el inglés repita el texto español.
 */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof es>;
