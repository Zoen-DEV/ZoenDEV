/*
 * Fuente de verdad de proyectos. Los textos descriptivos se proveen por idioma
 * (es/en). Las URLs, stack y flags son lenguaje-neutro.
 *
 * Reglas de negocio (CLAUDE.md):
 *  - Portal Pioneros: NUNCA mencionar Lichess ni comparaciones.
 *  - Métricas aún no disponibles => enfoque en decisiones técnicas.
 */

import type { Locale } from '@i18n/config';

export type ProjectKind = 'case-study' | 'card';

export interface LocalizedText {
  es: string;
  en: string;
}

/** Texto multi-párrafo por idioma (cada array = párrafos de una sección) */
export interface LocalizedProse {
  es: string[];
  en: string[];
}

/**
 * Narrativa de un caso de estudio: problema → decisión técnica → resultado.
 * (CLAUDE.md) Sin listas de features; demostrar criterio de ingeniería.
 * Sin métricas inventadas: `result` enfoca decisiones hasta tener números reales.
 */
export interface CaseStudyContent {
  /** resumen de una o dos frases, sobre el fold de la página */
  overview: LocalizedText;
  problem: LocalizedProse;
  decision: LocalizedProse;
  result: LocalizedProse;
  /** rol de Enzo en el proyecto (ej. "Frontend + Backend") — opcional */
  role?: LocalizedText;
  /** año o rango para contexto (no se traduce) */
  year?: string;
}

export interface Project {
  /** slug estable para rutas de caso de estudio y anclas */
  slug: string;
  kind: ProjectKind;
  /** nombre de marca: no se traduce */
  name: string;
  /** demo / sitio en vivo */
  url: string;
  /** stack mostrado como chips (no se traduce) */
  stack: string[];
  /** una línea orientada a impacto para la tarjeta */
  tagline: LocalizedText;
  /** demo pública abierta a cualquiera */
  hasPublicDemo?: boolean;
  /** narrativa completa; presente solo en proyectos kind: 'case-study' */
  caseStudy?: CaseStudyContent;
}

