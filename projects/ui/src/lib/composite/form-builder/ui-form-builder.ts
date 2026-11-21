import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { UiCheckbox } from '../../form/checkbox/ui-checkbox';
import { UiDatePicker } from '../../form/datepicker/ui-datepicker';
import { UiInputNumber } from '../../form/input-number/ui-input-number';
import { UiInputText } from '../../form/input-text/ui-input-text';
import { UiMultiSelect } from '../../form/multi-select/ui-multi-select';
import { UiPassword } from '../../form/password/ui-password';
import { UiRadioGroup } from '../../form/radio-group/ui-radio-group';
import { UiSelect } from '../../form/select/ui-select';
import { UiTextarea } from '../../form/textarea/ui-textarea';
import { UiToggleSwitch } from '../../form/toggle-switch/ui-toggle-switch';
import { UiFieldSchema } from './field-schema';

/** Crea il FormGroup dallo schema: valori iniziali, validatori e stato disabilitato. */
export function createForm(fields: UiFieldSchema[]): FormGroup {
  const controls: Record<string, FormControl> = {};
  for (const field of fields) {
    const validators: ValidatorFn[] = [...(field.validators ?? [])];
    if (field.required) {
      validators.push(field.type === 'checkbox' || field.type === 'toggle' ? Validators.requiredTrue : Validators.required);
    }
    const initial = field.initial ?? defaultValue(field.type);
    controls[field.key] = new FormControl({ value: initial, disabled: !!field.disabled }, validators);
  }
  return new FormGroup(controls);
}

function defaultValue(type: UiFieldSchema['type']): unknown {
  if (type === 'checkbox' || type === 'toggle') return false;
  if (type === 'multiselect') return [];
  return null;
}

/**
 * Form generato da uno schema tipizzato. Il builder possiede il `FormGroup`:
 * l'app legge `form()` per lo stato e ascolta `submitted` con il valore se il form è valido.
 * Il contenuto proiettato (`ng-content`, es. i pulsanti) finisce dentro il `<form>`.
 * Cambiare `fields` ricrea il form e azzera i valori.
 */
@Component({
  selector: 'ui-form-builder',
  imports: [
    ReactiveFormsModule,
    UiInputText,
    UiTextarea,
    UiInputNumber,
    UiPassword,
    UiCheckbox,
    UiToggleSwitch,
    UiSelect,
    UiRadioGroup,
    UiMultiSelect,
    UiDatePicker
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-form-builder.html',
  styleUrl: './ui-form-builder.css'
})
export class UiFormBuilder {
  readonly fields = input<UiFieldSchema[]>([]);
  /** Emesso al submit con il valore del form, solo se valido. */
  readonly submitted = output<Record<string, unknown>>();

  /** Form corrente (sola lettura). Ricreato quando cambia `fields`. */
  readonly form = computed(() => createForm(this.fields()));

  submit(): void {
    const form = this.form();
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }
    this.submitted.emit(form.getRawValue() as Record<string, unknown>);
  }

  reset(): void {
    this.form().reset();
  }
}
