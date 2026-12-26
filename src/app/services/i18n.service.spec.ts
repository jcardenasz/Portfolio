import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { I18n, langOf } from './i18n.service';

describe('langOf', () => {
  it.each([
    ['/', 'en'],
    ['/projects/es', 'en'],
    ['/espanol', 'en'],
    ['/es', 'es'],
    ['/es/projects/valracol', 'es'],
    ['/es?utm_source=github', 'es'],
    ['/es#contact', 'es'],
  ])('%s is %s', (url, lang) => {
    expect(langOf(url)).toBe(lang);
  });
});

describe('I18n', () => {
  let i18n: I18n;

  async function visit(url: string): Promise<void> {
    await TestBed.inject(Router).navigateByUrl(url);
    TestBed.tick();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    i18n = TestBed.inject(I18n);
  });

  it('keeps English paths unprefixed and links to the Spanish page', async () => {
    await visit('/projects/valracol');

    expect(i18n.lang()).toBe('en');
    expect(i18n.path('/guides')).toBe('/guides');
    expect(i18n.alternateUrl()).toBe('/es/projects/valracol');
  });

  it('prefixes Spanish paths and links to the English page without query or fragment', async () => {
    await visit('/es/guides/docker?utm_source=github#setup');

    expect(i18n.lang()).toBe('es');
    expect(i18n.path('/guides')).toBe('/es/guides');
    expect(i18n.path('/')).toBe('/es');
    expect(i18n.alternateUrl()).toBe('/guides/docker');
  });

  it('maps the home pages to each other', async () => {
    await visit('/');
    expect(i18n.alternateUrl()).toBe('/es');

    await visit('/es');
    expect(i18n.alternateUrl()).toBe('/');
  });

  it('sets <html lang> from the URL', async () => {
    const html = TestBed.inject(DOCUMENT).documentElement;

    await visit('/es/about');
    expect(html.lang).toBe('es');

    await visit('/about');
    expect(html.lang).toBe('en');
  });

  it('formats dates in the current language without shifting the day', async () => {
    await visit('/es');
    expect(i18n.date('2026-07-30', { dateStyle: 'long' })).toBe('30 de julio de 2026');

    await visit('/');
    expect(i18n.date('2026-07-30', { dateStyle: 'long' })).toBe('July 30, 2026');
  });
});
