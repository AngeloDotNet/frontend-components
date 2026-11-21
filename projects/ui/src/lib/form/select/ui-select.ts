import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { toPrimeSize } from '../prime-size';
import { UiOption } from '../option';

/** Menu a tendina a scelta singola. */
@Component({
  selector: 'ui-select',
  imports: [FormsModule, Select, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-select.html'
})
export class UiSelect extends BaseControl<unknown> {
  readonly options = input<UiOption[]>([]);
  readonly placeholder = input<string>();
  readonly showClear = input(false);

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
