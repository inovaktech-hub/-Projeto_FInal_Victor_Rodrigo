import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

/**
 * Rotas do Juntô.
 * Tudo sob /app exige sessão — não existe "usuário de exemplo" pré-logado.
 */
export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/landing/landing-page.component').then((c) => c.LandingPageComponent)
  },
  {
    path: 'app',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard-shell.component').then((c) => c.DashboardShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'descobrir' },
      {
        path: 'descobrir',
        loadComponent: () =>
          import('./features/dashboard/pages/discover/discover-page.component').then(
            (c) => c.DiscoverPageComponent
          )
      },
      {
        path: 'explorar',
        loadComponent: () =>
          import('./features/dashboard/pages/explore/explore-page.component').then(
            (c) => c.ExplorePageComponent
          )
      },
      {
        path: 'matches',
        loadComponent: () =>
          import('./features/dashboard/pages/matches/matches-page.component').then(
            (c) => c.MatchesPageComponent
          )
      },
      {
        path: 'salvos',
        loadComponent: () =>
          import('./features/dashboard/pages/saved/saved-page.component').then(
            (c) => c.SavedPageComponent
          )
      },
      {
        path: 'config',
        loadComponent: () =>
          import('./features/dashboard/pages/settings/settings-page.component').then(
            (c) => c.SettingsPageComponent
          )
      },
      {
        path: 'restaurante/:id',
        loadComponent: () =>
          import('./features/dashboard/pages/restaurant-profile/restaurant-profile-page.component').then(
            (c) => c.RestaurantProfilePageComponent
          )
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
