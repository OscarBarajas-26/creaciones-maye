import { Component, computed, inject, signal } from '@angular/core';
import { CatalogService } from '../../../core/services/catalog.service';
import { ProductCard } from '../../../shared/components/product-card/product-card';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss'
})
export class Catalog {
  private readonly catalog = inject(CatalogService);
  readonly query = signal('');
  readonly products = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    return this.catalog.remoteProducts().filter((product) => !query || `${product.name} ${product.category}`.toLocaleLowerCase().includes(query));
  });

  constructor() {
    void this.catalog.loadPublishedProducts();
  }

  updateQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
