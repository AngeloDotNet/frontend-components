import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { InputText } from 'primeng/inputtext';
import { BaseControl } from '../base-control';
import { toPrimeSize } from '../prime-size';
import { UiFormField } from '../form-field/ui-form-field';

export type UiInputTextType = 'text' | 'email' | 'url' | 'tel' | 'password';

/** Campo di testo su riga singola. */
@Component({
  selector: 'ui-input-text',
  imports: [InputText, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-input-text.html'
})
export class UiInputText extends BaseControl<string> {
  readonly type = input<UiInputTextType>('text');
  readonly placeholder = input<string>();
  readonly autocomplete = input<string>();

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
