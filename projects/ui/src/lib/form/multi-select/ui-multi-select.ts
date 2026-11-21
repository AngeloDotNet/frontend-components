import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MultiSelect } from 'primeng/multiselect';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { UiOption } from '../option';
import { toPrimeSize } from '../prime-size';

/** Selezione multipla da menu a tendina. Valore: array dei `value` scelti. */
@Component({
  selector: 'ui-multi-select',
  imports: [FormsModule, MultiSelect, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-multi-select.html'
})
export class UiMultiSelect extends BaseControl<unknown[]> {
  readonly options = input<UiOption[]>([]);
  readonly placeholder = input<string>();
  readonly filter = input(false);
  readonly display = input<'comma' | 'chip'>('comma');
  readonly maxSelectedLabels = input<number>(3);
  readonly showClear = input(false);

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
