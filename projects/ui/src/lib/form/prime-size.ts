import type { UiControlSize } from './base-control';

/** Traduce la dimensione semantica della libreria nel valore `size` di PrimeNG. */
export function toPrimeSize(size: UiControlSize): 'small' | 'large' | undefined {
  switch (size) {
    case 'sm':
      return 'small';
    case 'lg':
      return 'large';
    default:
      return undefined;
  }
}
