import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiMessage, UiMessageSeverity } from './ui-message';

@Component({
  imports: [UiMessage],
  template: `<ui-message [severity]="severity()">Dati salvati correttamente</ui-message>`
})
class HostComponent {
  readonly severity = signal<UiMessageSeverity>('success');
}

describe('UiMessage', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra il testo proiettato', () => {
    expect(fixture.nativeElement.textContent).toContain('Dati salvati correttamente');
  });

  it('applica la gravità success come classe PrimeNG', () => {
    expect(fixture.nativeElement.querySelector('.p-message')?.classList).toContain('p-message-success');
  });

  it('cambia gravità quando il signal in ingresso cambia', async () => {
    host.severity.set('error');
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.p-message')?.classList).toContain('p-message-error');
  });
});
