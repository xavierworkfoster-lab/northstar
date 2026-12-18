import { Component } from '@angular/core';
import { SiteHeaderComponent } from './layout/site-header.component';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { EducationComponent } from './sections/education/education.component';
import { ApproachComponent } from './sections/approach/approach.component';
import { ContactComponent } from './sections/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SiteHeaderComponent,
    HeroComponent,
    AboutComponent,
    ProjectsComponent,
    SkillsComponent,
    ExperienceComponent,
    EducationComponent,
    ApproachComponent,
    ContactComponent,
  ],
  template: `
    <app-site-header />
    <main id="home">
      <app-hero />
      <app-about />
      <app-projects />
      <app-skills />
      <app-experience />
      <app-education />
      <app-approach />
      <app-contact />
    </main>
  `,
})
export class AppComponent {}
