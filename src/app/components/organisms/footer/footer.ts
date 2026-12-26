import { Component, inject } from '@angular/core';
import { CONTACT } from '../../../core/contact';
import { I18n } from '../../../services/i18n.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected i18n = inject(I18n);
  protected links = [
    { label: 'GitHub', href: CONTACT.github },
    { label: 'LinkedIn', href: CONTACT.linkedin },
    { label: 'Instagram', href: CONTACT.instagram },
  ];
  protected mailto = `mailto:${CONTACT.email}`;
}
