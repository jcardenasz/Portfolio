import { Component, afterNextRender, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { I18n } from '../../../services/i18n.service';

type Theme = 'light' | 'dark';

/**
 * The initial theme is set on <html data-theme> by the inline script in index.html,
 * before Angular boots, so prerendered pages never flash the wrong theme.
 */
@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css',
})
export class ThemeToggle {
  private html = inject(DOCUMENT).documentElement;
  protected t = inject(I18n).t;
  protected theme = signal<Theme>('light');

  constructor() {
    // Browser only: the server cannot know the visitor's theme.
    afterNextRender(() => this.theme.set(this.html.dataset['theme'] === 'dark' ? 'dark' : 'light'));
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.html.dataset['theme'] = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage blocked (private mode): the choice lasts for this page view only.
    }
  }
}
