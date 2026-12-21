import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPreview } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  readonly product = input.required<ProductPreview>();
}
