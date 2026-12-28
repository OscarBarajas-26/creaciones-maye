import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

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
    canActivate: [adminGuard],
    children: [
      { path: '', loadComponent: () => import('./features/admin/dashboard/dashboard').then((m) => m.Dashboard) },
      { path: 'productos', loadComponent: () => import('./features/admin/products/products').then((m) => m.Products) },
      { path: 'categorias', loadComponent: () => import('./features/admin/categories/categories').then((m) => m.Categories) },
      { path: 'multimedia', loadComponent: () => import('./features/admin/media/media').then((m) => m.Media) },
      { path: 'configuracion', loadComponent: () => import('./features/admin/settings/settings').then((m) => m.Settings) },
      { path: 'cotizaciones', loadComponent: () => import('./features/admin/quotes-admin/quotes-admin').then((m) => m.QuotesAdmin) }
    ]
  },
  { path: 'admin/login', loadComponent: () => import('./features/admin/login/login').then((m) => m.Login) },
  { path: '**', redirectTo: '' }
];
