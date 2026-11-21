import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButton } from 'primeng/radiobutton';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { UiOption } from '../option';

/** Gruppo di pulsanti radio: una sola scelta tra le opzioni. */
@Component({
  selector: 'ui-radio-group',
  imports: [FormsModule, RadioButton, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-radio-group.html',
  styleUrl: './ui-radio-group.css'
})
export class UiRadioGroup extends BaseControl<unknown> {
  readonly options = input<UiOption[]>([]);
}
