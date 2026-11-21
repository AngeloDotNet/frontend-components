import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Textarea } from 'primeng/textarea';
import { BaseControl } from '../base-control';
import { toPrimeSize } from '../prime-size';
import { UiFormField } from '../form-field/ui-form-field';

/** Area di testo multi-riga. */
@Component({
  selector: 'ui-textarea',
  imports: [Textarea, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-textarea.html'
})
export class UiTextarea extends BaseControl<string> {
  readonly placeholder = input<string>();
  readonly rows = input<number>(3);
  readonly autoResize = input(false);

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
