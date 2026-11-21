import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';
import { toPrimeSize } from '../prime-size';

/** Interruttore booleano. L'etichetta sta accanto all'interruttore. */
@Component({
  selector: 'ui-toggle-switch',
  imports: [FormsModule, ToggleSwitch, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-toggle-switch.html',
  styleUrl: './ui-toggle-switch.css'
})
export class UiToggleSwitch extends BaseControl<boolean> {
  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
