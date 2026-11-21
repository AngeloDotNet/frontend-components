import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { UiButton } from '../../actions/button/ui-button';
import { UiFieldSchema } from '../form-builder/field-schema';
import { UiFormBuilder } from '../form-builder/ui-form-builder';

/** Risultato della conferma con motivo. */
export interface UiConfirmReasonResult {
  confirmed: boolean;
  reason?: string;
}

/**
 * Contenuto del dialog di conferma con motivo. Non si usa direttamente: lo apre `ConfirmReasonService`.
 * Il risultato torna con il callback `done`, passato da `inputValues` del `DialogService`.
 */
@Component({
  selector: 'ui-confirm-reason-dialog',
  imports: [UiFormBuilder, UiButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-confirm-reason-dialog.html'
})
export class UiConfirmReasonDialog {
  readonly message = input.required<string>();
  readonly reasonLabel = input('Motivo');
  readonly reasonRequired = input(false);
  readonly acceptLabel = input('Conferma');
  readonly rejectLabel = input('Annulla');
  readonly danger = input(false);
  readonly done = input.required<(result: UiConfirmReasonResult) => void>();

  // computed: lo schema deve restare la stessa istanza, altrimenti il builder ricrea il form a ogni ciclo.
  protected readonly fields = computed<UiFieldSchema[]>(() => [
    {
      type: 'textarea',
      key: 'reason',
      label: this.reasonLabel(),
      required: this.reasonRequired(),
      rows: 3
    }
  ]);

  protected accept(value: Record<string, unknown>): void {
    const reason = typeof value['reason'] === 'string' ? value['reason'].trim() : '';
    this.done()({ confirmed: true, reason: reason || undefined });
  }

  protected cancel(): void {
    this.done()({ confirmed: false });
  }
}
