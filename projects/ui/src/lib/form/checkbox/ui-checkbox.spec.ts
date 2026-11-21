import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiCheckbox } from './ui-checkbox';
import { settle } from '../testing/settle';

@Component({
  imports: [UiCheckbox, ReactiveFormsModule],
  template: `<ui-checkbox [formControl]="ctrl" label="Accetto i termini" />`
})
class HostComponent {
  readonly ctrl = new FormControl<boolean | null>(false);
}

describe('UiCheckbox', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const box = (): HTMLInputElement => fixture.nativeElement.querySelector('input[type="checkbox"]');

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra l etichetta accanto alla casella', () => {
    const label = fixture.nativeElement.querySelector('.ui-checkbox__label') as HTMLLabelElement;
    expect(label.textContent?.trim()).toBe('Accetto i termini');
  });

  it('riflette il valore scritto dal form', async () => {
    host.ctrl.setValue(true);
    await settle(fixture);
    expect(box().checked).toBe(true);
  });

  it('riflette il disabilitato dal form', async () => {
    host.ctrl.disable();
    await settle(fixture);
    expect(box().disabled).toBe(true);
  });
});
