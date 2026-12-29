import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/storefront-layout/storefront-layout').then((m) => m.StorefrontLayout),
    children: [
      { path: '', loadComponent: () => import('./features/storefront/home/home').then((m) => m.Home) },
      { path: 'catalogo', loadComponent: () => import('./features/storefront/catalog/catalog').then((m) => m.Catalog) },
      { path: 'nosotros', loadComponent: () => import('./features/storefront/content/content-page').then((m) => m.ContentPage), data: { slug: 'nosotros', eyebrow: 'Nuestra historia', title: 'Hecho con calma, cuidado y cariño.', paragraphs: ['Creaciones Maye nace del gusto por transformar hilo, color y paciencia en piezas que acompañan momentos especiales.', 'Cada creación se trabaja a mano y puede adaptarse a tu idea, porque lo artesanal también puede ser profundamente personal.'] } },
      { path: 'contacto', loadComponent: () => import('./features/storefront/content/content-page').then((m) => m.ContentPage), data: { slug: 'contacto', eyebrow: 'Hablemos', title: 'Tu idea empieza con una conversación.', paragraphs: ['Cuéntanos qué tienes en mente, qué colores te gustan y para cuándo necesitas tu creación.', 'La cotización se revisa de manera personalizada. No necesitas crear una cuenta ni realizar un pago en línea.'] } },
      { path: 'preguntas-frecuentes', loadComponent: () => import('./features/storefront/content/content-page').then((m) => m.ContentPage), data: { slug: 'preguntas-frecuentes', eyebrow: 'Preguntas frecuentes', title: 'Lo que solemos conversar antes de empezar.', paragraphs: ['¿Puedo pedir un diseño que no aparece en el catálogo? Sí. Envíanos una referencia y los detalles de tu idea.', '¿El precio es fijo? Algunas piezas tienen un precio orientativo; los personalizados se cotizan según tamaño, materiales y complejidad.', '¿Cómo solicito una cotización? Agrega productos a tu selección o cuéntanos directamente tu idea en el formulario.'] } },
      { path: 'politicas', loadComponent: () => import('./features/storefront/content/content-page').then((m) => m.ContentPage), data: { slug: 'politicas', eyebrow: 'Información', title: 'Trabajamos con claridad.', paragraphs: ['Usamos los datos enviados en una solicitud únicamente para responder y gestionar la cotización solicitada.', 'Las fotografías de referencia se tratarán como archivos privados y no se publicarán sin autorización.'] } },
      { path: 'cotizacion', loadComponent: () => import('./features/storefront/quotes/quotes').then((m) => m.Quotes) },
      { path: 'producto/:slug', loadComponent: () => import('./features/storefront/product-detail/product-detail').then((m) => m.ProductDetail) }
    ]
  },
  { path: 'admin/login', loadComponent: () => import('./features/admin/login/login').then((m) => m.Login) },
  {
    path: 'admin/cambiar-contrasena',
    data: { reset: true },
    loadComponent: () => import('./features/admin/login/login').then((m) => m.Login)
  },
  {
    path: 'admin/activar',
    data: { activate: true },
    loadComponent: () => import('./features/admin/login/login').then((m) => m.Login)
  },
  {
    path: 'admin',
    loadComponent: () => import('./layouts/admin-layout/admin-layout').then((m) => m.AdminLayout),
    canActivateChild: [adminGuard],
    children: [
      { path: '', loadComponent: () => import('./features/admin/dashboard/dashboard').then((m) => m.Dashboard) },
      { path: 'productos', loadComponent: () => import('./features/admin/products/products').then((m) => m.Products) },
      { path: 'categorias', loadComponent: () => import('./features/admin/categories/categories').then((m) => m.Categories) },
      { path: 'multimedia', loadComponent: () => import('./features/admin/media/media').then((m) => m.Media) },
      { path: 'configuracion', loadComponent: () => import('./features/admin/settings/settings').then((m) => m.Settings) },
      { path: 'paginas', loadComponent: () => import('./features/admin/page-builder/page-builder').then((m) => m.PageBuilder) },
      { path: 'cotizaciones', loadComponent: () => import('./features/admin/quotes-admin/quotes-admin').then((m) => m.QuotesAdmin) }
    ]
  },
  { path: '**', loadComponent: () => import('./features/storefront/not-found/not-found').then((m) => m.NotFound) }
];
