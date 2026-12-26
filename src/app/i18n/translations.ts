import { Lang } from '../models/i18n.model';

const en = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
    guides: 'Guides',
    homeLabel: 'Juan Camilo Cárdenas, home',
  },
  controls: {
    otherLang: 'ES',
    otherLangLabel: 'Ver esta página en español',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },
  titles: {
    home: 'Home',
    about: 'About me',
    projects: 'Projects',
    projectDetail: 'Project',
    guides: 'Guides',
    guideDetail: 'Guide',
    contact: 'Contact',
    notFound: 'Page not found',
  },
  hero: {
    sentences: [
      'My name is Juan Camilo Cardenas Zabala',
      'I am a Systems and Computing engineer living in Bogotá',
      "Let's forge great solutions together!",
    ],
  },
  description: {
    title: 'Who am I',
    text: "I'm a Systems and Computing Engineer graduate-to-be passionate about building robust, well-crafted software. With experience across multiple languages and frameworks, I thrive on solving complex problems and staying at the edge of new technologies, always with a clear eye on what the business actually needs.",
    photoAlt: 'Portrait of Juan Camilo Cárdenas',
  },
  values: [
    { title: 'Pragmatism', description: 'I focus on logic and simplicity to build solutions that are straightforward to understand, maintain, and scale.' },
    { title: 'Solution-Driven', description: 'I keep the goal in sight from start to finish, making deliberate decisions that drive toward the right outcome.' },
    { title: 'Honesty', description: 'Transparency and sincerity are the foundation of trust in human relationships and the baseline of any creative process.' },
    { title: 'Frankness', description: 'Clear, candid communication saves time and prevents misunderstandings whether the message is easy to hear or not.' },
    { title: 'Team Player', description: 'The best solutions come from collaboration: sharing knowledge, challenging ideas objectively, and thriving together.' },
  ],
  tools: { title: 'Technologies and Tools used' },
  footer: {
    role: 'Full Stack Software Developer',
    rights: 'All rights reserved.',
  },
  about: {
    role: 'Systems and Computing Engineer',
    intro: 'Systems and Computing Engineer from Universidad Nacional de Colombia. Focused on Backend Development, Cloud Infrastructure, and AI Automation for enterprise solutions.',
    experienceTitle: 'Professional Experience',
    experience: [
      'Thesis student in networking at UNAL (2026-Present)',
      'Cloud and Infra intern at Endava (2025-2026)',
      'Bilingual Agent at Teleperformance (2022-2023)',
    ],
    expertiseTitle: 'Technical Expertise',
    expertise: [
      'Cloud Platforms: AWS, Azure',
      'Backend Tech: Node.js, Python, Golang',
      'Frontend Tech: React, Angular, NextJs',
    ],
    educationTitle: 'Education',
    education: [
      { degree: 'BS in Systems Engineering and Computing', school: 'Universidad Nacional de Colombia (2020-2026)' },
      { degree: "Bilingual Bachelor's Degree", school: 'José Allamano Bilingual School (2014-2019)' },
    ],
    certificationsTitle: 'Certifications',
    languagesTitle: 'Languages',
    languages: ['Spanish (Native)', 'English (Fluent)', 'French (Beginner)', 'Russian (Beginner)'],
  },
  contact: {
    title: "Let's Talk",
    intro: 'Do you have a project in mind, a question, or just want to connect? Send me an email... I usually respond within a day.',
    hint: 'Click to open your email client',
    subject: 'Portfolio Contact',
    body: "Hi Juan Camilo,\n\nI'd like to talk about...",
  },
  projects: {
    title: 'My projects',
    back: '← Back to projects',
    notFound: 'Project not found.',
    previous: 'Previous image',
    next: 'Next image',
    goTo: 'Go to image',
  },
  guides: {
    title: 'Guides',
    intro: 'Notes and write-ups on things I build and learn along the way.',
    back: '← Back to guides',
    notFound: 'Guide not found.',
  },
  notFound: {
    text: "The page you're looking for doesn't exist or was moved.",
    back: '← Back to home',
  },
};

export type Translation = typeof en;

