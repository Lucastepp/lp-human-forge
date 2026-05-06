import { Component } from '@angular/core';
import { LANDING_CONTENT } from '../../core/data/landing-content';
import { AppsSectionComponent } from './sections/apps-section/apps-section.component';
import { CaseGridComponent } from './sections/case-grid/case-grid.component';
import { ClosingCtaComponent } from './sections/closing-cta/closing-cta.component';
import { HeroSectionComponent } from './sections/hero-section/hero-section.component';
import { MediaSectionComponent } from './sections/media-section/media-section.component';
import { PackagesSectionComponent } from './sections/packages-section/packages-section.component';
import { PitchSectionComponent } from './sections/pitch-section/pitch-section.component';
import { ProofBandComponent } from './sections/proof-band/proof-band.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSectionComponent,
    ProofBandComponent,
    PitchSectionComponent,
    CaseGridComponent,
    PackagesSectionComponent,
    MediaSectionComponent,
    AppsSectionComponent,
    ClosingCtaComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  protected readonly content = LANDING_CONTENT;
}
