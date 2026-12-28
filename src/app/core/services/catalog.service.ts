import { Injectable } from '@angular/core';
import { ProductPreview } from '../../shared/models/product.model';
import { featuredProducts } from '../../features/storefront/home/home.data';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly products: readonly ProductPreview[] = featuredProducts;

  findBySlug(slug: string): ProductPreview | undefined {
    return this.products.find((product) => product.slug === slug);
  }
}
