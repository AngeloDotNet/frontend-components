import { ChangeDetectionStrategy, Component, contentChild, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DataView } from 'primeng/dataview';
import { UiItemDirective } from './ui-item.directive';

/** Richiesta di dati in modalità lazy per la vista dati. */
export interface UiDataViewLazyEvent {
  first: number;
  rows: number;
  sortField: string | null;
  sortOrder: number | null;
}

/**
 * Vista dati in lista o griglia. Ogni elemento si personalizza con `<ng-template uiItem>`;
 * senza template mostra il campo `labelField`.
 */
@Component({
  selector: 'ui-data-view',
  imports: [NgTemplateOutlet, DataView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-data-view.html'
})
export class UiDataView<T = unknown> {
  readonly value = input<T[]>([]);
  readonly layout = input<'list' | 'grid'>('list');
  readonly paginator = input(false);
  readonly rows = input(10);
  readonly totalRecords = input<number>();
  readonly lazy = input(false);
  readonly loading = input(false);
  readonly emptyMessage = input('Nessun elemento disponibile');
  /** Campo dell'elemento da mostrare quando non c'è un template `uiItem`. */
  readonly labelField = input<string>('name');

  /** Richiesta di dati in modalità lazy. */
  readonly lazyLoad = output<UiDataViewLazyEvent>();

  protected readonly itemTemplate = contentChild(UiItemDirective);

  protected labelOf(item: T): string {
    const raw = (item as Record<string, unknown>)[this.labelField()];
    return raw == null ? '' : String(raw);
  }

  protected onLazy(e: { first?: number | null; rows?: number | null; sortField?: unknown; sortOrder?: number | null }): void {
    this.lazyLoad.emit({
      first: e.first ?? 0,
      rows: e.rows ?? this.rows(),
      sortField: typeof e.sortField === 'string' ? e.sortField : null,
      sortOrder: e.sortOrder ?? null
    });
  }
}
