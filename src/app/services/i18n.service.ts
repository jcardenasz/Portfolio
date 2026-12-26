import { DOCUMENT, Location } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Lang } from '../models/i18n.model';
import { TRANSLATIONS } from '../i18n/translations';

const ES_PREFIX = /^\/es(?=[/?#]|$)/;

export function langOf(url: string): Lang {
  return ES_PREFIX.test(url) ? 'es' : 'en';
}

/**
 * The language comes from the URL: English lives at `/…`, Spanish at `/es/…`.
 * That keeps every page prerenderable in both languages with the right `<html lang>`.
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  // Location is correct on the server (request URL) and before the first navigation ends.
  private readonly url = signal(inject(Location).path() || '/');

  readonly lang = computed(() => langOf(this.url()));
  readonly t = computed(() => TRANSLATIONS[this.lang()]);

  /** Same page in the other language. */
  readonly alternateUrl = computed(() => {
    const path = this.url().split(/[?#]/)[0] || '/';
    return this.lang() === 'es'
      ? path.replace(ES_PREFIX, '') || '/'
      : this.withPrefix(path);
  });

  constructor() {
    inject(Router).events
      .pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(e => this.url.set(e.urlAfterRedirects));

    const html = inject(DOCUMENT).documentElement;
    effect(() => html.setAttribute('lang', this.lang()));
  }

  /** Prefixes an app path with the current language, e.g. '/guides' → '/es/guides'. */
  path(path: string): string {
    return this.lang() === 'es' ? this.withPrefix(path) : path;
  }

  /** Formats an ISO date ('2026-07-30' or '2023-03') in the current language. */
  date(iso: string, options: Intl.DateTimeFormatOptions): string {
    // UTC so '2026-07-30' does not show as the 29th west of Greenwich.
    return new Intl.DateTimeFormat(this.lang(), { timeZone: 'UTC', ...options }).format(new Date(iso));
  }

  private withPrefix(path: string): string {
    return path === '/' ? '/es' : `/es${path}`;
  }
}
