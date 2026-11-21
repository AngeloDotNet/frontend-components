import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { DialogService, UiDialogRef } from './dialog.service';

@Component({
  template: `<p class="figlio">{{ label() }}</p>`
})
class ChildComponent {
  readonly label = input('vuoto');
}

/** Attende il rendering del dialog creato dinamicamente da PrimeNG (fuori dal ciclo di test). */
const flush = async (): Promise<void> => {
  TestBed.tick();
  await new Promise((resolve) => setTimeout(resolve, 0));
  TestBed.tick();
};

describe('DialogService', () => {
  let service: DialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideUi()] });
    service = TestBed.inject(DialogService);
  });

  afterEach(() => {
    document.querySelectorAll('.p-dialog').forEach((el) => el.remove());
  });

  it('apre il componente nel body e restituisce un riferimento', async () => {
    const ref: UiDialogRef<string> = service.open(ChildComponent, { header: 'Prova' });
    await flush();
    expect(document.querySelector('.p-dialog')).not.toBeNull();
    expect(document.querySelector('.p-dialog')?.textContent).toContain('Prova');
    ref.close('fatto');
    expect(await ref.result).toBe('fatto');
  });

  it('risolve result con undefined se chiuso senza valore', async () => {
    const ref = service.open(ChildComponent);
    ref.close();
    expect(await ref.result).toBeUndefined();
  });

  it('passa inputValues come input del componente aperto', async () => {
    const ref = service.open(ChildComponent, { inputValues: { label: 'ciao' } });
    await flush();
    expect(document.querySelector('.figlio')?.textContent).toContain('ciao');
    ref.close();
    await ref.result;
  });
});
