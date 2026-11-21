import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProgressBar } from 'primeng/progressbar';

/** Barra di avanzamento: determinata (valore 0-100) o indeterminata. */
@Component({
  selector: 'ui-progress-bar',
  imports: [ProgressBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-progress-bar.html'
})
export class UiProgressBar {
  /** Valore da 0 a 100. Ignorato in modalità indeterminata. */
  readonly value = input<number>();
  readonly showValue = input(true);
  readonly mode = input<'determinate' | 'indeterminate'>('determinate');
}
