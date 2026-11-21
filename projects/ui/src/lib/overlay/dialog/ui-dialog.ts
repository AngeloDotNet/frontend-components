import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Dialog } from 'primeng/dialog';

/**
 * Finestra di dialogo modale su `p-dialog`. Il contenuto va proiettato con `ng-content`.
 * `visible` è two-way: `[(visible)]="open"`.
 * Per dialog aperti da codice con un risultato, usare `DialogService`.
 */
@Component({
  selector: 'ui-dialog',
  imports: [Dialog],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-dialog.html'
})
export class UiDialog {
  readonly header = input<string>();
  readonly visible = model(false);
  readonly modal = input(true);
  readonly closable = input(true);
  readonly closeOnEscape = input(true);
  readonly dismissableMask = input(false);
  readonly draggable = input(false);
  /** Larghezza CSS, es. `30rem` o `50%`. */
  readonly width = input('30rem');
}
