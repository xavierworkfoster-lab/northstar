import { Component } from '@angular/core';
import { SKILL_GROUPS } from '../../portfolio-skills';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  protected readonly skillGroups = SKILL_GROUPS;
}
