import { inject, Injectable } from '@angular/core';
import { DialogService } from '../../overlay/dialog/dialog.service';
import { UiConfirmReasonDialog, UiConfirmReasonResult } from './ui-confirm-reason-dialog';

export interface UiConfirmReasonOptions {
  /** Testo della domanda. */
  message: string;
  /** Titolo del dialog. Default: "Conferma". */
  header?: string;
  /** Etichetta del pulsante di conferma. Default: "Conferma". */
  acceptLabel?: string;
  /** Etichetta del pulsante di annullamento. Default: "Annulla". */
  rejectLabel?: string;
  /** Pulsante di conferma distruttivo. */
  danger?: boolean;
  /** Etichetta del campo motivo. Default: "Motivo". */
  reasonLabel?: string;
  /** Se true, il motivo è obbligatorio per confermare. */
  reasonRequired?: boolean;
}

/**
 * Conferma con un campo di testo "motivo" (es. motivo dell'eliminazione).
 * `ask()` risolve `{ confirmed: true, reason }` alla conferma, `{ confirmed: false }` altrimenti
 * (annulla, X, Esc). Il motivo è `undefined` se vuoto e facoltativo.
 * Non richiede un contenitore montato nell'app: il dialog è aperto da `DialogService`.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmReasonService {
  private readonly dialogs = inject(DialogService);

  ask(options: UiConfirmReasonOptions): Promise<UiConfirmReasonResult> {
    const ref = this.dialogs.open<UiConfirmReasonDialog, UiConfirmReasonResult>(UiConfirmReasonDialog, {
      header: options.header ?? 'Conferma',
      width: '28rem',
      inputValues: {
        message: options.message,
        acceptLabel: options.acceptLabel ?? 'Conferma',
        rejectLabel: options.rejectLabel ?? 'Annulla',
        danger: options.danger ?? false,
        reasonLabel: options.reasonLabel ?? 'Motivo',
        reasonRequired: options.reasonRequired ?? false,
        done: (result: UiConfirmReasonResult) => ref.close(result)
      }
    });
    return ref.result.then((result) => result ?? { confirmed: false });
  }
}
