import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiRadioGroup } from './ui-radio-group';
import { settle } from '../testing/settle';

@Component({
  imports: [UiRadioGroup, ReactiveFormsModule],
  template: `<ui-radio-group
    [formControl]="ctrl"
    label="Piano"
    [options]="[
      { label: 'Base', value: 'base' },
      { label: 'Pro', value: 'pro' },
      { label: 'Team', value: 'team', disabled: true }
    ]"
  />`
})
class HostComponent {
  readonly ctrl = new FormControl<unknown>('base');
}

describe('UiRadioGroup', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const radios = (): HTMLInputElement[] => Array.from(fixture.nativeElement.querySelectorAll('input[type="radio"]'));

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('renderizza una radio per ogni opzione', () => {
    expect(radios().length).toBe(3);
  });

  it('seleziona l opzione corrispondente al valore del form', () => {
    expect(radios()[0].checked).toBe(true);
    expect(radios()[1].checked).toBe(false);
  });

  it('aggiorna la selezione quando il form cambia', async () => {
    host.ctrl.setValue('pro');
    await settle(fixture);
    expect(radios()[1].checked).toBe(true);
    expect(radios()[0].checked).toBe(false);
  });

  it('disabilita solo l opzione marcata come disabled', () => {
    expect(radios()[2].disabled).toBe(true);
    expect(radios()[0].disabled).toBe(false);
  });
});
