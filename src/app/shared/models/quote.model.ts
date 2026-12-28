import { ProductPreview } from './product.model';

export interface QuoteItem {
  readonly product: ProductPreview;
  readonly quantity: number;
  readonly size?: string;
  readonly color?: string;
  readonly personalization?: string;
}

export interface QuoteRequest {
  readonly customerName: string;
  readonly customerPhone: string;
  readonly customerEmail: string;
  readonly city: string;
  readonly desiredDeliveryDate: string;
  readonly notes: string;
  readonly consent: boolean;
  readonly items: readonly QuoteItem[];
}
