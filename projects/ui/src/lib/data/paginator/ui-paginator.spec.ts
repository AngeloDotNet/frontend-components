import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiPaginator, UiPageChange } from './ui-paginator';

describe('UiPaginator', () => {
  let fixture: ComponentFixture<UiPaginator>;
  let emitted: UiPageChange[];

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [UiPaginator], providers: [provideUi()] });
    fixture = TestBed.createComponent(UiPaginator);
    fixture.componentRef.setInput('totalRecords', 45);
    fixture.componentRef.setInput('rows', 10);
    emitted = [];
    fixture.componentInstance.pageChange.subscribe((e) => emitted.push(e));
    await settle(fixture);
  });

  it('mostra il numero di pagine calcolato dal totale e dalle righe', () => {
    // 45 record, 10 per pagina => 5 pagine
    const pageButtons = fixture.nativeElement.querySelectorAll('.p-paginator-page');
    expect(pageButtons.length).toBe(5);
  });

  it('emette pageChange con first e page quando si cambia pagina', async () => {
    const second = fixture.nativeElement.querySelectorAll('.p-paginator-page')[1] as HTMLButtonElement;
    second.click();
    await settle(fixture);
    expect(emitted.length).toBe(1);
    expect(emitted[0].first).toBe(10);
    expect(emitted[0].page).toBe(1);
    expect(emitted[0].pageCount).toBe(5);
  });
});
