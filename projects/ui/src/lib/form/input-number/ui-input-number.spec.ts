import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiInputNumber } from './ui-input-number';
import { settle } from '../testing/settle';

@Component({
  imports: [UiInputNumber, ReactiveFormsModule],
  template: `<ui-input-number [formControl]="ctrl" label="Quantità" [min]="1" [max]="10" />`
})
class HostComponent {
  readonly ctrl = new FormControl<number | null>(null, [Validators.required, Validators.min(2)]);
}

describe('UiInputNumber', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input');
  const errorEl = (): HTMLElement | null => fixture.nativeElement.querySelector('.ui-form-field__error');

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('mostra il valore scritto dal form', async () => {
    host.ctrl.setValue(7);
    await settle(fixture);
    expect(input().value).toBe('7');
  });

  it('propaga al form il numero digitato (p-inputnumber aggiorna il modello al blur)', async () => {
    input().value = '5';
    input().dispatchEvent(new Event('blur'));
    await settle(fixture);
    expect(host.ctrl.value).toBe(5);
  });

  it('mostra l errore di minimo dopo che il form è stato toccato', async () => {
    host.ctrl.setValue(1);
    await settle(fixture);
    host.ctrl.markAsTouched();
    fixture.detectChanges();
    expect(errorEl()?.textContent?.trim()).toBe('Il valore deve essere almeno 2');
  });
});
