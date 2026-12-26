import { RenderMode, ServerRoute } from '@angular/ssr';
import { GUIDES } from './services/guidesList';
import { projects } from './components/molecules/project-block/projectList';

const guideParams = async () => GUIDES.map(guide => ({ route: guide.route }));
const projectParams = async () => projects.map(project => ({ route: project.route }));

const staticPages = ['', 'about', 'projects', 'guides', 'contact'];

// Every page is static content, so both languages (/… and /es/…) are prerendered at build time.
export const serverRoutes: ServerRoute[] = [
  ...staticPages.flatMap((page): ServerRoute[] => [
    { path: page, renderMode: RenderMode.Prerender },
    { path: page ? `es/${page}` : 'es', renderMode: RenderMode.Prerender },
  ]),
  { path: 'projects/:route', renderMode: RenderMode.Prerender, getPrerenderParams: projectParams },
  { path: 'es/projects/:route', renderMode: RenderMode.Prerender, getPrerenderParams: projectParams },
  { path: 'guides/:route', renderMode: RenderMode.Prerender, getPrerenderParams: guideParams },
  { path: 'es/guides/:route', renderMode: RenderMode.Prerender, getPrerenderParams: guideParams },
  // Anything else is the NotFound page, rendered on request with a real 404 status.
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
