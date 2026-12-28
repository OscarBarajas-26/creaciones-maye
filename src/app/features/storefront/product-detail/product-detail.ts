import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { QuoteListService } from '../../../core/services/quote-list.service';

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

  addToQuote(): void {
    if (this.product) this.quoteList.add(this.product);
  }
}
