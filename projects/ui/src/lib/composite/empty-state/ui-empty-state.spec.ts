import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiEmptyState } from './ui-empty-state';

@Component({
  imports: [UiEmptyState],
  template: `
    <ui-empty-state title="Nessun cliente" description="Crea il primo cliente" icon="pi pi-users">
      <button class="crea">Crea</button>
    </ui-empty-state>
  `
})
class HostComponent {}

describe('UiEmptyState', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    await settle(fixture);
  });

  it('mostra titolo, descrizione e icona', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.ui-empty-state__title')?.textContent).toContain('Nessun cliente');
    expect(el.querySelector('.ui-empty-state__description')?.textContent).toContain('Crea il primo cliente');
    expect(el.querySelector('.ui-empty-state__icon')).not.toBeNull();
  });

  it('proietta le azioni', () => {
    expect(fixture.nativeElement.querySelector('.ui-empty-state__actions .crea')).not.toBeNull();
  });
});
