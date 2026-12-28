import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { featuredProducts } from './home.data';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  readonly featuredProducts = featuredProducts;
  constructor() { inject(SeoService).update('Amigurumis y crochet hecho a mano', 'Creaciones Maye transforma hilo, color y paciencia en amigurumis y piezas personalizadas.', '/'); }
}
