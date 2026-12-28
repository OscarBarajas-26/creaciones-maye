import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/storefront-layout/storefront-layout').then((m) => m.StorefrontLayout),
    children: [
      { path: '', loadComponent: () => import('./features/storefront/home/home').then((m) => m.Home) },
      { path: 'catalogo', loadComponent: () => import('./features/storefront/catalog/catalog').then((m) => m.Catalog) },
      { path: 'nosotros', loadComponent: () => import('./features/storefront/home/home').then((m) => m.Home) },
      { path: 'cotizacion', loadComponent: () => import('./features/storefront/quotes/quotes').then((m) => m.Quotes) },
      { path: 'producto/:slug', loadComponent: () => import('./features/storefront/product-detail/product-detail').then((m) => m.ProductDetail) }
    ]
  },
  {
    path: 'admin',
    loadComponent: () => import('./layouts/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      { path: '', loadComponent: () => import('./features/admin/dashboard/dashboard').then((m) => m.Dashboard) }
    ]
  },
  { path: '**', redirectTo: '' }
];
