import type { ValidatorFn } from '@angular/forms';
import type { UiOption } from '../../form/option';
import type { UiInputTextType } from '../../form/input-text/ui-input-text';

/** Proprietà comuni a tutti i campi dello schema. */
export interface UiFieldBase {
  /** Chiave del controllo nel valore del form. Deve essere unica nello schema. */
  key: string;
  label?: string;
  hint?: string;
  /** Aggiunge `Validators.required` (per checkbox e toggle: deve essere `true`). */
  required?: boolean;
  disabled?: boolean;
  /** Valore iniziale. Anche il valore di `reset()`. */
  initial?: unknown;
  /** Validatori Angular aggiuntivi. */
  validators?: ValidatorFn[];
}

export interface UiTextField extends UiFieldBase {
  type: 'text';
  inputType?: UiInputTextType;
  placeholder?: string;
  autocomplete?: string;
}

export interface UiTextareaField extends UiFieldBase {
  type: 'textarea';
  placeholder?: string;
  rows?: number;
}

export interface UiNumberField extends UiFieldBase {
  type: 'number';
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}

export interface UiPasswordField extends UiFieldBase {
  type: 'password';
  placeholder?: string;
  showStrength?: boolean;
}

export interface UiCheckboxField extends UiFieldBase {
  type: 'checkbox';
}

export interface UiToggleField extends UiFieldBase {
  type: 'toggle';
}

export interface UiSelectField extends UiFieldBase {
  type: 'select';
  options: UiOption[];
  placeholder?: string;
  showClear?: boolean;
}

export interface UiRadioField extends UiFieldBase {
  type: 'radio';
  options: UiOption[];
}

export interface UiMultiSelectField extends UiFieldBase {
  type: 'multiselect';
  options: UiOption[];
  placeholder?: string;
}

export interface UiDatePickerField extends UiFieldBase {
  type: 'datepicker';
  dateFormat?: string;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
}

/** Schema di un campo. Il discriminante è `type`. */
export type UiFieldSchema =
  | UiTextField
  | UiTextareaField
  | UiNumberField
  | UiPasswordField
  | UiCheckboxField
  | UiToggleField
  | UiSelectField
  | UiRadioField
  | UiMultiSelectField
  | UiDatePickerField;
