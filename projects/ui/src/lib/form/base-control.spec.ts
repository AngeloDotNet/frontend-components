import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../core/provide-ui';
import { BaseControl } from './base-control';
import { UiFormField } from './form-field/ui-form-field';
import { UI_VALIDATION_MESSAGES } from './validation-messages';

/** Controllo concreto di prova: l'unico uso di BaseControl in questa fase. */
@Component({
  selector: 'ui-test-text-input',
  imports: [UiFormField],
  template: `
    <ui-form-field [label]="label()" [hint]="hint()" [error]="errorText()" [labelFor]="inputId()">
      <input
        [id]="inputId()"
        [value]="value() ?? ''"
        [disabled]="disabled()"
        (input)="emitChange($any($event.target).value)"
        (blur)="markTouched()"
      />
    </ui-form-field>
  `
})
class TestTextInput extends BaseControl<string> {}

@Component({
  imports: [TestTextInput, ReactiveFormsModule],
  template: `<ui-test-text-input [formControl]="ctrl" label="Nome" hint="Nome e cognome" />`
})
class HostComponent {
  readonly ctrl = new FormControl<string | null>(null, [Validators.required]);
}

describe('BaseControl', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function input(): HTMLInputElement {
    return fixture.nativeElement.querySelector('input') as HTMLInputElement;
  }

  function errorEl(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.ui-form-field__error');
  }

  function setup(extraProviders: unknown[] = []): void {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideUi(), ...(extraProviders as never[])]
    });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('scrive il valore dal form nella view', () => {
    setup();
    host.ctrl.setValue('Mario');
    fixture.detectChanges();
    expect(input().value).toBe('Mario');
  });

  it('propaga al form il valore digitato dall utente', () => {
    setup();
    input().value = 'Luigi';
    input().dispatchEvent(new Event('input'));
    expect(host.ctrl.value).toBe('Luigi');
  });

  it('non mostra l errore finché il campo non è stato toccato', () => {
    setup();
    expect(host.ctrl.invalid).toBe(true);
    expect(errorEl()).toBeNull();
  });

  it('mostra il messaggio di default in italiano dopo il blur', () => {
    setup();
    input().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(errorEl()?.textContent?.trim()).toBe('Campo obbligatorio');
  });

  it('mostra l errore anche se il form viene marcato touched dall esterno (markAllAsTouched)', () => {
    setup();
    host.ctrl.markAllAsTouched();
    fixture.detectChanges();
    expect(errorEl()?.textContent?.trim()).toBe('Campo obbligatorio');
  });

  it('rimuove l errore quando il valore diventa valido', () => {
    setup();
    input().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    input().value = 'Anna';
    input().dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(errorEl()).toBeNull();
  });

  it('usa i messaggi personalizzati forniti dall app', () => {
    setup([{ provide: UI_VALIDATION_MESSAGES, useValue: { required: () => 'Obbligatorio!' } }]);
    input().dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(errorEl()?.textContent?.trim()).toBe('Obbligatorio!');
  });

  it('riflette lo stato disabilitato dal form', () => {
    setup();
    host.ctrl.disable();
    fixture.detectChanges();
    expect(input().disabled).toBe(true);
  });

  it('associa l etichetta al campo tramite id', () => {
    setup();
    const label = fixture.nativeElement.querySelector('label') as HTMLLabelElement;
    expect(label.textContent?.trim()).toBe('Nome');
    expect(label.getAttribute('for')).toBe(input().id);
  });

  it('mostra l hint quando non c è errore', () => {
    setup();
    host.ctrl.setValue('Mario');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.ui-form-field__hint')?.textContent?.trim()).toBe('Nome e cognome');
  });
});
