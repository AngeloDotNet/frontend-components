import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Stato vuoto: messaggio quando non ci sono dati. Titolo, descrizione e icona opzionali;
 * le azioni (es. un pulsante "Crea") si proiettano con `ng-content`.
 * Presentazionale: non dipende da PrimeNG.
 */
@Component({
  selector: 'ui-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-empty-state.html',
  styleUrl: './ui-empty-state.css'
})
export class UiEmptyState {
  readonly title = input.required<string>();
  readonly description = input<string>();
  /** Classe di icona, es. `pi pi-inbox` (PrimeIcons). Testo accessibile non visibile. */
  readonly icon = input<string>();
}
