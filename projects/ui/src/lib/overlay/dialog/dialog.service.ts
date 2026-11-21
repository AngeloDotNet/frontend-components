import { inject, Injectable, Type } from '@angular/core';
import { DialogService as PrimeDialogService, DynamicDialogRef } from 'primeng/dynamicdialog';

export interface UiOpenDialogOptions {
  /** Titolo del dialog. */
  header?: string;
  /** Larghezza CSS, es. `30rem`. Default: `30rem`. */
  width?: string;
  /** Valori passati come input del componente aperto (chiave = nome dell'input). */
  inputValues?: Record<string, unknown>;
  /** Chiusura con Esc. Default: true. */
  closeOnEscape?: boolean;
  /** Chiusura cliccando fuori dal dialog. Default: false. */
  dismissableMask?: boolean;
}

/** Riferimento a un dialog aperto con `DialogService.open()`. */
export interface UiDialogRef<R = unknown> {
  /** Risolve con il valore passato a `close()`, oppure `undefined` se chiuso con X, Esc o senza valore. */
  readonly result: Promise<R | undefined>;
  /** Chiude il dialog e risolve `result` con `value`. */
  close(value?: R): void;
}

/**
 * Apre un componente in un dialog modale e restituisce il suo risultato come Promise.
 * Non richiede un contenitore montato nell'app: PrimeNG crea il dialog nel body.
 * Il componente aperto riceve i dati come input (`inputValues`); per chiudersi, l'app
 * usa il `UiDialogRef` restituito, oppure un callback passato in `inputValues`.
 */
@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly dialogs = inject(PrimeDialogService);

  open<C, R = unknown>(component: Type<C>, options: UiOpenDialogOptions = {}): UiDialogRef<R> {
    const ref: DynamicDialogRef | null = this.dialogs.open(component, {
      header: options.header,
      width: options.width ?? '30rem',
      inputValues: options.inputValues,
      closeOnEscape: options.closeOnEscape ?? true,
      dismissableMask: options.dismissableMask ?? false
    });

    const result = new Promise<R | undefined>((resolve) => {
      if (!ref) {
        resolve(undefined);
        return;
      }
      ref.onClose.subscribe((value: R | undefined) => resolve(value));
    });

    return {
      result,
      close: (value?: R) => ref?.close(value)
    };
  }
}
