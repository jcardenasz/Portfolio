import { Component, inject } from '@angular/core';
import { brands } from '../../atoms/brand/brandList';
import { Brand } from '../../atoms';
import { I18n } from '../../../services/i18n.service';

@Component({
  selector: 'app-tools-carousel',
  imports: [Brand],
  templateUrl: './tools-carousel.html',
  styleUrl: './tools-carousel.css',
})

export class ToolsCarousel {
  protected i18n = inject(I18n);
  brands = brands;
  duplicatedBrands = [...this.brands, ...this.brands];
}
