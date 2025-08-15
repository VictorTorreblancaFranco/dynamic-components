// src/app/pages/products-page/products-page.component.ts
import { Component } from '@angular/core';
import { NgFor, CurrencyPipe } from '@angular/common';
import { UiCardComponent } from '../../shared/ui-card/ui-card';
import { UiBadgeComponent } from '../../shared/ui-badge/ui-badge';

type Product = { name: string; price: number; category: 'A' | 'B'; status: 'A' | 'N' };

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [NgFor, CurrencyPipe, UiCardComponent, UiBadgeComponent],
  templateUrl: './products-page.html',
  styleUrls: ['./products-page.scss']
})
export class ProductsPageComponent {
  products: Product[] = [
    { name: 'Torta de chocolate', price: 15, category: 'A', status: 'A' },
    { name: 'Donut vainilla', price: 2.5, category: 'B', status: 'A' },
    { name: 'Pan integral', price: 5, category: 'A', status: 'A' },
  ];

  badgeOf(p: Product) {
    return p.status === 'A'
      ? { text: 'Disponible', variant: 'success' as const }
      : { text: 'No disponible', variant: 'danger' as const };
  }
}
