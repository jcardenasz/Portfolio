import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, Routes, TitleStrategy } from '@angular/router';
import { Home, About, Contact, Projects, ProjectDetail, Guides, GuideDetail, NotFound } from './pages';
import { TRANSLATIONS, Translation } from './i18n/translations';
import { langOf } from './services/i18n.service';

type TitleKey = keyof Translation['titles'];

// `title` holds a key of TRANSLATIONS[lang].titles; I18nTitleStrategy resolves it.
const pages: Routes = [
  { path: '', component: Home, title: 'home' satisfies TitleKey },
  { path: 'about', component: About, title: 'about' satisfies TitleKey },
  { path: 'projects', component: Projects, title: 'projects' satisfies TitleKey },
  { path: 'projects/:route', component: ProjectDetail, title: 'projectDetail' satisfies TitleKey },
  { path: 'guides', component: Guides, title: 'guides' satisfies TitleKey },
  { path: 'guides/:route', component: GuideDetail, title: 'guideDetail' satisfies TitleKey },
  { path: 'contact', component: Contact, title: 'contact' satisfies TitleKey },
  { path: '**', component: NotFound, title: 'notFound' satisfies TitleKey },
];

export const routes: Routes = [
  { path: 'es', children: pages },
  { path: '', children: pages },
];

const SITE_NAME = 'Juan Camilo Cárdenas';

@Injectable({ providedIn: 'root' })
export class I18nTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const key = this.buildTitle(snapshot) as TitleKey | undefined;
    const page = key && TRANSLATIONS[langOf(snapshot.url)].titles[key];
    this.title.setTitle(page ? `${page} · ${SITE_NAME}` : SITE_NAME);
  }
}
