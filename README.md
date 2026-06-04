<div align="center">

# Enzo Holgado — Portafolio

**Desarrollador full stack, con el frontend como especialidad.**

Construyo aplicaciones web con React, Next.js y Nest.js para equipos internacionales en remoto.

[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r176-000000?logo=three.js&logoColor=white)](https://threejs.org)

[**enzoholgado.vercel.app**](https://enzoholgado.vercel.app) · [Sobre mí](#sobre-mí) · [Proyectos](#proyectos) · [Stack](#stack) · [Desarrollo](#desarrollo)

</div>

---

> Este sitio es, en sí mismo, la prueba de trabajo: **rápido, accesible y cuidado en cada detalle.**
> Minimalista oscuro premium, mucho espacio negativo, un acento violeta y una pieza 3D con personalidad.
> Cero JavaScript por defecto; cada isla hidratada justifica su peso.

## Sobre mí

El cruce entre diseño e ingeniería. Tres años construyendo aplicaciones web complejas y peso
real en frontend — me importa cómo se *siente* un producto, no solo que compile. Trabajo en
remoto para equipos internacionales y me muevo cómodo desde la arquitectura de un backend en
Nest.js hasta el último píxel de una animación CSS.

## Características

- **Bilingüe (ES primario, EN secundario).** i18n nativo de Astro: español en la raíz (`/`),
  inglés bajo `/en`. Diccionarios tipados que solo exigen paridad de claves, no texto duplicado.
- **Rendimiento como mensaje.** SSG 100 % estático, sin backend. Cero JS de React en el wire
  salvo la pieza 3D; solo el `ClientRouter` (~5 KB gzip) para las View Transitions.
- **Pieza señature 3D.** Poliedro icosaedro metálico facetado con React Three Fiber + drei.
  El chunk de Three (~243 KB gzip) se carga *code-split* con `lazy()` y se hidrata en `client:idle`
  — nunca entra en el HTML inicial.
- **Animación CSS-first.** Scroll-driven animations (`animation-timeline: view()`) y View
  Transitions nativas. Sin librería de animación.
- **Diseño tokenizado.** Una sola fuente de verdad de color, tipografía, spacing y motion en
  `src/styles/tokens.css`. Geist self-hosted en `woff2` (sin Google Fonts).
- **Accesible por defecto.** Respeta `prefers-reduced-motion` (escena 3D estática), degrada sin
  WebGL a un glow CSS, skip-link, foco visible y semántica cuidada.

## Estructura del sitio

**Home one-page** — experiencia inmersiva con el "wow":

```
Hero (3D) → Sobre mí → Proyectos → Skills → Experiencia → Contacto
```

**Páginas de caso de estudio** dedicadas para los dos proyectos más fuertes, contados con la
narrativa **problema → decisión técnica → resultado** (en ES y EN), con View Transitions entre páginas.

## Proyectos

| Proyecto | Qué es | En vivo |
| --- | --- | --- |
| **Portal Pioneros del Ajedrez** · *caso de estudio* | Plataforma multi-rol de ajedrez: administración, profesores, instituciones y estudiantes en un mismo flujo. | [portal.pionerosdelajedrez.com](https://portal.pionerosdelajedrez.com/) |
| **Sumaq Dashboard** · *caso de estudio* | Panel de administración de proyectos con demo pública: cualquiera puede entrar y probarlo. | [sumaq-dashboard.vercel.app](https://sumaq-dashboard.vercel.app/) |
| **Sumaq Studios** | Landing de mi propio estudio de desarrollo de software. | [sumaqstudios.vercel.app](https://sumaqstudios.vercel.app/) |
| **Guatapay** | Pagos y transferencias internacionales, con actualizaciones en tiempo real. | [guatapay.vercel.app](https://guatapay.vercel.app/) |
| **Resistencia Visual** | Portafolio audiovisual y fotográfico para Camila Lemos. | [resistenciavisual.vercel.app](https://resistenciavisual.vercel.app/) |
| **Pioneros del Ajedrez** *(landing)* | Landing de la academia de ajedrez. | [landing.pionerosdelajedrez.com](https://landing.pionerosdelajedrez.com/) |

## Stack

| | |
| --- | --- |
| **Framework** | [Astro 5](https://astro.build) — islands architecture, SSG |
| **Lenguaje** | TypeScript (`strict`) |
| **Islas** | React 19 (`@astrojs/react`) |
| **3D** | Three.js · React Three Fiber · drei |
| **Estilos** | CSS puro tokenizado (sin framework) · Geist self-hosted |
| **i18n** | i18n nativo de Astro (ES/EN) |
| **Hosting** | Vercel (salida estática) |

### Por qué Astro

Rendimiento extremo casi gratis: cero JS por defecto e hidratación selectiva por isla. La
velocidad *es* parte del mensaje de craft. Cada librería JS que se agrega debe justificar su
peso — lo barato por defecto (CSS, HTML, cero JS) es la opción correcta hasta que se demuestre
lo contrario.

## Estructura del proyecto

```
src/
├── components/
│   ├── hero3d/          # pieza 3D (R3F): Polyhedron, Scene, HeroCanvas
│   ├── sections/        # Hero, About, Projects, Skills, Experience, Contact
│   ├── CaseStudy.astro  # plantilla problema → decisión → resultado
│   ├── Header.astro · Footer.astro · ProjectCard.astro · …
│   └── Home.astro
├── data/                # fuente de verdad: projects, experience, skills, site
├── i18n/                # config + diccionarios es.ts / en.ts + utils
├── layouts/             # BaseLayout.astro
├── pages/               # index (ES) · /en/index · /[…]/proyectos/[slug]
└── styles/              # tokens.css · global.css · fonts.css
public/
└── fonts/               # Geist + Geist Mono (woff2)
```

## Desarrollo

Requiere **Node 18+**.

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo  → http://localhost:4321
npm run build      # build estático a dist/
npm run preview    # previsualizar el build
npm run check      # astro check (typecheck + diagnósticos)
```

## Despliegue

Estático puro: Vercel detecta la salida de `dist/` automáticamente. Sin variables de entorno,
sin backend, sin adapter SSR. Migrar a un dominio propio es solo cambiar `site` en
[`astro.config.ts`](astro.config.ts).

---

<div align="center">

Hecho con Astro, criterio y mucho café.

[Email](mailto:holasumaqstudios@gmail.com) · [LinkedIn](https://www.linkedin.com/in/enzo-gabriel-holgado) · [GitHub](https://github.com/Zoen-DEV) · [WhatsApp](https://wa.me/573223804216)

</div>
