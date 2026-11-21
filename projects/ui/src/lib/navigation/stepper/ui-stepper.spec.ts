import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiStep, UiStepContentDirective, UiStepper } from './ui-stepper';

@Component({
  imports: [UiStepper, UiStepContentDirective],
  template: `
    <ui-stepper [steps]="steps" [(value)]="current">
      <ng-template uiStepContent="1"><p class="passo-1">Dati</p></ng-template>
      <ng-template uiStepContent="2"><p class="passo-2">Conferma</p></ng-template>
    </ui-stepper>
  `
})
class HostComponent {
  readonly current = signal(1);
  readonly steps: UiStep[] = [
    { value: 1, label: 'Dati' },
    { value: 2, label: 'Conferma' }
  ];
}

describe('UiStepper', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra le etichette dei passi', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Dati');
    expect(text).toContain('Conferma');
  });

  it('mostra il contenuto del passo corrente', () => {
    expect(fixture.nativeElement.querySelector('.passo-1')).not.toBeNull();
  });

  it('passa al passo successivo quando value cambia dall app', async () => {
    host.current.set(2);
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.passo-2')).not.toBeNull();
  });
});
