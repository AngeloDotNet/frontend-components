import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../testing/settle';
import { UiDatePicker } from './ui-datepicker';

@Component({
  imports: [UiDatePicker, ReactiveFormsModule],
  template: `<ui-datepicker [formControl]="ctrl" label="Data di nascita" dateFormat="dd/mm/yy" placeholder="gg/mm/aaaa" />`
})
class HostComponent {
  readonly ctrl = new FormControl<Date | null>(null, [Validators.required]);
}

describe('UiDatePicker', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input');
  const errorEl = (): HTMLElement | null => fixture.nativeElement.querySelector('.ui-form-field__error');

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra il placeholder quando non c è data', () => {
    expect(input().placeholder).toBe('gg/mm/aaaa');
  });

  it('mostra la data scritta dal form nel formato richiesto', async () => {
    host.ctrl.setValue(new Date(2000, 0, 15));
    await settle(fixture);
    expect(input().value).toBe('15/01/2000');
  });

  it('mostra l errore di obbligatorietà dopo che il form è stato toccato', async () => {
    host.ctrl.markAsTouched();
    await settle(fixture);
    expect(errorEl()?.textContent?.trim()).toBe('Campo obbligatorio');
  });

  it('riflette il disabilitato dal form', async () => {
    host.ctrl.disable();
    await settle(fixture);
    expect(input().disabled).toBe(true);
  });
});
