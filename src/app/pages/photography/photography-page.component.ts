import { Component } from '@angular/core';

@Component({
  selector: 'app-photography-page',
  imports: [],
  templateUrl: './photography-page.component.html',
  styleUrl: './photography-page.component.scss',
})
export class PhotographyPageComponent {
  protected readonly shots = ['Food close-ups', 'Venue mood', 'People at work', 'Founder story'];
}
