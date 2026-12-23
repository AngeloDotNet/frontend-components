import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Struttura di applicazione a slot: intestazione (`[uiShellHeader]`), barra laterale (`[uiShellSidebar]`)
 * e contenuto (il resto). Menu e voci li fornisce l'app: la libreria non conosce la navigazione.
 * La larghezza della barra laterale si imposta con la variabile CSS `--ui-app-shell-sidebar-width` (default 16rem).
 */
@Component({
  selector: 'ui-app-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-app-shell.html',
  styleUrl: './ui-app-shell.css',
  host: { '[class.ui-app-shell--no-sidebar]': '!showSidebar()' }
})
export class UiAppShell {
  /** Se false, la colonna della barra laterale non viene mostrata. */
  readonly showSidebar = input(true);
}
