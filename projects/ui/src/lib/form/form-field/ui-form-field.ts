import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Contenitore presentazionale di un controllo: etichetta, hint ed errore.
 * Non conosce `NgControl`: il controllo gli passa i testi già pronti.
 */
@Component({
  selector: 'ui-form-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-form-field.html',
  styleUrl: './ui-form-field.css'
})
export class UiFormField {
  /** Testo dell'etichetta. */
  readonly label = input<string>();
  /** Id del controllo a cui l'etichetta è associata. */
  readonly labelFor = input<string>();
  /** Testo di aiuto, mostrato quando non c'è errore. */
  readonly hint = input<string>();
  /** Testo dell'errore; ha priorità sull'hint. */
  readonly error = input<string | null>(null);
}
