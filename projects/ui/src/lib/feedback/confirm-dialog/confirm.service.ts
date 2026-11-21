import { inject, Injectable } from '@angular/core';
import { ConfirmationService } from 'primeng/api';

export interface UiConfirmOptions {
  /** Testo della domanda. */
  message: string;
  /** Titolo del dialog. Default: "Conferma". */
  header?: string;
  /** Etichetta del pulsante di conferma. Default: "Sì". */
  acceptLabel?: string;
  /** Etichetta del pulsante di annullamento. Default: "No". */
  rejectLabel?: string;
  /** Se true, il pulsante di conferma è di tipo distruttivo (es. elimina). */
  danger?: boolean;
}

/**
 * Richiesta di conferma tipizzata. `ask()` risolve `true` se l'utente conferma,
 * `false` altrimenti (incluso chiusura con X o Esc).
 * Richiede che `<ui-confirm-dialog />` sia presente una volta nell'app.
 */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly confirmation = inject(ConfirmationService);

  ask(options: UiConfirmOptions): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.confirmation.confirm({
        message: options.message,
        header: options.header ?? 'Conferma',
        acceptLabel: options.acceptLabel ?? 'Sì',
        rejectLabel: options.rejectLabel ?? 'No',
        acceptButtonProps: { severity: options.danger ? 'danger' : 'primary' },
        rejectButtonProps: { severity: 'secondary', outlined: true },
        accept: () => resolve(true),
        reject: () => resolve(false)
      });
    });
  }
}
