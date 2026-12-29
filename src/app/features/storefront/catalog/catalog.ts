import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { CatalogService } from '../../../core/services/catalog.service';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { ProductPreview } from '../../../shared/models/product.model';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss'
})
export class Catalog {
  readonly catalog = inject(CatalogService);
  readonly query = signal('');
  readonly searchResults = signal<readonly ProductPreview[] | null>(null);
  readonly searching = signal(false);
  readonly loadingMore = signal(false);
  readonly searchError = signal('');
  private searchTimer: ReturnType<typeof setTimeout> | undefined;
  private searchSequence = 0;
  readonly products = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    const remoteResults = this.searchResults();
    if (remoteResults) return remoteResults;
    return this.catalog.remoteProducts().filter((product) => !query || `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase().includes(query));
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.searchTimer) clearTimeout(this.searchTimer);
    });
    inject(SeoService).update('Catálogo', 'Explora amigurumis y creaciones en crochet hechas a mano por Creaciones Maye.', '/catalogo');
    void this.catalog.loadPublishedProducts();
  }

  updateQuery(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.searchResults.set(null);
    this.searchError.set('');
    this.searching.set(false);
    if (this.searchTimer) clearTimeout(this.searchTimer);
    const sequence = ++this.searchSequence;
    if (value.trim().replace(/[\\%_]/g, '').length < 3) return;
    this.searching.set(true);
    this.searchTimer = setTimeout(() => {
      void this.catalog.searchPublishedProducts(value).then((results) => {
        if (sequence === this.searchSequence) this.searchResults.set(results);
      }).catch(() => {
        if (sequence === this.searchSequence) this.searchError.set('No pudimos buscar ahora. Inténtalo de nuevo.');
      }).finally(() => {
        if (sequence === this.searchSequence) this.searching.set(false);
      });
    }, 280);
  }

  async loadMore(): Promise<void> {
    if (this.loadingMore() || !this.catalog.hasMorePublishedProducts()) return;
    this.loadingMore.set(true);
    try {
      await this.catalog.loadPublishedProducts(this.catalog.remoteProducts().length);
    } finally {
      this.loadingMore.set(false);
    }
  }
}
