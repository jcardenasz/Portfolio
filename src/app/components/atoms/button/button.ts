import { Component, Input, inject } from '@angular/core';
import { RouterLink } from "@angular/router";
import { I18n } from '../../../services/i18n.service';

@Component({
  selector: 'app-button',
  imports: [RouterLink],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  protected i18n = inject(I18n);
  /** App path without language prefix, e.g. '/about'. */
  @Input() redirect!: string;
  @Input() variant: 'navbar' | 'footer' = 'navbar';
}
