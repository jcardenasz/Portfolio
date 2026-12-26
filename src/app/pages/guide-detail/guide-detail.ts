import { Component, ViewEncapsulation, computed, inject } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, of, switchMap } from 'rxjs';
import { marked } from 'marked';
import { GuidesService } from '../../services/guides.service';
import { I18n } from '../../services/i18n.service';

@Component({
  selector: 'app-guide-detail',
  imports: [RouterLink],
  templateUrl: './guide-detail.html',
  styleUrl: './guide-detail.css',
  // Needed so the styles reach the HTML generated from Markdown; selectors are scoped by hand.
  encapsulation: ViewEncapsulation.None
})
export class GuideDetail {
  private guidesService = inject(GuidesService);
  protected i18n = inject(I18n);

  private routeParam = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map(params => params.get('route'))),
    { initialValue: null }
  );

  guide = computed(() => {
    const route = this.routeParam();
    return route ? this.guidesService.getGuideByRoute(route) : undefined;
  });

  private source = computed(() => {
    const guide = this.guide();
    return guide && { fileName: guide.fileName, lang: this.i18n.lang() };
  });

  // [innerHTML] runs Angular's sanitizer: Markdown HTML stays, scripts/styles/handlers are stripped.
  content = toSignal(
    toObservable(this.source).pipe(
      switchMap(src => src
        ? this.guidesService.getGuideContent(src.fileName, src.lang).pipe(
            map(md => marked.parse(md, { async: false }) as string))
        : of(''))
    ),
    { initialValue: '' }
  );
}
