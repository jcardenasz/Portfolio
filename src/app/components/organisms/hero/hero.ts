import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../../core/contact';
import { I18n } from '../../../services/i18n.service';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
})
export class Hero {
  protected i18n = inject(I18n);
  protected contact = CONTACT;
}
