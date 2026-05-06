import { Component, input } from '@angular/core';
import { ServicePackage, SplitSectionContent } from '../../../../core/models/landing.models';

@Component({
  selector: 'app-packages-section',
  imports: [],
  templateUrl: './packages-section.component.html',
  styleUrl: './packages-section.component.scss',
})
export class PackagesSectionComponent {
  readonly heading = input.required<Pick<SplitSectionContent, 'eyebrow' | 'title'>>();
  readonly packages = input.required<readonly ServicePackage[]>();
}
