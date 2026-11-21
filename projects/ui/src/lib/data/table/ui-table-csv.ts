import type { UiColumn } from './ui-table.model';

const SEPARATOR = ';';
const BOM = '﻿';

/** Escape di un campo CSV: quotato se contiene separatore, virgolette o a capo. */
function escapeField(value: string): string {
  if (/[;"\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/**
 * Converte righe in CSV (separatore `;`, UTF-8 con BOM per l'apertura corretta in Excel italiano).
 * Esporta solo le colonne con `field` o `format`: le colonne solo-template non hanno un valore testuale.
 * Ogni valore è lo stesso testo mostrato in tabella (`display`).
 */
export function toCsv<T>(
  columns: UiColumn<T>[],
  rows: T[],
  display: (col: UiColumn<T>, row: T) => string
): string {
  const exportable = columns.filter((c) => c.field || c.format);
  const header = exportable.map((c) => escapeField(c.header)).join(SEPARATOR);
  const body = rows.map((row) =>
    exportable.map((c) => escapeField(display(c, row))).join(SEPARATOR)
  );
  return BOM + [header, ...body].join('\r\n');
}
