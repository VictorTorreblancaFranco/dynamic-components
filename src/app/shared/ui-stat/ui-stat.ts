// src/app/shared/ui-stat/ui-stat.component.ts
import { Component, Input } from '@angular/core';

type DeltaType = 'up' | 'down' | 'flat';

@Component({
  selector: 'app-ui-stat',
  standalone: true,
  templateUrl: './ui-stat.html',
  styleUrls: ['./ui-stat.scss']
})
export class UiStatComponent {
  /** Etiqueta de la métrica */
  @Input() label = '';
  /** Valor principal */
  @Input() value: string | number = 0;
  /** Tendencia */
  @Input() deltaType: DeltaType = 'flat';
  /** Texto del delta (e.g., +12%) */
  @Input() deltaText?: string;
}
