import { Component, inject } from '@angular/core';
import { Pill } from '../../atoms';
import { I18n } from '../../../services/i18n.service';

@Component({
  selector: 'app-values',
  imports: [Pill],
  templateUrl: './values.html',
  styleUrl: './values.css',
})
export class Values {
  protected i18n = inject(I18n);
}
