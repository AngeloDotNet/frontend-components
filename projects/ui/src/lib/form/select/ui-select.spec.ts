import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiSelect } from './ui-select';
import { settle } from '../testing/settle';

@Component({
  imports: [UiSelect, ReactiveFormsModule],
  template: `<ui-select
    [formControl]="ctrl"
    label="Città"
    placeholder="Scegli"
    [options]="[
      { label: 'Alfa', value: 'a' },
      { label: 'Beta', value: 'b' }
    ]"
  />`
})
class HostComponent {
  readonly ctrl = new FormControl<unknown>(null);
}

describe('UiSelect', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const labelText = (): string => (fixture.nativeElement.querySelector('.p-select-label')?.textContent ?? '').trim();

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra il placeholder quando non c è valore', () => {
    expect(labelText()).toBe('Scegli');
  });

  it('mostra l etichetta dell opzione scelta dal form', async () => {
    host.ctrl.setValue('b');
    await settle(fixture);
    expect(labelText()).toBe('Beta');
  });

  it('riflette il disabilitato dal form', async () => {
    host.ctrl.disable();
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.p-select')?.classList).toContain('p-disabled');
  });
});
