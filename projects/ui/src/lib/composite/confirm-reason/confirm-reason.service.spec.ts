import { TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { ConfirmReasonService } from './confirm-reason.service';

/** Attende il rendering del dialog creato dinamicamente da PrimeNG. */
const flush = async (): Promise<void> => {
  TestBed.tick();
  await new Promise((resolve) => setTimeout(resolve, 0));
  TestBed.tick();
};

const typeReason = (text: string): void => {
  const area = document.querySelector<HTMLTextAreaElement>('.p-dialog textarea');
  if (!area) throw new Error('textarea del motivo non trovata');
  area.value = text;
  area.dispatchEvent(new Event('input'));
};

/** Clicca il pulsante del dialog con quel testo (evita la X di chiusura, che non ha testo). */
const clickByText = (text: string): void => {
  const button = Array.from(document.querySelectorAll<HTMLButtonElement>('.p-dialog button')).find(
    (b) => b.textContent?.trim() === text
  );
  if (!button) throw new Error(`pulsante "${text}" non trovato`);
  button.click();
};

describe('ConfirmReasonService', () => {
  let service: ConfirmReasonService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideUi()] });
    service = TestBed.inject(ConfirmReasonService);
  });

  afterEach(() => {
    document.querySelectorAll('.p-dialog').forEach((el) => el.remove());
  });

  it('mostra il messaggio e il campo motivo', async () => {
    void service.ask({ message: 'Eliminare il cliente?', header: 'Elimina' });
    await flush();
    const text = document.querySelector('.p-dialog')?.textContent ?? '';
    expect(text).toContain('Eliminare il cliente?');
    expect(document.querySelector('.p-dialog textarea')).not.toBeNull();
  });

  it('risolve confirmed true con il motivo alla conferma', async () => {
    const result = service.ask({ message: 'Eliminare?' });
    await flush();
    typeReason('  Duplicato  ');
    await flush();
    clickByText('Conferma');
    await flush();
    expect(await result).toEqual({ confirmed: true, reason: 'Duplicato' });
  });

  it('risolve reason undefined se il motivo e vuoto e facoltativo', async () => {
    const result = service.ask({ message: 'Eliminare?' });
    await flush();
    clickByText('Conferma');
    await flush();
    expect(await result).toEqual({ confirmed: true, reason: undefined });
  });

  it('non conferma senza motivo se il motivo e obbligatorio', async () => {
    const result = service.ask({ message: 'Eliminare?', reasonRequired: true });
    await flush();
    clickByText('Conferma');
    await flush();
    expect(document.querySelector('.p-dialog')).not.toBeNull();
    clickByText('Annulla');
    await flush();
    expect(await result).toEqual({ confirmed: false });
  });

  it('risolve confirmed false se l utente clicca Annulla', async () => {
    const result = service.ask({ message: 'Eliminare?' });
    await flush();
    clickByText('Annulla');
    await flush();
    expect(await result).toEqual({ confirmed: false });
  });
});
