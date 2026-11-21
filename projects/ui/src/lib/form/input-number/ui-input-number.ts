import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumber } from 'primeng/inputnumber';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { toPrimeSize } from '../prime-size';

/** Campo numerico con limiti, passo e pulsanti. */
@Component({
  selector: 'ui-input-number',
  imports: [FormsModule, InputNumber, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-input-number.html'
})
export class UiInputNumber extends BaseControl<number> {
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input<number>();
  readonly showButtons = input(false);
  readonly prefix = input<string>();
  readonly suffix = input<string>();
  readonly placeholder = input<string>();

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
