import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconField } from 'primeng/iconfield';
import { SearchIcon } from 'primeng/icons/search';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { BaseControl } from '../base-control';
import { toPrimeSize } from '../prime-size';
import { UiFormField } from '../form-field/ui-form-field';

export type UiInputTextType = 'text' | 'email' | 'url' | 'tel' | 'password' | 'search';

/** Campo di testo su riga singola. */
@Component({
  selector: 'ui-input-text',
  imports: [NgTemplateOutlet, IconField, InputIcon, InputText, SearchIcon, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-input-text.html'
})
export class UiInputText extends BaseControl<string> {
  readonly type = input<UiInputTextType>('text');
  readonly placeholder = input<string>();
  readonly autocomplete = input<string>();

  /**
   * Mostra la lente a sinistra del campo.
   * @internal Usato da `ui-search-bar`: non fa parte dell'API pubblica.
   */
  readonly searchIcon = input(false);

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
