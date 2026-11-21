import type { MenuItem } from 'primeng/api';

/**
 * Voce di menu della libreria. La navigazione è `command` dell'app: la libreria non dipende dal router.
 * Comportamento di `p-menu`: una voce top-level con `items` è un gruppo (etichetta), le voci figlie sono cliccabili.
 */
export interface UiMenuItem {
  label?: string;
  icon?: string;
  disabled?: boolean;
  separator?: boolean;
  items?: UiMenuItem[];
  command?: () => void;
}

/**
 * Converte le voci della libreria in voci PrimeNG.
 * `registry` ricorda quale voce PrimeNG corrisponde a quale voce della libreria (usato dagli output).
 */
export function toPrimeMenuItems(
  items: UiMenuItem[],
  registry = new WeakMap<MenuItem, UiMenuItem>()
): MenuItem[] {
  return items.map((item) => {
    const prime: MenuItem = {
      label: item.label,
      icon: item.icon,
      disabled: item.disabled,
      separator: item.separator,
      items: item.items ? toPrimeMenuItems(item.items, registry) : undefined,
      command: () => item.command?.()
    };
    registry.set(prime, item);
    return prime;
  });
}
