import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { MenuItem } from 'primeng/api';
import { Breadcrumb } from 'primeng/breadcrumb';
import { toPrimeMenuItems, UiMenuItem } from '../menu-item';

/**
 * Percorso di navigazione su `p-breadcrumb`.
 * `itemClick` emette la voce della libreria cliccata; la navigazione è nella sua `command` o nell'output.
 */
@Component({
  selector: 'ui-breadcrumb',
  imports: [Breadcrumb],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-breadcrumb.html'
})
export class UiBreadcrumb {
  readonly items = input<UiMenuItem[]>([]);
  readonly home = input<UiMenuItem>();
  readonly itemClick = output<UiMenuItem>();

  private readonly registry = new WeakMap<MenuItem, UiMenuItem>();

  protected readonly primeItems = computed(() => toPrimeMenuItems(this.items(), this.registry));

  protected readonly primeHome = computed(() => {
    const home = this.home();
    return home ? toPrimeMenuItems([home], this.registry)[0] : undefined;
  });

  protected onItemClick(event: { item: MenuItem }): void {
    const source = this.registry.get(event.item);
    if (source) {
      this.itemClick.emit(source);
    }
  }
}
