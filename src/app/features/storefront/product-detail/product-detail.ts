import { Component, inject } from '@angular/core';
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
  readonly product = this.catalog.findBySlug(this.route.snapshot.paramMap.get('slug') ?? '');

  constructor() { if (this.product) inject(SeoService).update(this.product.name, this.product.description, `/producto/${this.product.slug}`); }

  addToQuote(): void {
    if (this.product) this.quoteList.add(this.product);
  }
}
