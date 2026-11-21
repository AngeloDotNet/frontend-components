import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  inject,
  input,
  model,
  output,
  viewChild
} from '@angular/core';
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate } from 'primeng/api';
import { Table, TableModule } from 'primeng/table';
import { UiButton } from '../../actions/button/ui-button';
import type { UiControlSize } from '../../form/base-control';
import { toPrimeSize } from '../../form/prime-size';
import { UiCellDirective } from './ui-cell.directive';
import { toCsv } from './ui-table-csv';
import { UiColumn, UiLazyLoadEvent, UiSelectionMode } from './ui-table.model';

/**
 * Tabella dati a colonne dichiarative.
 * Client: ordinamento e paginazione locali. Lazy: emette `lazyLoad` e l'app fornisce i dati.
 * PrimeNG 21 espone questi componenti come NgModule (`TableModule`), non standalone.
 */
@Component({
  selector: 'ui-table',
  imports: [NgTemplateOutlet, TableModule, PrimeTemplate, UiButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-table.html'
})
export class UiTable<T = unknown> {
  readonly columns = input<UiColumn<T>[]>([]);
  readonly value = input<T[]>([]);
  readonly paginator = input(false);
  readonly rows = input(10);
  readonly rowsPerPageOptions = input<number[]>([10, 20, 50]);
  /** Obbligatorio in modalità lazy: numero totale di record lato server. */
  readonly totalRecords = input<number>();
  readonly lazy = input(false);
  readonly loading = input(false);
  readonly selectionMode = input<UiSelectionMode | null>(null);
  /** Righe selezionate (two-way). In `single` è un elemento, in `multiple` un array. */
  readonly selection = model<T | T[] | null>(null);
  /** Testo del filtro globale applicato alle colonne con `field`. */
  readonly globalFilter = input<string>();
  readonly dataKey = input<string>();
  readonly emptyMessage = input('Nessun dato disponibile');
  readonly stripedRows = input(false);
  readonly showGridlines = input(false);
  readonly size = input<UiControlSize>('md');
  /** Mostra il pulsante di export CSV sopra la tabella. */
  readonly exportable = input(false);

  /** Richiesta di dati in modalità lazy. */
  readonly lazyLoad = output<UiLazyLoadEvent>();

  protected readonly table = viewChild.required(Table);
  private readonly document = inject(DOCUMENT);
  protected readonly cellTemplates = contentChildren(UiCellDirective);

  /**
   * Copia dei dati passata a PrimeNG: `p-table` ordina il `value` in place,
   * e così non modifica l'array posseduto dall'app.
   */
  protected readonly rowsData = computed(() => [...this.value()]);

  protected readonly templateById = computed(
    () => new Map(this.cellTemplates().map((c) => [c.uiCell(), c.template] as const))
  );
  protected readonly globalFilterFields = computed(() =>
    this.columns()
      .map((c) => c.field)
      .filter((f): f is string => !!f)
  );
  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
  protected readonly totalCount = computed(() => this.totalRecords() ?? this.value().length);

  constructor() {
    // Il filtro globale è locale: in modalità lazy lo gestisce il server tramite lazyLoad.
    effect(() => {
      const text = this.globalFilter() ?? '';
      if (!this.lazy()) {
        this.table().filterGlobal(text, 'contains');
      }
    });
  }

  /** Testo da mostrare nella cella, applicando `format` se presente. */
  protected display(col: UiColumn<T>, row: T): string {
    const raw = col.field ? (row as Record<string, unknown>)[col.field] : undefined;
    if (col.format) {
      return col.format(raw, row);
    }
    return raw == null ? '' : String(raw);
  }

  protected alignClass(col: UiColumn<T>): string {
    return col.align ? `ui-table__cell--${col.align}` : '';
  }

  /**
   * Scarica un CSV delle righe.
   * Client: tutte le righe filtrate e ordinate. Lazy: solo le righe ricevute in `value` (pagina corrente).
   */
  exportCsv(filename = 'export.csv'): void {
    const rows = this.lazy()
      ? this.value()
      : ((this.table().filteredValue ?? this.table().value) as T[]);
    const csv = toCsv(this.columns(), rows, (col, row) => this.display(col, row));
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = this.document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  /** Converte l'evento lazy di PrimeNG nel modello della libreria. */
  protected onLazy(e: {
    first?: number | null;
    rows?: number | null;
    sortField?: unknown;
    sortOrder?: number | null;
    globalFilter?: unknown;
  }): void {
    this.lazyLoad.emit({
      first: e.first ?? 0,
      rows: e.rows ?? this.rows(),
      sortField: typeof e.sortField === 'string' ? e.sortField : null,
      sortOrder: e.sortOrder ?? null,
      globalFilter: typeof e.globalFilter === 'string' ? e.globalFilter : null
    });
  }
}