export const projects: Project[] = [
  {
    slug: 'pioneros-del-ajedrez',
    kind: 'case-study',
    name: 'Portal Pioneros del Ajedrez',
    url: 'https://portal.pionerosdelajedrez.com/',
    stack: ['React', 'TypeScript', 'Sass', 'Nest.js', 'MongoDB'],
    tagline: {
      es: 'Plataforma multi-rol de ajedrez: administración, profesores, instituciones y estudiantes en un mismo flujo.',
      en: 'Multi-role chess platform: admins, teachers, institutions and students in a single flow.',
    },
    caseStudy: {
      overview: {
        es: 'El espacio propio de una academia de ajedrez: profesores y alumnos en un mismo lugar, con la teoría y la práctica que necesitan para mejorar —sin depender de herramientas externas.',
        en: 'A chess academy’s own home: teachers and students in one place, with the theory and practice they need to improve —without leaning on external tools.',
      },
      problem: {
        es: [
          'La academia vivía repartida entre herramientas sueltas: un sitio para las clases, otro para los ejercicios, la teoría en otro lado y la comunicación por donde se pudiera. Nada de eso era suyo y nada hablaba entre sí.',
          'El objetivo era claro y exigente: un único lugar donde todos los miembros se conecten sin salir de la plataforma, donde el profesor enseñe y el alumno practique dentro del mismo flujo. La dificultad de fondo es que un profesor y un estudiante necesitan vistas, permisos y recorridos distintos —y aun así tienen que sentir que están en el mismo producto.',
        ],
        en: [
          'The academy lived scattered across loose tools: one place for classes, another for exercises, theory somewhere else, and communication wherever it landed. None of it was theirs, and none of it talked to each other.',
          'The goal was clear and demanding: a single place where every member connects without leaving the platform, where the teacher teaches and the student practices inside the same flow. The underlying difficulty is that a teacher and a student need different views, permissions and journeys —and still have to feel they are in the same product.',
        ],
      },
      decision: {
        es: [
          'Construí una sola aplicación con el acceso por roles en el centro del diseño: un mismo sistema decide qué ve y qué puede hacer cada quien, en lugar de mantener productos paralelos que se desincronizan. Frontend en React con TypeScript, tipando los datos de extremo a extremo para que las reglas de cada rol fueran difíciles de romper sin que el compilador avisara.',
          'En el backend elegí Nest.js sobre MongoDB: su estructura modular acompaña bien un dominio que crece por capacidades —clases, ejercicios, teoría— y el modelo de documentos encaja con contenido educativo de forma flexible. Los estilos los trabajé con Sass para sostener un sistema visual coherente entre todas las vistas, que el alumno y el profesor lo reconozcan como la misma casa.',
        ],
        en: [
          'I built a single application with role-based access at the center of the design: one system decides what each person sees and can do, instead of maintaining parallel products that drift apart. The frontend is React with TypeScript, typing data end to end so each role’s rules are hard to break without the compiler complaining.',
          'On the backend I chose Nest.js over MongoDB: its modular structure fits a domain that grows by capability —classes, exercises, theory— and the document model maps flexibly onto educational content. I built the styling with Sass to hold one coherent visual system across every view, so student and teacher recognise it as the same house.',
        ],
      },
      result: {
        es: [
          'La academia pasó de un puñado de herramientas externas a una plataforma propia donde la enseñanza, la práctica y la teoría conviven en un único flujo. Profesores y alumnos entran al mismo lugar y cada uno encuentra lo suyo.',
          'La arquitectura por roles dejó margen para crecer: sumar capacidades sin rehacer la base. (Métricas de uso concretas, en cuanto estén disponibles.)',
        ],
        en: [
          'The academy went from a handful of external tools to a platform of its own, where teaching, practice and theory live in a single flow. Teachers and students enter the same place and each one finds what’s theirs.',
          'The role-based architecture left room to grow: adding capabilities without rebuilding the foundation. (Concrete usage metrics to follow once available.)',
        ],
      },
      role: { es: 'Frontend + Backend', en: 'Frontend + Backend' },
    },
  },
  {
    slug: 'sumaq-dashboard',
    kind: 'case-study',
    name: 'Sumaq Dashboard',
    url: 'https://sumaq-dashboard.vercel.app/',
    stack: ['React', 'TypeScript', 'Dashboard'],
    hasPublicDemo: true,
    tagline: {
      es: 'Panel de administración de proyectos con demo pública: cualquiera puede entrar y probarlo.',
      en: 'Project administration dashboard with a public demo anyone can try.',
    },
    caseStudy: {
      overview: {
        es: 'El centro de operaciones de Sumaq Studios: un panel para administrar cada proyecto —en negociación, en desarrollo o en mantenimiento— con su presupuesto, su estado y sus tareas a la vista. Con demo pública para entrar y probarlo.',
        en: 'Sumaq Studios’ operations hub: one panel to manage every project —in negotiation, in development or in maintenance— with its budget, status and tasks in plain sight. With a public demo anyone can step into.',
      },
      problem: {
        es: [
          'Un estudio que lleva varios proyectos a la vez necesita saber, de un vistazo, en qué punto está cada uno: cuáles se están negociando, cuáles están en marcha y cuáles en mantenimiento. Sin un lugar único, esa información vive en hojas de cálculo, mensajes y cabezas —y se desactualiza sola.',
          'El encargo era darle a la empresa un solo sitio para administrar todo eso: presupuestos, estado de cada proyecto y las tareas que lo componen. Y dejar el terreno preparado para el siguiente paso natural —que en el futuro el cliente pueda dar feedback directamente en la plataforma, sin intermediarios.',
        ],
        en: [
          'A studio juggling several projects at once needs to know, at a glance, where each one stands: which are being negotiated, which are underway, which are in maintenance. Without a single home, that information lives in spreadsheets, messages and people’s heads —and goes stale on its own.',
          'The brief was to give the company one place to manage all of it: budgets, the status of each project, and the tasks that make it up. And to leave the ground ready for the natural next step —letting the client give feedback directly on the platform in the future, with no middleman.',
        ],
      },
      decision: {
        es: [
          'Lo construí en React con TypeScript, modelando el dominio antes que la interfaz: proyecto, estado, presupuesto y tarea como tipos explícitos, para que la lógica de negocio fuera predecible y el panel no mintiera sobre el estado real de las cosas.',
          'Prioricé la legibilidad por encima del adorno: un dashboard se usa todos los días, así que la jerarquía visual y la claridad de cada estado pesan más que cualquier efecto. Y dejé las costuras pensadas para crecer —el feedback de clientes encaja como una capa más, no como una reescritura. Hay demo pública abierta justamente para que ese criterio se pueda comprobar de primera mano.',
        ],
        en: [
          'I built it in React with TypeScript, modelling the domain before the interface: project, status, budget and task as explicit types, so the business logic stays predictable and the panel never lies about the real state of things.',
          'I prioritised readability over decoration: a dashboard gets used every day, so visual hierarchy and the clarity of each status matter more than any effect. And I shaped the seams to grow —client feedback fits as one more layer, not a rewrite. The public demo is open precisely so that judgment can be checked first-hand.',
        ],
      },
      result: {
        es: [
          'Sumaq Studios pasó a administrar su cartera desde un único panel: el estado de cada proyecto, su presupuesto y sus tareas dejaron de estar dispersos para vivir en un mismo lugar.',
          'La base quedó lista para sumar el feedback de clientes cuando llegue su momento, sin tocar los cimientos. Y como hay demo pública, el criterio detrás del producto se puede juzgar entrando, no solo leyéndolo. (Métricas concretas, en cuanto estén disponibles.)',
        ],
        en: [
          'Sumaq Studios moved to running its portfolio from a single panel: each project’s status, budget and tasks stopped being scattered and came to live in one place.',
          'The foundation is ready to add client feedback when the time comes, without touching the base. And because there’s a public demo, the judgment behind the product can be assessed by stepping in, not just by reading about it. (Concrete metrics to follow once available.)',
        ],
      },
      role: { es: 'Frontend', en: 'Frontend' },
    },
  },
  {
    slug: 'sumaq-studios',
    kind: 'card',
    name: 'Sumaq Studios',
    url: 'https://sumaqstudios.vercel.app/',
    stack: ['Astro', 'Landing'],
    tagline: {
      es: 'Landing de mi propio estudio de desarrollo de software.',
      en: 'Landing for my own software development studio.',
    },
  },
  {
    slug: 'guatapay',
    kind: 'card',
    name: 'Guatapay',
    url: 'https://guatapay.vercel.app/',
    stack: ['React', 'Nest.js', 'MongoDB', 'WebSockets', 'Jest'],
    tagline: {
      es: 'Pagos y transferencias internacionales, con actualizaciones en tiempo real.',
      en: 'International payments and transfers, with real-time updates.',
    },
  },
  {
    slug: 'resistencia-visual',
    kind: 'card',
    name: 'Resistencia Visual',
    url: 'https://resistenciavisual.vercel.app/',
    stack: ['Frontend', 'Portfolio'],
    tagline: {
      es: 'Portafolio audiovisual y fotográfico para Camila Lemos.',
      en: 'Audiovisual and photography portfolio for Camila Lemos.',
    },
  },
  {
    slug: 'pioneros-landing',
    kind: 'card',
    name: 'Pioneros del Ajedrez',
    url: 'https://landing.pionerosdelajedrez.com/',
    stack: ['Frontend', 'Landing'],
    tagline: {
      es: 'Landing de la academia de ajedrez.',
      en: 'Chess academy landing.',
    },
  },
];

export const caseStudies = projects.filter((p) => p.kind === 'case-study');
export const projectCards = projects.filter((p) => p.kind === 'card');

export function tagline(p: Project, locale: Locale): string {
  return p.tagline[locale];
}

/** Busca un proyecto por slug (para getStaticPaths de las páginas de caso). */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/**
 * Siguiente caso de estudio en orden (circular), para el enlace de navegación
 * al pie de cada página. Devuelve undefined si solo hay uno.
 */
export function nextCaseStudy(slug: string): Project | undefined {
  if (caseStudies.length < 2) return undefined;
  const i = caseStudies.findIndex((p) => p.slug === slug);
  if (i === -1) return undefined;
  return caseStudies[(i + 1) % caseStudies.length];
}
