import { Component, input } from '@angular/core';
import { ProofPoint } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-proof-band',
  imports: [],
  templateUrl: './proof-band.component.html',
  styleUrl: './proof-band.component.scss',
})
export class ProofBandComponent {
  readonly points = input.required<readonly ProofPoint[]>();
}
