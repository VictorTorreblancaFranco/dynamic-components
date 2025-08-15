// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page';
import { ProductsPageComponent } from './pages/products-page/products-page';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    { path: 'dashboard', component: DashboardPageComponent },
    { path: 'products', component: ProductsPageComponent },
    { path: '**', redirectTo: 'dashboard' }
];
