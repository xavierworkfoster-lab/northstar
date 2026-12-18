import { Component } from '@angular/core';
import { REFERENCE_PROJECTS } from './projects.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  protected readonly projects = REFERENCE_PROJECTS;
}
