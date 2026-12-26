import { Component, inject } from '@angular/core';
import { I18n } from '../../../services/i18n.service';
import { SKILL_GROUPS } from './skillGroups';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
})
export class Skills {
  protected i18n = inject(I18n);
  protected groups = SKILL_GROUPS;
}
