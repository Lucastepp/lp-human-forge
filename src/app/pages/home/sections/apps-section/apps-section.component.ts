import { Component, input } from '@angular/core';
import { AppsSectionContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-apps-section',
  imports: [],
  templateUrl: './apps-section.component.html',
  styleUrl: './apps-section.component.scss',
})
export class AppsSectionComponent {
  readonly content = input.required<AppsSectionContent>();
}
