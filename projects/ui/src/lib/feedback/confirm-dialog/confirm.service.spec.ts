import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { ConfirmService } from './confirm.service';
import { UiConfirmDialog } from './ui-confirm-dialog';

@Component({
  imports: [UiConfirmDialog],
  template: `<ui-confirm-dialog />`
})
class HostComponent {}

describe('ConfirmService + UiConfirmDialog', () => {
  let fixture: ComponentFixture<HostComponent>;
  let confirm: ConfirmService;

  const button = (selector: string): HTMLButtonElement | null => document.querySelector(selector);

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    confirm = TestBed.inject(ConfirmService);
    await settle(fixture);
  });

  afterEach(() => {
    document.querySelectorAll('.p-confirmdialog').forEach((el) => el.remove());
  });

  it('risolve true quando l utente conferma', async () => {
    const answer = confirm.ask({ message: 'Eliminare il record?' });
    await settle(fixture);
    button('.p-confirmdialog-accept-button')?.click();
    await expect(answer).resolves.toBe(true);
  });

  it('risolve false quando l utente annulla', async () => {
    const answer = confirm.ask({ message: 'Eliminare il record?' });
    await settle(fixture);
    button('.p-confirmdialog-reject-button')?.click();
    await expect(answer).resolves.toBe(false);
  });

  it('mostra il messaggio della domanda', async () => {
    void confirm.ask({ message: 'Eliminare il record?' });
    await settle(fixture);
    expect(document.body.textContent).toContain('Eliminare il record?');
    button('.p-confirmdialog-reject-button')?.click();
  });
});
