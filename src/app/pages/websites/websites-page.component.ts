import { Component } from '@angular/core';

@Component({
  selector: 'app-websites-page',
  imports: [],
  templateUrl: './websites-page.component.html',
  styleUrl: './websites-page.component.scss',
})
export class WebsitesPageComponent {
  protected readonly examples = [
    {
      sector: 'Restaurant',
      title: 'Menu, booking and atmosphere in one clean flow.',
      status: 'example slot',
    },
    {
      sector: 'Barber',
      title: 'Prices, trust, faces and booking without the template smell.',
      status: 'example slot',
    },
    {
      sector: 'Trades',
      title: 'Fast quote path, proof of work and service-area SEO.',
      status: 'example slot',
    },
  ];
}
