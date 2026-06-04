/*
 * UI dictionary — English (secondary).
 * Same shape as es.ts; `Dictionary` type enforces key parity at build time.
 * A well-crafted EN toggle is itself proof of language competence (CLAUDE.md).
 */

import type { Dictionary } from './es';

const en: Dictionary = {
  meta: {
    title: 'Enzo Holgado — Full Stack Developer',
    description:
      'Full stack developer focused on frontend. I translate design into pixel-perfect code and care about how a product feels, not just whether it works.',
    ogAlt: 'Portfolio of Enzo Holgado, Full Stack Developer',
  },
  nav: {
    about: 'About',
    projects: 'Work',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    cv: 'View CV',
    skipToContent: 'Skip to content',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleLanguageLabel: 'Switch to Spanish',
    languageLabel: 'Language',
  },
  hero: {
    role: 'Available · Remote',
    headline: 'Full stack developer, frontend as my specialty.',
    subline:
      'I build web applications with React, Next.js and Nest.js for international teams, remotely.',
    ctaProjects: 'View work',
    ctaContact: "Let's talk",
    scrollHint: 'Scroll',
  },
  about: {
    label: 'About',
    title: 'Where design meets engineering.',
    body: [
      'I am a full stack developer with three years building complex web apps and real weight in frontend. I care about how a product feels, not just that it compiles.',
      'I work remotely with international teams. I move comfortably from a Nest.js backend architecture to the last pixel of a CSS animation.',
      'This site is my proof of work: fast, accessible, and cared for in every detail.',
    ],
  },
  projects: {
    label: 'Work',
    title: 'Selected work.',
    caseStudyTitle: 'Case studies',
    caseStudySubtitle: 'Two projects told in depth.',
    moreTitle: 'More work',
    viewCase: 'Read case study',
    visitLive: 'View live',
    publicDemo: 'Public demo',
  },
  skills: {
    label: 'Skills',
    title: 'Tools I use every day.',
    note: 'A selection, not an inventory.',
  },
  experience: {
    label: 'Experience',
    title: 'Where I have worked.',
    present: 'Present',
  },
  contact: {
    label: 'Contact',
    title: 'Shall we build something?',
    body: 'I am open to opportunities and collaborations. The fastest way to reach me:',
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  caseStudy: {
    back: 'Back to home',
    overview: 'Overview',
    problem: 'The problem',
    decision: 'Technical decision',
    result: 'Result',
    stack: 'Stack',
    visit: 'Visit the project',
    nextProject: 'Next project',
  },
  footer: {
    rights: 'Built with Astro, judgment, and a lot of coffee.',
    backToTop: 'Back to top',
  },
};

export default en;
