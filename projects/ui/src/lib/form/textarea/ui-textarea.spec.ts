import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { UiTextarea } from './ui-textarea';

@Component({
  imports: [UiTextarea, ReactiveFormsModule],
  template: `<ui-textarea [formControl]="ctrl" label="Note" placeholder="Scrivi qui" [rows]="5" />`
})
class HostComponent {
  readonly ctrl = new FormControl<string | null>('', [Validators.required, Validators.maxLength(10)]);
}

describe('UiTextarea', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const area = (): HTMLTextAreaElement => fixture.nativeElement.querySelector('textarea');
  const errorEl = (): HTMLElement | null => fixture.nativeElement.querySelector('.ui-form-field__error');

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('applica righe e placeholder', () => {
    expect(area().rows).toBe(5);
    expect(area().placeholder).toBe('Scrivi qui');
  });

  it('propaga il testo digitato al form', () => {
    area().value = 'ciao';
    area().dispatchEvent(new Event('input'));
    expect(host.ctrl.value).toBe('ciao');
  });

  it('mostra l errore di lunghezza massima dopo il blur', () => {
    area().value = 'testo troppo lungo';
    area().dispatchEvent(new Event('input'));
    area().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(errorEl()?.textContent?.trim()).toBe('Inserire al massimo 10 caratteri');
  });

  it('riflette il disabilitato dal form', () => {
    host.ctrl.disable();
    fixture.detectChanges();
    expect(area().disabled).toBe(true);
  });
});