const es: Translation = {
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    contact: 'Contacto',
    guides: 'Guías',
    homeLabel: 'Juan Camilo Cárdenas, inicio',
  },
  controls: {
    otherLang: 'EN',
    otherLangLabel: 'View this page in English',
    toDark: 'Cambiar a tema oscuro',
    toLight: 'Cambiar a tema claro',
  },
  titles: {
    home: 'Inicio',
    about: 'Sobre mí',
    projects: 'Proyectos',
    projectDetail: 'Proyecto',
    guides: 'Guías',
    guideDetail: 'Guía',
    contact: 'Contacto',
    notFound: 'Página no encontrada',
  },
  hero: {
    sentences: [
      'Mi nombre es Juan Camilo Cardenas Zabala',
      'Soy Ingeniero de Sistemas y Computación y vivo en Bogotá',
      '¡Conectemos para crear grandes soluciones juntos!',
    ],
  },
  description: {
    title: '¿Quién soy?',
    text: 'Soy Ingeniero de Sistemas y Computación a punto de graduarme, apasionado por construir software robusto y bien hecho. Con experiencia en varios lenguajes y frameworks, disfruto resolver problemas complejos y mantenerme al día con las nuevas tecnologías, siempre con la mirada puesta en lo que el negocio realmente necesita.',
    photoAlt: 'Retrato de Juan Camilo Cárdenas',
  },
  values: [
    { title: 'Pragmatismo', description: 'Me enfoco en la lógica y la simplicidad para construir soluciones fáciles de entender, mantener y escalar.' },
    { title: 'Orientado a soluciones', description: 'Mantengo el objetivo a la vista de principio a fin y tomo decisiones deliberadas que llevan al resultado correcto.' },
    { title: 'Honestidad', description: 'La transparencia y la sinceridad son la base de la confianza en las relaciones humanas y el punto de partida de cualquier proceso creativo.' },
    { title: 'Franqueza', description: 'Una comunicación clara y directa ahorra tiempo y evita malentendidos, sea fácil o no de escuchar el mensaje.' },
    { title: 'Trabajo en equipo', description: 'Las mejores soluciones nacen de la colaboración: compartir conocimiento, cuestionar ideas con objetividad y crecer juntos.' },
  ],
  tools: { title: 'Tecnologías y herramientas que uso' },
  footer: {
    role: 'Desarrollador de software Full Stack',
    rights: 'Todos los derechos reservados.',
  },
  about: {
    role: 'Ingeniero de Sistemas y Computación',
    intro: 'Ingeniero de Sistemas y Computación de la Universidad Nacional de Colombia. Enfocado en desarrollo backend, infraestructura en la nube y automatización con IA para soluciones empresariales.',
    experienceTitle: 'Experiencia profesional',
    experience: [
      'Tesista en redes en la UNAL (2026-actualidad)',
      'Practicante de Cloud e Infraestructura en Endava (2025-2026)',
      'Agente bilingüe en Teleperformance (2022-2023)',
    ],
    expertiseTitle: 'Conocimientos técnicos',
    expertise: [
      'Plataformas en la nube: AWS, Azure',
      'Backend: Node.js, Python, Golang',
      'Frontend: React, Angular, NextJs',
    ],
    educationTitle: 'Educación',
    education: [
      { degree: 'Ingeniería de Sistemas y Computación', school: 'Universidad Nacional de Colombia (2020-2026)' },
      { degree: 'Bachiller bilingüe', school: 'Colegio Bilingüe José Allamano (2014-2019)' },
    ],
    certificationsTitle: 'Certificaciones',
    languagesTitle: 'Idiomas',
    languages: ['Español (nativo)', 'Inglés (fluido)', 'Francés (básico)', 'Ruso (básico)'],
  },
  contact: {
    title: 'Hablemos',
    intro: '¿Tienes un proyecto en mente, una pregunta o simplemente quieres conectar? Escríbeme un correo... normalmente respondo en menos de un día.',
    hint: 'Haz clic para abrir tu cliente de correo',
    subject: 'Contacto desde el portafolio',
    body: 'Hola, Juan Camilo:\n\nMe gustaría hablar sobre...',
  },
  projects: {
    title: 'Mis proyectos',
    back: '← Volver a proyectos',
    notFound: 'Proyecto no encontrado.',
    previous: 'Imagen anterior',
    next: 'Imagen siguiente',
    goTo: 'Ir a la imagen',
  },
  guides: {
    title: 'Guías',
    intro: 'Notas y textos sobre lo que construyo y aprendo en el camino.',
    back: '← Volver a guías',
    notFound: 'Guía no encontrada.',
  },
  notFound: {
    text: 'La página que buscas no existe o cambió de lugar.',
    back: '← Volver al inicio',
  },
};

export const TRANSLATIONS: Readonly<Record<Lang, Translation>> = { en, es };
