import { Injectable, computed, signal } from '@angular/core';
import { ProductPreview } from '../../shared/models/product.model';
import { QuoteItem } from '../../shared/models/quote.model';

@Injectable({ providedIn: 'root' })
export class QuoteListService {
  private readonly itemsState = signal<readonly QuoteItem[]>([]);

  readonly items = this.itemsState.asReadonly();
  readonly count = computed(() => this.itemsState().reduce((total, item) => total + item.quantity, 0));

  add(product: ProductPreview): void {
    this.itemsState.update((items) => {
      const existing = items.find((item) => item.product.slug === product.slug);
      if (existing) {
        return items.map((item) => item.product.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  remove(slug: string): void {
    this.itemsState.update((items) => items.filter((item) => item.product.slug !== slug));
  }

  clear(): void {
    this.itemsState.set([]);
  }
}
