import { Component, input } from '@angular/core';
import { SplitSectionContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-pitch-section',
  imports: [],
  templateUrl: './pitch-section.component.html',
  styleUrl: './pitch-section.component.scss',
})
export class PitchSectionComponent {
  readonly content = input.required<SplitSectionContent>();
}
