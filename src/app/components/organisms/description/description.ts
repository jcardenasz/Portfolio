import { Component, inject } from '@angular/core';
import { Values } from "../../molecules/values/values";
import { I18n } from '../../../services/i18n.service';

@Component({
  selector: 'app-description',
  imports: [Values],
  templateUrl: './description.html',
  styleUrl: './description.css',
})
export class Description {
  protected i18n = inject(I18n);
}
