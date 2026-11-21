import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FileUpload } from 'primeng/fileupload';
import { BaseControl } from '../base-control';
import { UiFormField } from '../form-field/ui-form-field';

/**
 * Selezione di file. Il valore è l'elenco dei `File` scelti.
 * La libreria NON carica i file: l'app li legge dal valore del form e decide cosa farne.
 * `p-fileupload` non è un ControlValueAccessor, quindi non si usa ngModel.
 */
@Component({
  selector: 'ui-file-upload',
  imports: [FileUpload, UiFormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-file-upload.html'
})
export class UiFileUpload extends BaseControl<File[]> {
  readonly accept = input<string>();
  readonly multiple = input(false);
  readonly maxFileSize = input<number>();
  readonly fileLimit = input<number>();
  readonly chooseLabel = input<string>('Scegli file');

  /** Sostituisce la selezione corrente. Chiamato dal template su `onSelect`. */
  selectFiles(files: File[]): void {
    this.emitChange([...files]);
    this.markTouched();
  }

  /** Rimuove un file dalla selezione corrente. */
  removeFile(file: File): void {
    const current = this.value() ?? [];
    this.emitChange(current.filter((f) => f !== file));
  }
}
