import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { afterEach, vi } from 'vitest';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiCellDirective } from './ui-cell.directive';
import { UiTable } from './ui-table';
import { UiColumn, UiLazyLoadEvent } from './ui-table.model';

interface Person {
  id: number;
  name: string;
  age: number;
  active: boolean;
}

const PEOPLE: Person[] = [
  { id: 1, name: 'Carla', age: 34, active: true },
  { id: 2, name: 'Anna', age: 28, active: false },
  { id: 3, name: 'Marco', age: 45, active: true }
];

@Component({
  imports: [UiTable, UiCellDirective],
  template: `
    <ui-table
      [columns]="columns"
      [value]="people()"
      [paginator]="true"
      [rows]="2"
      [selectionMode]="mode()"
      [(selection)]="selected"
      [globalFilter]="filter()"
      [lazy]="lazy()"
      [totalRecords]="total()"
      (lazyLoad)="lazyEvents.push($event)"
    >
      <ng-template uiCell="status" let-row>
        <span class="badge">{{ row.active ? 'Attivo' : 'Inattivo' }}</span>
      </ng-template>
    </ui-table>
  `
})
class HostComponent {
  readonly columns: UiColumn<Person>[] = [
    { id: 'name', header: 'Nome', field: 'name', sortable: true },
    { id: 'age', header: 'Età', field: 'age', sortable: true, align: 'right', format: (v) => `${v} anni` },
    { id: 'status', header: 'Stato' }
  ];
  readonly people = signal<Person[]>(PEOPLE);
  readonly mode = signal<'single' | 'multiple' | null>(null);
  readonly selected = signal<Person | Person[] | null>(null);
  readonly filter = signal<string | undefined>(undefined);
  readonly lazy = signal(false);
  readonly total = signal<number | undefined>(undefined);
  readonly lazyEvents: UiLazyLoadEvent[] = [];
}

describe('UiTable', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const bodyRows = (): HTMLTableRowElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('tbody tr')).filter(
      (tr) => !(tr as HTMLElement).classList.contains('p-datatable-emptymessage')
    ) as HTMLTableRowElement[];
  const headers = (): string[] =>
    Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('thead th')).map((th) => (th.textContent ?? '').trim());

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra le intestazioni delle colonne', () => {
    expect(headers().join('|')).toContain('Nome');
    expect(headers().join('|')).toContain('Età');
    expect(headers().join('|')).toContain('Stato');
  });

  it('applica il formato della colonna', () => {
    expect(bodyRows()[0].textContent).toContain('34 anni');
  });

  it('usa il template personalizzato per la colonna con uiCell', () => {
    expect(fixture.nativeElement.querySelector('.badge')?.textContent?.trim()).toBe('Attivo');
  });

  it('pagina le righe secondo rows', () => {
    // 3 record, 2 per pagina: la prima pagina mostra 2 righe
    expect(bodyRows().length).toBe(2);
  });

  it('ordina per colonna cliccando l intestazione', async () => {
    const nameHeader = fixture.nativeElement.querySelector('th span[ng-reflect-p-sortable-column], thead th span') as HTMLElement;
    nameHeader.click();
    await settle(fixture);
    expect(bodyRows()[0].textContent).toContain('Anna');
  });

  it('ordinare non modifica l array posseduto dall app', async () => {
    const before = host.people().map((p) => p.name).join(',');
    const nameHeader = fixture.nativeElement.querySelector('thead th span') as HTMLElement;
    nameHeader.click();
    await settle(fixture);
    expect(host.people().map((p) => p.name).join(',')).toBe(before);
  });

  it('cambia pagina cliccando il secondo numero', async () => {
    const pages = fixture.nativeElement.querySelectorAll('.p-paginator-page');
    (pages[1] as HTMLButtonElement).click();
    await settle(fixture);
    expect(bodyRows().length).toBe(1);
    expect(bodyRows()[0].textContent).toContain('Marco');
  });

  it('applica il filtro globale (con il debounce di PrimeNG, 300 ms)', async () => {
    host.filter.set('Ann');
    await settle(fixture);
    await new Promise((resolve) => setTimeout(resolve, 350));
    await settle(fixture);
    expect(bodyRows().length).toBe(1);
    expect(bodyRows()[0].textContent).toContain('Anna');
  });

  it('seleziona una riga singola e aggiorna il model selection', async () => {
    host.mode.set('single');
    await settle(fixture);
    bodyRows()[0].click();
    await settle(fixture);
    expect((host.selected() as Person).name).toBe('Carla');
  });

  it('in modalità lazy emette lazyLoad con first e rows alla cambio pagina', async () => {
    host.lazy.set(true);
    host.total.set(3);
    await settle(fixture);
    const pages = fixture.nativeElement.querySelectorAll('.p-paginator-page');
    (pages[1] as HTMLButtonElement).click();
    await settle(fixture);
    const last = host.lazyEvents[host.lazyEvents.length - 1];
    expect(last.first).toBe(2);
    expect(last.rows).toBe(2);
  });

  it('mostra il messaggio di tabella vuota', async () => {
    host.people.set([]);
    await settle(fixture);
    expect(fixture.nativeElement.textContent).toContain('Nessun dato disponibile');
  });

  describe('exportCsv', () => {
    let blobs: Blob[];

    const table = (): UiTable<Person> =>
      fixture.debugElement.query(By.directive(UiTable)).componentInstance;

    /** Cattura il Blob passato a createObjectURL e restituisce il testo CSV. */
    const exportText = async (): Promise<string> => {
      blobs = [];
      const spy = vi.spyOn(URL, 'createObjectURL').mockImplementation((b: Blob | MediaSource) => {
        blobs.push(b as Blob);
        return 'blob:test';
      });
      vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
      vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
      table().exportCsv('persone.csv');
      spy.mockRestore();
      return blobs[0].text();
    };

    afterEach(() => vi.restoreAllMocks());

    it('esporta tutte le righe filtrate e ordinate in modalità client, con il formato della colonna', async () => {
      host.filter.set('Ann');
      await settle(fixture);
      await new Promise((resolve) => setTimeout(resolve, 350));
      await settle(fixture);
      const text = await exportText();
      // la colonna "Stato" è solo template: non ha un valore testuale, quindi non viene esportata
      expect(text).toBe('Nome;Età\r\nAnna;28 anni');
      // Blob.text() scarta il BOM: lo verifico sui byte (EF BB BF)
      const bytes = new Uint8Array(await blobs[0].arrayBuffer());
      expect(Array.from(bytes.slice(0, 3))).toEqual([0xef, 0xbb, 0xbf]);
    });

    it('in modalità lazy esporta solo le righe ricevute in value', async () => {
      host.lazy.set(true);
      host.total.set(10);
      await settle(fixture);
      const text = await exportText();
      // value contiene tutti e 3 i record: la pagina è decisa dall'app, non dalla tabella
      expect(text.split('\r\n').length).toBe(4);
    });
  });
});
