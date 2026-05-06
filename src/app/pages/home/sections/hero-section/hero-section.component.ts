import { Component, input } from '@angular/core';
import { HeroContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {
  readonly hero = input.required<HeroContent>();
}
