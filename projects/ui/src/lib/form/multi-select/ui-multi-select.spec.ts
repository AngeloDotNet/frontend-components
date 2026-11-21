import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../testing/settle';
import { UiMultiSelect } from './ui-multi-select';

@Component({
  imports: [UiMultiSelect, ReactiveFormsModule],
  template: `<ui-multi-select
    [formControl]="ctrl"
    label="Interessi"
    placeholder="Scegli"
    [options]="[
      { label: 'Sport', value: 'sport' },
      { label: 'Musica', value: 'music' },
      { label: 'Arte', value: 'art' }
    ]"
  />`
})
class HostComponent {
  readonly ctrl = new FormControl<unknown[] | null>([], [Validators.required]);
}

describe('UiMultiSelect', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const labelText = (): string => (fixture.nativeElement.querySelector('.p-multiselect-label')?.textContent ?? '').trim();

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra il placeholder quando nessuna opzione è selezionata', () => {
    expect(labelText()).toBe('Scegli');
  });

  it('mostra le etichette delle opzioni scelte dal form', async () => {
    host.ctrl.setValue(['music', 'art']);
    await settle(fixture);
    expect(labelText()).toContain('Musica');
    expect(labelText()).toContain('Arte');
  });

  it('mostra l errore di obbligatorietà quando la selezione è vuota e il form è toccato', async () => {
    host.ctrl.setValue([]);
    host.ctrl.markAsTouched();
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.ui-form-field__error')?.textContent?.trim()).toBe('Campo obbligatorio');
  });

  it('riflette il disabilitato dal form', async () => {
    host.ctrl.disable();
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.p-multiselect')?.classList).toContain('p-disabled');
  });
});
