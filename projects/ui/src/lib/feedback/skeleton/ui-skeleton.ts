import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Skeleton } from 'primeng/skeleton';

/** Segnaposto di caricamento: forma rettangolare o circolare. */
@Component({
  selector: 'ui-skeleton',
  imports: [Skeleton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-skeleton.html'
})
export class UiSkeleton {
  readonly shape = input<'rectangle' | 'circle'>('rectangle');
  readonly animation = input<'wave' | 'none'>('wave');
  readonly width = input<string>('100%');
  readonly height = input<string>('1rem');
}
