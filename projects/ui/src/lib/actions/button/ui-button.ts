import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import type { ButtonSeverity } from 'primeng/types/button';

/** Varianti del pulsante PrimeNG (il tipo `ButtonVariant` non è più esportato da PrimeNG 21). */
type PrimeButtonVariant = 'outlined' | 'text' | 'link';

/** Varianti semantiche esposte dalla libreria (mai i valori di PrimeNG). */
export type UiButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type UiButtonSize = 'sm' | 'md' | 'lg';
export type UiButtonIconPosition = 'left' | 'right';

const SEVERITY: Record<UiButtonVariant, ButtonSeverity> = {
  primary: 'primary',
  secondary: 'secondary',
  danger: 'danger',
  ghost: 'secondary'
};

const PRIME_VARIANT: Partial<Record<UiButtonVariant, PrimeButtonVariant>> = {
  ghost: 'text'
};

const PRIME_SIZE: Record<UiButtonSize, 'small' | 'large' | undefined> = {
  sm: 'small',
  md: undefined,
  lg: 'large'
};

/**
 * Pulsante astratto su `p-button`. L'app usa solo gli input semantici qui sotto.
 */
@Component({
  selector: 'ui-button',
  imports: [ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-button.html'
})
export class UiButton {
  readonly label = input<string>();
  readonly icon = input<string>();
  readonly iconPos = input<UiButtonIconPosition>('left');
  readonly variant = input<UiButtonVariant>('primary');
  readonly size = input<UiButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly loading = input(false);
  readonly disabled = input(false);
  readonly fluid = input(false);

  /** Emesso al click quando il pulsante non è disabilitato né in caricamento. */
  readonly pressed = output<MouseEvent>();

  protected readonly severity = computed(() => SEVERITY[this.variant()]);
  protected readonly primeVariant = computed(() => PRIME_VARIANT[this.variant()]);
  protected readonly primeSize = computed(() => PRIME_SIZE[this.size()]);
}
