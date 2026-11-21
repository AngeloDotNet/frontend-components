import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Password } from 'primeng/password';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { toPrimeSize } from '../prime-size';

/** Campo password con pulsante di visualizzazione; indicatore di forza opzionale. */
@Component({
  selector: 'ui-password',
  imports: [FormsModule, Password, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-password.html'
})
export class UiPassword extends BaseControl<string> {
  readonly placeholder = input<string>();
  readonly showStrength = input(false);
  readonly autocomplete = input<string>('current-password');

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
