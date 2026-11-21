import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Card } from 'primeng/card';

/**
 * Riquadro di contenuto su `p-card`. Il contenuto va proiettato con `ng-content`.
 */
@Component({
  selector: 'ui-card',
  imports: [Card],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-card.html'
})
export class UiCard {
  readonly header = input<string>();
  readonly subheader = input<string>();
}
