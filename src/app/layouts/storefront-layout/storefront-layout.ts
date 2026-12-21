import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-storefront-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './storefront-layout.html',
  styleUrl: './storefront-layout.scss'
})
export class StorefrontLayout {}
