import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LANDING_CONTENT } from './core/data/landing-content';
import { SiteHeaderComponent } from './layout/site-header/site-header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly navItems = LANDING_CONTENT.navItems;
}
