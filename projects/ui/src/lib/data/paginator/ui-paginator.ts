import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Paginator, PaginatorState } from 'primeng/paginator';

/** Stato della paginazione emesso al cambio pagina o di righe per pagina. */
export interface UiPageChange {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

/** Paginatore autonomo (usato anche dalle viste dati). */
@Component({
  selector: 'ui-paginator',
  imports: [Paginator],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-paginator.html'
})
export class UiPaginator {
  /** Indice del primo record della pagina corrente (0-based). */
  readonly first = input(0);
  readonly rows = input(10);
  readonly totalRecords = input(0);
  readonly rowsPerPageOptions = input<number[]>([10, 20, 50]);
  readonly showCurrentPageReport = input(false);
  readonly currentPageReportTemplate = input('{first} - {last} di {totalRecords}');

  /** Emesso quando cambia pagina o il numero di righe per pagina. */
  readonly pageChange = output<UiPageChange>();

  protected onPage(state: PaginatorState): void {
    this.pageChange.emit({
      first: state.first ?? 0,
      rows: state.rows ?? this.rows(),
      page: state.page ?? 0,
      pageCount: state.pageCount ?? 0
    });
  }
}
