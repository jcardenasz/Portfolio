import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button, Icon } from '../../atoms';
import { I18n } from '../../../services/i18n.service';
import { NAV_LINKS } from '../navbar/nav-links';

@Component({
  selector: 'app-footer',
  imports: [Button, Icon, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected i18n = inject(I18n);
  protected links = NAV_LINKS;
}
