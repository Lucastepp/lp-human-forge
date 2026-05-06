import { Component, input } from '@angular/core';
import { SplitSectionContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-media-section',
  imports: [],
  templateUrl: './media-section.component.html',
  styleUrl: './media-section.component.scss',
})
export class MediaSectionComponent {
  readonly content = input.required<SplitSectionContent>();
}
