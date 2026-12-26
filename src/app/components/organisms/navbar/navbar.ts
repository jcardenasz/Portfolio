import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button, ThemeToggle } from '../../atoms';
import { I18n } from '../../../services/i18n.service';
import { NAV_LINKS } from './nav-links';

@Component({
  selector: 'app-navbar',
  imports: [Button, RouterLink, ThemeToggle],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected i18n = inject(I18n);
  protected links = NAV_LINKS;
}
