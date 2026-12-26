import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Hero } from '../../components/organisms';
import { Skills } from '../../components/molecules';
import { isFeatured, projects } from '../../components/molecules/project-block/projectList';
import { CONTACT } from '../../core/contact';
import { GuidesService } from '../../services/guides.service';
import { I18n } from '../../services/i18n.service';

@Component({
  selector: 'app-home',
  imports: [Hero, RouterLink, Skills],
  templateUrl: './home.html',
})
export class Home {
  protected i18n = inject(I18n);
  protected contact = CONTACT;
  protected featuredProjects = projects.filter(isFeatured);
  protected latestGuides = inject(GuidesService).getLatestGuides(3);

  protected stats = computed(() => {
    const t = this.i18n.t().home;
    return [
      { value: '< 30 s', label: t.statSpeed },
      { value: String(projects.length), label: t.statProjects },
      { value: 'ES · EN', label: t.statLanguages },
    ];
  });
}
