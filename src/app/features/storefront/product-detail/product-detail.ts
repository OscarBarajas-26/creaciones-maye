import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { QuoteListService } from '../../../core/services/quote-list.service';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CatalogService);
  private readonly quoteList = inject(QuoteListService);
  readonly product = signal<ReturnType<CatalogService['findBySlug']>>(undefined);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  private readonly seo = inject(SeoService);

  constructor() { void this.load(); }

  private async load(): Promise<void> {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    try {
      const product = await this.catalog.loadPublishedProductBySlug(slug);
      this.product.set(product);
      if (product) this.seo.update(product.name, product.description, `/producto/${product.slug}`);
    } catch {
      this.errorMessage.set('No pudimos cargar esta creación. Inténtalo de nuevo.');
    } finally {
      this.loading.set(false);
    }
  }

  addToQuote(): void {
    const product = this.product();
    if (product) this.quoteList.add(product);
  }
}
