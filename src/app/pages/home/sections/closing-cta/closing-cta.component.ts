import { Component, input } from '@angular/core';
import { CtaContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-closing-cta',
  imports: [],
  templateUrl: './closing-cta.component.html',
  styleUrl: './closing-cta.component.scss',
})
export class ClosingCtaComponent {
  readonly content = input.required<CtaContent>();
}
