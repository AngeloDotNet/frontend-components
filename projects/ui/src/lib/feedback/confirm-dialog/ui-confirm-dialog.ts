import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ConfirmDialog } from 'primeng/confirmdialog';

/**
 * Contenitore del dialog di conferma. Montare una sola volta nel layout dell'app;
 * le richieste si inviano con `ConfirmService.ask()`.
 */
@Component({
  selector: 'ui-confirm-dialog',
  imports: [ConfirmDialog],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-confirm-dialog.html'
})
export class UiConfirmDialog {}
