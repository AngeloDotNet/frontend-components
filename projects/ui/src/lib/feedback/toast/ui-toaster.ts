import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Toast } from 'primeng/toast';

export type UiToasterPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

/**
 * Contenitore delle notifiche. Montare una sola volta nel layout dell'app
 * (es. in `app.html`); le notifiche si inviano con `NotificationService`.
 */
@Component({
  selector: 'ui-toaster',
  imports: [Toast],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-toaster.html'
})
export class UiToaster {
  readonly position = input<UiToasterPosition>('top-right');
}
