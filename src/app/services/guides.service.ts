import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GuideMeta } from '../models/guide.model';
import { Lang } from '../models/i18n.model';
import { GUIDES } from '../services/guidesList';

@Injectable({ providedIn: 'root' })
export class GuidesService {
  private http = inject(HttpClient);

  getGuides(): GuideMeta[] {
    return GUIDES;
  }

  getLatestGuides(count: number): GuideMeta[] {
    return [...GUIDES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
  }

  getGuideByRoute(route: string): GuideMeta | undefined {
    return GUIDES.find(g => g.route === route);
  }

  getGuideContent(fileName: string, lang: Lang): Observable<string> {
    // no "assets/" prefix — public/ maps straight to the root
    const folder = lang === 'es' ? 'guides' : 'guides/en';
    return this.http.get(`${folder}/${fileName}`, { responseType: 'text' });
  }
}
