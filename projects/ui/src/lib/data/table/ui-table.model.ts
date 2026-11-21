/** Allineamento del contenuto di una colonna. */
export type UiColumnAlign = 'left' | 'center' | 'right';

/** Modalità di selezione righe. */
export type UiSelectionMode = 'single' | 'multiple';

/**
 * Definizione dichiarativa di una colonna.
 * - `field` è la chiave della riga da mostrare. Senza `field` la colonna usa solo un template (`uiCell`).
 * - `format` trasforma il valore prima della visualizzazione.
 */
export interface UiColumn<T = unknown> {
  id: string;
  header: string;
  field?: string;
  sortable?: boolean;
  width?: string;
  align?: UiColumnAlign;
  format?: (value: unknown, row: T) => string;
}

/** Richiesta di dati emessa in modalità lazy (paginazione, ordinamento, filtro globale). */
export interface UiLazyLoadEvent {
  first: number;
  rows: number;
  sortField: string | null;
  sortOrder: number | null;
  globalFilter: string | null;
}
