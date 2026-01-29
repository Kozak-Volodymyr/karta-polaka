import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', redirectTo: 'karta-polaka', pathMatch: 'full' },
    { path: 'karta-polaka', loadComponent: () => import('../components/karta-polaka/karta-polaka').then((m) => m.KartaPolaka)},
];

