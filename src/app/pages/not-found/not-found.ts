import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../services/i18n.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    @let t = i18n.t();
    <section class="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 class="text-4xl font-bold mb-4 text-ink">{{ t.titles.notFound }}</h1>
      <p class="text-xl text-muted mb-8">{{ t.notFound.text }}</p>
      <a [routerLink]="i18n.path('/')" class="font-semibold text-accent hover:underline">{{ t.notFound.back }}</a>
    </section>
  `,
})
export class NotFound {
  protected i18n = inject(I18n);
}
