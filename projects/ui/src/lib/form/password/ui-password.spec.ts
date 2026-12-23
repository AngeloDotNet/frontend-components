import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiPassword } from './ui-password';
import { settle } from '../testing/settle';

@Component({
  imports: [UiPassword, ReactiveFormsModule],
  template: `<ui-password [formControl]="ctrl" label="Password" placeholder="Almeno 8 caratteri" />`
})
class HostComponent {
  readonly ctrl = new FormControl<string | null>(null, [Validators.required]);
}

describe('UiPassword', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input');

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('il campo è di tipo password e mostra il placeholder', () => {
    expect(input().type).toBe('password');
    expect(input().placeholder).toBe('Almeno 8 caratteri');
  });

  it('mostra il valore scritto dal form', async () => {
    host.ctrl.setValue('segreto123');
    await settle(fixture);
    expect(input().value).toBe('segreto123');
  });

  it('propaga al form la password digitata', async () => {
    input().value = 'abc12345';
    input().dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(host.ctrl.value).toBe('abc12345');
  });

  it('occupa tutta la larghezza, anche se invalido o disabilitato', async () => {
    const root = (): HTMLElement => fixture.nativeElement.querySelector('p-password');
    // La larghezza dell'input la dà il CSS di PrimeNG a partire da questa classe.
    host.ctrl.markAsTouched();
    host.ctrl.disable();
    await settle(fixture);
    expect(root().classList).toContain('p-password-fluid');
  });
});
