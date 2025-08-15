// src/app/shared/ui-badge/ui-badge.component.ts
import { Component, Input } from '@angular/core';

type Variant = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

@Component({
  selector: 'app-ui-badge',
  standalone: true,
  templateUrl: './ui-badge.html',
  styleUrls: ['./ui-badge.scss']
})
export class UiBadgeComponent {
  /** Texto a mostrar */
  @Input() text = '';
  /** Variante de estilo */
  @Input() variant: Variant = 'neutral';
  /** Estilo pill (redondeado) */
  @Input() pill = true;

  get classes() {
    return ['badge', `badge--${this.variant}`, this.pill ? 'badge--pill' : ''].join(' ');
  }
}
