import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePicker } from 'primeng/datepicker';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { toPrimeSize } from '../prime-size';

export type UiDatePickerSelectionMode = 'single' | 'multiple' | 'range';

/** Selettore di data (e opzionalmente ora). Valore: `Date`, `Date[]` in modalità multiple/range. */
@Component({
  selector: 'ui-datepicker',
  imports: [FormsModule, DatePicker, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-datepicker.html'
})
export class UiDatePicker extends BaseControl<Date | Date[]> {
  readonly placeholder = input<string>();
  readonly selectionMode = input<UiDatePickerSelectionMode>('single');
  readonly dateFormat = input<string>('dd/mm/yy');
  readonly showIcon = input(true);
  readonly showClear = input(false);
  readonly showTime = input(false);
  readonly minDate = input<Date>();
  readonly maxDate = input<Date>();

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
