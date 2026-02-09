import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    // The ':id' is a dynamic parameter we can grab in the Details page
    path: 'details/:id',
    loadComponent: () => import('./pages/asteroid-details/asteroid-details.page').then( m => m.AsteroidDetailsPage)
  },
  {
    path: 'asteroid-details',
    loadComponent: () => import('./pages/asteroid-details/asteroid-details.page').then( m => m.AsteroidDetailsPage)
  },


];
