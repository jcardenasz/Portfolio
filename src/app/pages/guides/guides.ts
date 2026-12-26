import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GuidesService } from '../../services/guides.service';
import { I18n } from '../../services/i18n.service';
import { GuideMeta } from '../../models/guide.model';

@Component({
  selector: 'app-guides',
  imports: [RouterLink],
  templateUrl: './guides.html',
  styleUrl: './guides.css',
})
export class Guides {
  protected i18n = inject(I18n);
  guides: GuideMeta[] = inject(GuidesService).getGuides();
}
