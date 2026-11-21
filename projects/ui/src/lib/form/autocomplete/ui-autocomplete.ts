import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoComplete } from 'primeng/autocomplete';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { toPrimeSize } from '../prime-size';

/**
 * Campo con suggerimenti. Il valore è l'oggetto scelto dalla lista `suggestions`.
 * Il filtro è responsabilità dell'app: il componente emette `queryChange` con il testo digitato,
 * e l'app aggiorna `suggestions` (es. da un servizio).
 */
@Component({
  selector: 'ui-autocomplete',
  imports: [FormsModule, AutoComplete, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-autocomplete.html'
})
export class UiAutocomplete extends BaseControl<unknown> {
  readonly suggestions = input<unknown[]>([]);
  readonly optionLabel = input<string>('label');
  readonly placeholder = input<string>();
  readonly minQueryLength = input(1);
  readonly forceSelection = input(true);
  readonly dropdown = input(false);

  /** Emesso quando l'utente digita: porta il testo di ricerca all'app. */
  readonly queryChange = output<string>();

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
