import { Component, input } from '@angular/core';
import { CaseStudyTeaser } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-case-grid',
  imports: [],
  templateUrl: './case-grid.component.html',
  styleUrl: './case-grid.component.scss',
})
export class CaseGridComponent {
  readonly cases = input.required<readonly CaseStudyTeaser[]>();
}
