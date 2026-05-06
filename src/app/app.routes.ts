import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { PhotographyPageComponent } from './pages/photography/photography-page.component';
import { WebsitesPageComponent } from './pages/websites/websites-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Human Forge | Built by Humans' },
  { path: 'websites', component: WebsitesPageComponent, title: 'Example Websites | Human Forge' },
  { path: 'photography', component: PhotographyPageComponent, title: 'Food Photography | Human Forge' },
  { path: '**', redirectTo: '' },
];
