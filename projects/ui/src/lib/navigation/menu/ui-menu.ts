import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Menu } from 'primeng/menu';
import { toPrimeMenuItems, UiMenuItem } from '../menu-item';

/**
 * Menu verticale inline su `p-menu`. Le voci con `command` eseguono la callback dell'app.
 */
@Component({
  selector: 'ui-menu',
  imports: [Menu],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-menu.html'
})
export class UiMenu {
  readonly items = input<UiMenuItem[]>([]);
  readonly ariaLabel = input<string>();

  protected readonly primeItems = computed(() => toPrimeMenuItems(this.items()));
}
