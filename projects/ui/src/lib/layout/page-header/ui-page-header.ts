import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Intestazione di pagina: titolo, sottotitolo opzionale e azioni proiettate (`ng-content`).
 * Presentazionale: non dipende da PrimeNG.
 */
@Component({
  selector: 'ui-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-page-header.html',
  styleUrl: './ui-page-header.css'
})
export class UiPageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
