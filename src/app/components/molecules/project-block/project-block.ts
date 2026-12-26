import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../../services/i18n.service';
import { projects } from './projectList';

@Component({
  selector: 'app-project-block',
  imports: [RouterLink],
  templateUrl: './project-block.html',
  styleUrls: ['./project-block.css']
})
export class ProjectBlock {
  protected i18n = inject(I18n);
  projects = projects;
}
