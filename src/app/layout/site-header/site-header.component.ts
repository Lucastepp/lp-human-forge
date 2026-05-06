import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavItem } from '../../core/models/landing.models';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  readonly navItems = input.required<readonly NavItem[]>();
}
