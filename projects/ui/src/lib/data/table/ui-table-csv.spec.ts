import { toCsv } from './ui-table-csv';
import { UiColumn } from './ui-table.model';

interface Item {
  name: string;
  price: number;
}

const display = (col: UiColumn<Item>, row: Item): string => {
  const raw = col.field ? (row as unknown as Record<string, unknown>)[col.field] : undefined;
  return col.format ? col.format(raw, row) : raw == null ? '' : String(raw);
};

describe('toCsv', () => {
  const columns: UiColumn<Item>[] = [
    { id: 'name', header: 'Nome', field: 'name' },
    { id: 'price', header: 'Prezzo', field: 'price', format: (v) => `${v} €` }
  ];

  it('scrive intestazione e righe con separatore ; e BOM UTF-8', () => {
    const csv = toCsv(columns, [{ name: 'Penna', price: 2 }], display);
    expect(csv).toBe('﻿Nome;Prezzo\r\nPenna;2 €');
  });

  it('esporta solo colonne con field o format', () => {
    const cols: UiColumn<Item>[] = [...columns, { id: 'tpl', header: 'Solo template' }];
    const csv = toCsv(cols, [{ name: 'Penna', price: 2 }], display);
    expect(csv.split('\r\n')[0]).toBe('﻿Nome;Prezzo');
  });

  it('quota i campi che contengono ;, virgolette o a capo, raddoppiando le virgolette', () => {
    const csv = toCsv(columns, [{ name: 'Lama "pro"; set\ndue', price: 9 }], display);
    expect(csv.split('\r\n')[1]).toBe('"Lama ""pro""; set\ndue";9 €');
  });

  it('restituisce solo l intestazione se non ci sono righe', () => {
    expect(toCsv(columns, [], display)).toBe('﻿Nome;Prezzo');
  });

  it('lascia vuoto il valore null o undefined', () => {
    const csv = toCsv(
      [{ id: 'name', header: 'Nome', field: 'name' }],
      [{ name: undefined as unknown as string, price: 0 }],
      display
    );
    expect(csv.split('\r\n')[1]).toBe('');
  });
});
