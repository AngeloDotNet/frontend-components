import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Checkbox } from 'primeng/checkbox';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';

/** Casella booleana. L'etichetta sta accanto alla casella. */
@Component({
  selector: 'ui-checkbox',
  imports: [FormsModule, Checkbox, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-checkbox.html',
  styleUrl: './ui-checkbox.css'
})
export class UiCheckbox extends BaseControl<boolean> {}
