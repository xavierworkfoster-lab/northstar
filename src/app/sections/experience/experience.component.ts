import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrls: ['../background-card.css', './experience.component.css'],
})
export class ExperienceComponent {
  protected readonly referenceRoles = [
    {
      title: 'Senior Angular Developer',
      organization: 'RELAYTO / Document Experience Platform',
      dates: '2022–2023',
    },
    {
      title: 'Angular Developer',
      organization: 'RelayTo Creative',
      dates: '2021–2022',
    },
    {
      title: 'Junior Angular Developer',
      organization: 'REDWORKS®',
      dates: '2017–2020',
    },
  ];
}
