import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiInputText } from './ui-input-text';

@Component({
  imports: [UiInputText, ReactiveFormsModule],
  template: `<ui-input-text [formControl]="ctrl" label="Email" type="email" placeholder="nome@dominio.it" size="sm" />`
})
class HostComponent {
  readonly ctrl = new FormControl<string | null>(null, [Validators.required, Validators.email]);
}

describe('UiInputText', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input');
  const errorEl = (): HTMLElement | null => fixture.nativeElement.querySelector('.ui-form-field__error');

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('applica tipo e placeholder dagli input', () => {
    expect(input().type).toBe('email');
    expect(input().placeholder).toBe('nome@dominio.it');
  });

  it('applica la dimensione sm come classe PrimeNG small', () => {
    expect(input().classList).toContain('p-inputtext-sm');
  });

  it('propaga il valore digitato al form', () => {
    input().value = 'mario@example.it';
    input().dispatchEvent(new Event('input'));
    expect(host.ctrl.value).toBe('mario@example.it');
    expect(host.ctrl.valid).toBe(true);
  });

  it('mostra l errore email dopo il blur', () => {
    input().value = 'non-una-email';
    input().dispatchEvent(new Event('input'));
    input().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(errorEl()?.textContent?.trim()).toBe('Indirizzo email non valido');
  });

  it('segnala il campo come invalid a PrimeNG quando mostra un errore', () => {
    input().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(input().classList).toContain('p-invalid');
  });

  it('riflette il disabilitato dal form', () => {
    host.ctrl.disable();
    fixture.detectChanges();
    expect(input().disabled).toBe(true);
  });
});
