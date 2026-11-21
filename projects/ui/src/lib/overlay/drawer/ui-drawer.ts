import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Drawer } from 'primeng/drawer';

export type UiDrawerPosition = 'left' | 'right' | 'top' | 'bottom' | 'full';

/**
 * Pannello laterale scorrevole su `p-drawer`. Il contenuto va proiettato con `ng-content`.
 * `visible` è two-way: `[(visible)]="open"`.
 */
@Component({
  selector: 'ui-drawer',
  imports: [Drawer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-drawer.html'
})
export class UiDrawer {
  readonly header = input<string>();
  readonly visible = model(false);
  readonly position = input<UiDrawerPosition>('right');
  readonly modal = input(true);
  readonly closeOnEscape = input(true);
  readonly showCloseIcon = input(true);
}
