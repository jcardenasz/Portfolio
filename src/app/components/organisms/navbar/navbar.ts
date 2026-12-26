import { Component, inject } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggle } from '../../atoms';
import { Translation } from '../../../i18n/translations';
import { I18n } from '../../../services/i18n.service';

type NavKey = Exclude<keyof Translation['nav'], 'homeLabel'>;

const NAV_LINKS: readonly { path: string; key: NavKey }[] = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/projects', key: 'projects' },
  { path: '/contact', key: 'contact' },
  { path: '/guides', key: 'guides' },
];

const matchOptions = (exact: boolean): IsActiveMatchOptions => ({
  paths: exact ? 'exact' : 'subset',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
});

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeToggle],
  templateUrl: './navbar.html',
})
export class Navbar {
  protected i18n = inject(I18n);
  protected links = NAV_LINKS.map(link => ({ ...link, match: matchOptions(link.path === '/') }));
}
