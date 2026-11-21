import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiDialog } from './ui-dialog';

@Component({
  imports: [UiDialog],
  template: `
    <ui-dialog header="Titolo" [(visible)]="open" [closeOnEscape]="esc()">
      <p class="contenuto">Corpo del dialog</p>
    </ui-dialog>
  `
})
class HostComponent {
  readonly open = signal(false);
  readonly esc = signal(true);
}

describe('UiDialog', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  afterEach(() => fixture.destroy());

  it('non mostra il contenuto quando visible è false', () => {
    expect(fixture.nativeElement.querySelector('.p-dialog')).toBeNull();
  });

  it('mostra header e contenuto quando visible diventa true', async () => {
    host.open.set(true);
    await settle(fixture);
    const dialog = fixture.nativeElement.ownerDocument.querySelector('.p-dialog') as HTMLElement;
    expect(dialog).not.toBeNull();
    expect(dialog.textContent).toContain('Titolo');
    expect(dialog.querySelector('.contenuto')?.textContent).toContain('Corpo del dialog');
  });

  it('chiude con il pulsante di chiusura e aggiorna il model visible', async () => {
    host.open.set(true);
    await settle(fixture);
    const close = fixture.nativeElement.ownerDocument.querySelector('.p-dialog-close-button') as HTMLButtonElement;
    close.click();
    await settle(fixture);
    expect(host.open()).toBe(false);
  });
});
