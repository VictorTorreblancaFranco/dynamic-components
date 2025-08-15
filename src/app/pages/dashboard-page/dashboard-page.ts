// src/app/pages/dashboard-page/dashboard-page.component.ts
import { Component } from '@angular/core';
import { UiCardComponent } from '../../shared/ui-card/ui-card';
import { UiStatComponent } from '../../shared/ui-stat/ui-stat';
import { UiBadgeComponent } from '../../shared/ui-badge/ui-badge';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [UiCardComponent, UiStatComponent, UiBadgeComponent, NgFor],
  templateUrl: './dashboard-page.html',
  styleUrls: ['./dashboard-page.scss']
})
export class DashboardPageComponent {
  stats = [
    { label: 'Clientes activos', value: 128, deltaType: 'up', deltaText: '+5%' },
    { label: 'Ventas hoy', value: 'S/ 860', deltaType: 'up', deltaText: '+12%' },
    { label: 'Pedidos pendientes', value: 14, deltaType: 'down', deltaText: '-8%' },
  ] as const;

  statusBadges = [
    { text: 'Producción', variant: 'info' },
    { text: 'Estable', variant: 'success' },
    { text: 'Alerta baja', variant: 'warning' }
  ] as const;
}
