import { Localized } from '../../../models/i18n.model';

export interface FeaturedDetails {
  year: number;
  context: Localized;
  outcome: Localized;
}

export interface Project {
  name: Localized;
  images: string[];
  description: Localized;
  BulletPoints: Localized<string[]>;
  stack: string[];
  route: string;
  siteUrl?: string;
  repoUrl?: string;
  featured?: FeaturedDetails;
}

export type FeaturedProject = Project & { featured: FeaturedDetails };

export const isFeatured = (project: Project): project is FeaturedProject => project.featured !== undefined;

export const projects: Project[] = [
  {
    name: {
      en: 'SNMP WLAN Collector, Processor and Publisher Method, Universidad Nacional de Colombia, Bogotá',
      es: 'Método recolector, procesador y publicador SNMP para WLAN, Universidad Nacional de Colombia, sede Bogotá',
    },
    images: [
      '/images/Projects/GraduationProject/snmp-recolector.webp'
    ],
    description: {
      en: 'Module for collecting and processing data from the wireless network at the Universidad Nacional de Colombia, Bogotá campus. It consists of the design and implementation of a monitoring module for the campus wireless network, with the goal of collecting, processing, and publishing information on the number of clients connected to the access points distributed across the campus. The solution uses the SNMP protocol to query multiple Cisco wireless controllers and was developed in Go, leveraging concurrency mechanisms to optimize execution times. The system transforms low-level information from the network infrastructure into consolidated data through a processing workflow made up of collection, processing, and publication stages. As a result, a tool was developed that is capable of delivering up-to-date information on wireless network occupancy in less than thirty seconds, enabling it to feed visualization systems such as heat maps and facilitating network monitoring, analysis of usage patterns, and decision-making related to the management and expansion of the campus connectivity infrastructure.',
      es: 'Módulo de recolección y procesamiento de datos de la red inalámbrica de la Universidad Nacional de Colombia, sede Bogotá. Consiste en el diseño y la implementación de un módulo de monitoreo de la red inalámbrica del campus, con el objetivo de recolectar, procesar y publicar información sobre el número de clientes conectados a los puntos de acceso distribuidos en el campus. La solución usa el protocolo SNMP para consultar varios controladores inalámbricos Cisco y fue desarrollada en Go, aprovechando mecanismos de concurrencia para optimizar los tiempos de ejecución. El sistema transforma la información de bajo nivel de la infraestructura de red en datos consolidados mediante un flujo de procesamiento compuesto por las etapas de recolección, procesamiento y publicación. Como resultado, se desarrolló una herramienta capaz de entregar información actualizada sobre la ocupación de la red inalámbrica en menos de treinta segundos, lo que permite alimentar sistemas de visualización como mapas de calor y facilita el monitoreo de la red, el análisis de patrones de uso y la toma de decisiones relacionadas con la gestión y la expansión de la infraestructura de conectividad del campus.',
    },
    BulletPoints: {
      en: [
        'Built a monitoring backend module using Golang, emphasizing concurrency to optimize execution times and ensure efficient data collection from multiple Cisco wireless controllers.',
        'Implemented a data processing workflow that transforms low-level SNMP network information into consolidated data, enabling real-time insights into wireless network occupancy.',
        'Developed a publication mechanism to deliver up-to-date information in JSON format on wireless network occupancy in less than thirty seconds, supporting visualization systems like heat maps for effective network monitoring and decision-making.',
        'Drove and implemented two publication methods: a REST API and a WebSocket server, plus a RabbitMQ event queue following the publish-subscribe pattern, allowing flexible data dissemination and integration with other systems.',
      ],
      es: [
        'Construí un módulo backend de monitoreo en Golang, con énfasis en la concurrencia para optimizar los tiempos de ejecución y garantizar una recolección eficiente de datos de varios controladores inalámbricos Cisco.',
        'Implementé un flujo de procesamiento de datos que transforma la información SNMP de bajo nivel de la red en datos consolidados, lo que permite obtener información en tiempo real sobre la ocupación de la red inalámbrica.',
        'Desarrollé un mecanismo de publicación para entregar en formato JSON información actualizada sobre la ocupación de la red inalámbrica en menos de treinta segundos, apoyando sistemas de visualización como mapas de calor para un monitoreo de red y una toma de decisiones efectivos.',
        'Impulsé e implementé dos métodos de publicación: una REST API y un servidor WebSocket, además de una cola de eventos RabbitMQ que sigue el patrón publish-subscribe, lo que permite una difusión flexible de los datos y su integración con otros sistemas.',
      ],
    },
    stack: [
      'Golang',
      'SNMP',
      'RabbitMQ',
      'REST API',
      'WebSocket',
      'Functional Programming',
      'JSON',
      'GitHub',
    ],
    route: 'graduation-project',
    featured: {
      year: 2026,
      context: { en: 'Thesis · UNAL', es: 'Tesis · UNAL' },
      outcome: {
        en: 'Polls Cisco wireless controllers over SNMP and publishes access-point occupancy in under 30 seconds.',
        es: 'Consulta los controladores inalámbricos Cisco por SNMP y publica la ocupación de los puntos de acceso en menos de 30 segundos.',
      },
    },
  },
  {
    name: {
      en: 'Portfolio',
      es: 'Portafolio',
    },
    images: [
      '/images/Projects/Portfolio/portfolio-home-footer.webp',
      '/images/Projects/Portfolio/portfolio-home-values.webp',
    ],
    description: {
      en: 'This is my personal portfolio website where I showcase my projects, skills, and experience. It is built with NextJS and React, and it features a modern design with a focus on user experience. The main objective of this project was to create a personal brand and to have a platform where I can share my work and connect with potential employers or collaborators.',
      es: 'Este es mi sitio web de portafolio personal, donde presento mis proyectos, habilidades y experiencia. Está construido con NextJS y React, y tiene un diseño moderno centrado en la experiencia de usuario. El objetivo principal de este proyecto fue crear una marca personal y contar con una plataforma donde pueda compartir mi trabajo y conectar con posibles empleadores o colaboradores.',
    },
    BulletPoints: {
      en: [
        'Beautiful minimalistic design with a focus on user experience and accessibility.',
      ],
      es: [
        'Diseño minimalista y atractivo, centrado en la experiencia de usuario y la accesibilidad.',
      ],
    },
    stack: [
      'NextJS',
      'React',
      'TailwindCSS',
      'Vercel',
      'GitHub',
    ],
    route: 'portfolio',
  },
  {
    name: {
      en: 'Tech Trend Emporium',
      es: 'Tech Trend Emporium',
    },
    images: [
      '/images/Projects/TechTrendEmporium/carousel.webp'
    ],
    description: {
      en: 'Tech Trend Emporium is a full-stack e-commerce application developed to provide a secure, scalable, and user-friendly online shopping experience. My primary contributions included developing the frontend and architecting the database, translating business requirements into an intuitive interface and a well-structured data model. The database was designed to efficiently support core e-commerce features such as authentication, product catalog management, shopping carts, wishlists, customer reviews, and order management. Through this project, I gained hands-on experience building responsive web interfaces, designing normalized database schemas, and collaborating in an Agile development environment using Git and Scrum methodologies. Another primary contribution of mine was facing and solving the challenge of following CI/CD best practices and implementing a CI/CD pipeline using GitHub Actions, which automated the testing and deployment processes, ensuring that new features and bug fixes could be delivered quickly and reliably to production, while using AWS and Azure cloud resources. This project was implemented during my time as an intern at Endava.',
      es: 'Tech Trend Emporium es una aplicación de comercio electrónico full-stack desarrollada para ofrecer una experiencia de compra en línea segura, escalable y fácil de usar. Mis principales contribuciones fueron el desarrollo del frontend y el diseño de la arquitectura de la base de datos, traduciendo los requisitos del negocio en una interfaz intuitiva y un modelo de datos bien estructurado. La base de datos fue diseñada para soportar de forma eficiente las funciones centrales de un e-commerce, como la autenticación, la gestión del catálogo de productos, los carritos de compra, las listas de deseos, las reseñas de clientes y la gestión de pedidos. Con este proyecto adquirí experiencia práctica construyendo interfaces web responsivas, diseñando esquemas de base de datos normalizados y colaborando en un entorno de desarrollo ágil con Git y la metodología Scrum. Otra de mis contribuciones principales fue afrontar y resolver el reto de seguir las mejores prácticas de CI/CD e implementar un pipeline de CI/CD con GitHub Actions, que automatizó los procesos de pruebas y deploy, garantizando que las nuevas funcionalidades y correcciones de errores llegaran a producción de forma rápida y confiable, usando recursos de nube de AWS y Azure. Este proyecto se realizó durante mi práctica en Endava.',
    },
    BulletPoints: {
      en: [
        'Developed the user interface using React and NextJS, and styled it with TailwindCSS.',
        'Implemented the shopping cart functionality with Redux.',
      ],
      es: [
        'Desarrollé la interfaz de usuario con React y NextJS, y la estilicé con TailwindCSS.',
        'Implementé la funcionalidad del carrito de compras con Redux.',
      ],
    },
    stack: [
      'Typescript',
      'NextJS',
      'TailwindCSS',
      'Redux',
      'Azure cloud',
      'Docker',
      'Swagger',
      'GitHub',
    ],
    route: 'tech-trend-emporium',
    featured: {
      year: 2025,
      context: { en: 'Endava internship', es: 'Práctica en Endava' },
      outcome: {
        en: 'Full-stack e-commerce app: I built the frontend and designed the database.',
        es: 'E-commerce full stack: construí el frontend y diseñé la base de datos.',
      },
    },
  },
  {
    name: {
      en: 'UNstocked',
      es: 'UNstocked',
    },
    images: [
      '/images/Projects/UNstocked/UNstocked-login.webp',
      '/images/Projects/UNstocked/UNstocked-products.webp',
      '/images/Projects/UNstocked/UNstocked-sale.webp',
      '/images/Projects/UNstocked/UNstocked-transactions.webp'
    ],
    description: {
      en: 'This is the first formal academic project I have ever worked on. It is a web app for a local business that needs to manage its inventory and sales, with the ability to: have an independent user account and log in and out of it, manage the products and categories of the inventory, and manage the transactions of the business, with a dashboard to visualize the related transaction data. The name UNstocked comes from a pun on the word stock and UN, the prefix of the university I attended, UNAL (Universidad Nacional de Colombia). The project consists of two repositories, backend and frontend. The backend was developed in TypeScript using NodeJS and Express, while the frontend was developed in NextJS. The database model used was non-relational, with MongoDB, and the mailing system was Nodemailer. We used cookies and JWT for the authentication system. The main architectural pattern was layered architecture, whose objective is to separate responsibilities into layers. On the frontend side, the main architectural pattern was component-based architecture with atomic design using React, whose objective is to create reusable components that are easy to maintain. Finally, the project was deployed on Vercel, a convenient option for a free-tier deployment. https://unstocked-fe.vercel.app/',
      es: 'Este es el primer proyecto académico formal en el que trabajé. Es una aplicación web para un negocio local que necesita administrar su inventario y sus ventas, con la capacidad de: tener una cuenta de usuario independiente e iniciar y cerrar sesión en ella, administrar los productos y las categorías del inventario, y administrar las transacciones del negocio, con un dashboard para visualizar los datos de dichas transacciones. El nombre UNstocked surge de un juego de palabras entre stock y UN, el prefijo de la universidad a la que asistí, UNAL (Universidad Nacional de Colombia). El proyecto consta de dos repositorios, backend y frontend. El backend se desarrolló en TypeScript con NodeJS y Express, mientras que el frontend se desarrolló en NextJS. El modelo de base de datos fue no relacional, con MongoDB, y el sistema de correo fue Nodemailer. Usamos cookies y JWT para el sistema de autenticación. El principal patrón arquitectónico fue la arquitectura por capas, cuyo objetivo es separar las responsabilidades en capas. En el frontend, el principal patrón arquitectónico fue la arquitectura basada en componentes con diseño atómico usando React, cuyo objetivo es crear componentes reutilizables y fáciles de mantener. Finalmente, el proyecto se desplegó en Vercel, una opción conveniente para un deploy en el plan gratuito. https://unstocked-fe.vercel.app/',
    },
    BulletPoints: {
      en: [
        'Implemented the backend CRUD for categories, products and transactions, and the mailing service.',
        'Designed and implemented interfaces for the data transfer objects and the database models.',
        'Refactored functions in the login and register services to use cookies and JWT for the authentication system.',
      ],
      es: [
        'Implementé el CRUD del backend para categorías, productos y transacciones, y el servicio de correo.',
        'Diseñé e implementé las interfaces de los objetos de transferencia de datos y de los modelos de la base de datos.',
        'Refactoricé funciones de los servicios de inicio de sesión y registro para usar cookies y JWT en el sistema de autenticación.',
      ],
    },
    stack: [
      'NodeJS',
      'Express',
      'MongoDB',
      'NextJS',
      'Nodemailer',
      'JWT',
      'React',
      'GitHub',
    ],
    route: 'unstocked',
  },
  {
    name: {
      en: 'Valracol',
      es: 'Valracol',
    },
    images: [
      '/images/Projects/Valracol/Valracol-home.webp',
      '/images/Projects/Valracol/Valracol-footer.webp',
      '/images/Projects/Valracol/Valracol-map.webp',
      '/images/Projects/Valracol/Valracol-products-bottom.webp',
      '/images/Projects/Valracol/Valracol-products.webp'
    ],
    description: {
      en: 'Valracol is a Colombian company that provides electrical materials, instruments and tools for the industrial market, and also maintains transformers and electric generators. This project is a web app for the company, focused on showing products with their details, allowing users to view them and contact the company for more information about them. The project is split into frontend and backend. The backend was developed in TypeScript using Bun for performance and Kysely for query building. The main architectural pattern was layered architecture, whose objective is to separate responsibilities into layers with controllers and facades. For data storage, the decision was to use a relational database, and the chosen one was PostgreSQL. The frontend was developed in NextJS, and the main architectural pattern was component-based architecture with atomic design, whose objective is to create reusable components that are easy to maintain. The framework used for component-oriented development was React, using and adapting components from Flowbite and TailwindCSS for the styling.',
      es: 'Valracol es una empresa colombiana que suministra materiales eléctricos, instrumentos y herramientas para el mercado industrial, y que además realiza mantenimiento de transformadores y generadores eléctricos. Este proyecto es una aplicación web para la empresa, enfocada en mostrar productos con sus detalles, permitiendo a los usuarios verlos y contactar a la empresa para obtener más información sobre ellos. El proyecto se divide en frontend y backend. El backend se desarrolló en TypeScript usando Bun por su rendimiento y Kysely para la construcción de consultas. El principal patrón arquitectónico fue la arquitectura por capas, cuyo objetivo es separar las responsabilidades en capas con controladores y fachadas. Para el almacenamiento de datos se decidió usar una base de datos relacional, y la elegida fue PostgreSQL. El frontend se desarrolló en NextJS, y el principal patrón arquitectónico fue la arquitectura basada en componentes con diseño atómico, cuyo objetivo es crear componentes reutilizables y fáciles de mantener. El framework usado para el desarrollo orientado a componentes fue React, utilizando y adaptando componentes de Flowbite y TailwindCSS para los estilos.',
    },
    BulletPoints: {
      en: [
        'Implemented the backend CRUD for products and categories.',
        'Designed and implemented the database in PostgreSQL, applying normalization techniques to optimize the database structure.',
        'Designed and implemented React components for the navbar, footer, and product cards on the home page.',
        'Looked for and adapted a Leaflet map component to show the location of the company on the home page, later migrating to the Google Maps API to have more control over the component.',
      ],
      es: [
        'Implementé el CRUD del backend para productos y categorías.',
        'Diseñé e implementé la base de datos en PostgreSQL, aplicando técnicas de normalización para optimizar su estructura.',
        'Diseñé e implementé componentes de React para la barra de navegación, el pie de página y las tarjetas de producto de la página de inicio.',
        'Busqué y adapté un componente de mapa de Leaflet para mostrar la ubicación de la empresa en la página de inicio, y más adelante migré a la API de Google Maps para tener mayor control sobre el componente.',
      ],
    },
    stack: [
      'Bun',
      'PostgreSQL',
      'NextJS',
      'React',
      'Flowbite',
      'TailwindCSS',
      'GitHub',
    ],
    route: 'valracol',
    featured: {
      year: 2024,
      context: { en: 'Client project', es: 'Proyecto para cliente' },
      outcome: {
        en: 'Product catalogue and store map for a Colombian supplier of industrial electrical materials.',
        es: 'Catálogo de productos y mapa de tiendas para un proveedor colombiano de materiales eléctricos industriales.',
      },
    },
  },
  {
    name: {
      en: 'Induguantes del Llano',
      es: 'Induguantes del Llano',
    },
    images: [
      '/images/Projects/Induguantes/idl-inicio.webp',
      '/images/Projects/Induguantes/idl-productos.webp',
      '/images/Projects/Induguantes/idl-ficha.webp',
      '/images/Projects/Induguantes/idl-cotizar.webp',
    ],
    description: {
      en: 'Induguantes del Llano is a company in Yopal, Colombia, that sells workwear, personal protective equipment, fire extinguishers and embroidery to businesses. I built its website, live at idl-dotaciones.com: a 70-product catalogue with search and filters, and a quote request that assembles the order, including workwear by garment and size, and sends it through WhatsApp. It is a static site prerendered with Angular 20 and deployed on Cloudflare Pages, with no backend to maintain.',
      es: 'Induguantes del Llano es una empresa de Yopal que vende dotación, elementos de protección personal, extintores y bordado para empresas. Construí su sitio web, en producción en idl-dotaciones.com: un catálogo de 70 productos con buscador y filtros, y una cotización que arma el pedido, incluida la dotación por prenda y talla, y lo envía por WhatsApp. Es un sitio estático prerenderizado con Angular 20 y desplegado en Cloudflare Pages, sin backend que mantener.',
    },
    BulletPoints: {
      en: [
        'Prerendered all 75 pages with Angular 20 and deployed them on Cloudflare Pages: they load as static HTML, with no server to run.',
        'Built the quote flow: a cart stored in the browser and a workwear builder by garment, size and embroidery that writes the WhatsApp message.',
        'Made the site ready for Google: per-page titles and canonical URLs, a sitemap, and structured data for the company, its two stores and the FAQ. The site is indexed.',
        'Set up security headers with a strict Content Security Policy and a build check that fails when an inline script hash is missing (grade A on securityheaders.com).',
        'Covered the catalogue, cart and SEO rules with unit tests (Jasmine and Karma).',
      ],
      es: [
        'Prerenderizé las 75 páginas con Angular 20 y las publiqué en Cloudflare Pages: cargan como HTML estático, sin servidor que mantener.',
        'Construí la cotización: un carrito guardado en el navegador y un armador de dotación por prenda, talla y bordado que escribe el mensaje de WhatsApp.',
        'Dejé el sitio listo para Google: títulos y URL canónicas por página, sitemap y datos estructurados de la empresa, sus dos sedes y las preguntas frecuentes. El sitio está indexado.',
        'Configuré cabeceras de seguridad con una política CSP estricta y un chequeo en el build que falla si falta el hash de un script en línea (nota A en securityheaders.com).',
        'Cubrí el catálogo, el carrito y las reglas de SEO con pruebas unitarias (Jasmine y Karma).',
      ],
    },
    stack: [
      'Angular',
      'TypeScript',
      'Cloudflare Pages',
      'Jasmine',
      'GitHub',
    ],
    route: 'induguantes',
    siteUrl: 'https://idl-dotaciones.com',
    repoUrl: 'https://github.com/jcardenasz/IDGDL-FE',
  },
  {
    name: {
      en: 'Share2us',
      es: 'Share2us',
    },
    images: [
      '/images/Projects/Share2us/share2us-logos.webp',
    ],
    description: {
      en: 'Share2us is a web app that provides a way of sharing files between users using customizable links that can be protected with passwords and have an expiration date. The idea behind the project emerged from thinking of an easy way of sharing files quickly, without much configuration and while always keeping control. It was also necessary to protect users from malicious files, so the project also has a file scanning system that uses the VirusTotal API to scan the files uploaded by users and prevent the sharing of malicious files.',
      es: 'Share2us es una aplicación web que ofrece una forma de compartir archivos entre usuarios mediante enlaces personalizables que pueden protegerse con contraseña y tener fecha de expiración. La idea del proyecto surgió al pensar en una forma sencilla de compartir archivos rápidamente, sin mucha configuración y conservando siempre el mayor control. También era necesario proteger a los usuarios de archivos maliciosos, por lo que el proyecto cuenta además con un sistema de escaneo de archivos que usa la API de VirusTotal para analizar los archivos que suben los usuarios y evitar que se compartan archivos maliciosos.',
    },
    BulletPoints: {
      en: [
        'Contributed to the creation of the backend architecture and the implementation of the file scanning system using the VirusTotal API.',
        'Fixed and added frontend features like the landing page, animations, and FAQ.',
        'Designed and implemented the database in PostgreSQL, applying normalization techniques to optimize the database structure.',
      ],
      es: [
        'Contribuí a la creación de la arquitectura del backend y a la implementación del sistema de escaneo de archivos con la API de VirusTotal.',
        'Corregí y agregué funcionalidades del frontend como la landing page, las animaciones y las preguntas frecuentes.',
        'Diseñé e implementé la base de datos en PostgreSQL, aplicando técnicas de normalización para optimizar su estructura.',
      ],
    },
    stack: ['NodeJS',
            'Express',
            'PostgreSQL',
            'React',
            'VirusTotal API',
            'TailwindCSS',
            'Vercel',
            'GitHub',
          ],
    route: 'share2us',
  },
  {
    name: {
      en: 'Mi Ciudad a Mordiscos',
      es: 'Mi Ciudad a Mordiscos',
    },
    images: [
      '/images/Projects/Mcam/mcam.webp'
    ],
    description: {
      en: 'Mi Ciudad a Mordiscos was an important academic project in which our team and I brought to life a web application consisting of a map where you could see restaurant ratings, comments and menus. The main objective of the project was to provide a way of sharing opinions about restaurants and their food, so that users could have a better idea of where to go and what to eat. The main requirement was to implement it using a modular microservices architecture.',
      es: 'Mi Ciudad a Mordiscos fue un importante proyecto académico en el que mi equipo y yo dimos vida a una aplicación web que consistía en un mapa donde se podían ver las calificaciones de restaurantes, los comentarios y los menús. El objetivo principal del proyecto era ofrecer una forma de compartir opiniones sobre los restaurantes y su comida, para que los usuarios tuvieran una mejor idea de adónde ir y qué comer. El requisito principal era implementarlo con una arquitectura modular de microservicios.',
    },
    BulletPoints: {
      en: [
        'Worked on the implementation of the backend architecture and the database model in PostgreSQL using geographic referencing data.',
        'Contributed to the load balancer configuration using Nginx to improve the performance and scalability of the application.',
      ],
      es: [
        'Trabajé en la implementación de la arquitectura del backend y del modelo de base de datos en PostgreSQL usando datos de georreferenciación.',
        'Contribuí a la configuración del balanceador de carga con Nginx para mejorar el rendimiento y la escalabilidad de la aplicación.',
      ],
    },
    stack: [
      'NodeJS',
      'Express',
      'Nginx',
      'Astro',
      'PostgreSQL',
      'tailwindCSS',
      'GitHub',
    ],
    route: 'mcam',
  },
];
