import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { NotificationService } from './notification.service';
import { UiToaster } from './ui-toaster';

@Component({
  imports: [UiToaster],
  template: `<ui-toaster />`
})
class HostComponent {}

describe('NotificationService + UiToaster', () => {
  let fixture: ComponentFixture<HostComponent>;
  let notifications: NotificationService;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    notifications = TestBed.inject(NotificationService);
    await settle(fixture);
  });

  it('mostra la notifica di successo con titolo e dettaglio', async () => {
    notifications.success('Salvato', 'Le modifiche sono state registrate');
    await settle(fixture);
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Salvato');
    expect(text).toContain('Le modifiche sono state registrate');
  });

  it('mostra la notifica di errore con la gravità corretta', async () => {
    notifications.error('Errore di rete');
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.p-toast-message-error')).not.toBeNull();
  });

  it('clear delega la rimozione al MessageService', () => {
    const messages = TestBed.inject(MessageService);
    const spy = vi.spyOn(messages, 'clear');
    notifications.clear();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
