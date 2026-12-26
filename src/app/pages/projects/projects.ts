import { Component, inject } from '@angular/core';
import { ProjectBlock } from "../../components/molecules/project-block/project-block";
import { I18n } from '../../services/i18n.service';

@Component({
  selector: 'app-projects',
  imports: [ProjectBlock],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected i18n = inject(I18n);
}
