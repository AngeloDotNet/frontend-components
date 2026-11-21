import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../testing/settle';
import { UiAutocomplete } from './ui-autocomplete';

@Component({
  imports: [UiAutocomplete, ReactiveFormsModule],
  template: `<ui-autocomplete
    [formControl]="ctrl"
    label="Città"
    placeholder="Cerca"
    [suggestions]="suggestions"
  />`
})
class HostComponent {
  readonly suggestions = [
    { label: 'Milano', id: 1 },
    { label: 'Roma', id: 2 }
  ];
  readonly ctrl = new FormControl<unknown>(null, [Validators.required]);
}

describe('UiAutocomplete', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input');

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra il placeholder quando non c è valore', () => {
    expect(input().placeholder).toBe('Cerca');
  });

  it('mostra l etichetta dell oggetto scelto dal form', async () => {
    host.ctrl.setValue(host.suggestions[1]);
    await settle(fixture);
    expect(input().value).toBe('Roma');
  });

  it('mostra l errore di obbligatorietà dopo che il form è stato toccato', async () => {
    host.ctrl.markAsTouched();
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.ui-form-field__error')?.textContent?.trim()).toBe('Campo obbligatorio');
  });

  it('riflette il disabilitato dal form', async () => {
    host.ctrl.disable();
    await settle(fixture);
    expect(input().disabled).toBe(true);
  });
});
