import { Component, computed, inject } from '@angular/core';
import { Socials } from "../../components/molecules";
import { CONTACT } from '../../core/contact';
import { I18n } from '../../services/i18n.service';

@Component({
  selector: 'app-contact',
  imports: [Socials],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  protected i18n = inject(I18n);
  email = CONTACT.email;

  mailtoLink = computed(() => {
    const { subject, body } = this.i18n.t().contact;
    return `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
