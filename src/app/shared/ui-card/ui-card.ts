// src/app/shared/ui-card/ui-card.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-card',
  standalone: true,
  templateUrl: './ui-card.html',
  styleUrls: ['./ui-card.scss']
})
export class UiCardComponent {
  /** Título del card */
  @Input() title = '';
  /** Subtítulo opcional */
  @Input() subtitle?: string;
  /** Ícono opcional (puede ser emoji o texto) */
  @Input() icon?: string;
}
