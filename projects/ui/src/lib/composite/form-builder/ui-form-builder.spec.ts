import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValidatorFn } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiFieldSchema } from './field-schema';
import { createForm, UiFormBuilder } from './ui-form-builder';

const SCHEMA: UiFieldSchema[] = [
  { type: 'text', key: 'nome', label: 'Nome', required: true },
  { type: 'number', key: 'eta', label: 'Eta', min: 18 },
  { type: 'checkbox', key: 'privacy', label: 'Accetto', required: true },
  { type: 'select', key: 'ruolo', label: 'Ruolo', options: [{ label: 'Admin', value: 'admin' }], initial: 'admin' }
];

@Component({
  imports: [UiFormBuilder],
  template: `
    <ui-form-builder [fields]="fields()" (submitted)="sent.push($event)">
      <button type="submit" class="invia">Invia</button>
    </ui-form-builder>
  `
})
class HostComponent {
  readonly fields = signal<UiFieldSchema[]>(SCHEMA);
  readonly sent: Record<string, unknown>[] = [];
}

describe('createForm', () => {
  it('crea un controllo per ogni campo con il valore iniziale', () => {
    const form = createForm(SCHEMA);
    expect(Object.keys(form.controls)).toEqual(['nome', 'eta', 'privacy', 'ruolo']);
    expect(form.controls['ruolo'].value).toBe('admin');
    expect(form.controls['privacy'].value).toBe(false);
  });

  it('rende obbligatori i campi required, con requiredTrue per le checkbox', () => {
    const form = createForm(SCHEMA);
    expect(form.controls['nome'].hasError('required')).toBe(true);
    form.controls['privacy'].setValue(false);
    expect(form.controls['privacy'].hasError('required')).toBe(true);
    form.controls['privacy'].setValue(true);
    expect(form.controls['privacy'].valid).toBe(true);
  });

  it('applica i validatori aggiuntivi del campo', () => {
    const noFoo: ValidatorFn = (c) => (c.value === 'foo' ? { noFoo: true } : null);
    const form = createForm([{ type: 'text', key: 'x', validators: [noFoo] }]);
    form.controls['x'].setValue('foo');
    expect(form.controls['x'].hasError('noFoo')).toBe(true);
  });

  it('disabilita il controllo se disabled e true', () => {
    const form = createForm([{ type: 'text', key: 'x', disabled: true }]);
    expect(form.controls['x'].disabled).toBe(true);
  });
});

describe('UiFormBuilder', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  const builder = (): UiFormBuilder =>
    fixture.debugElement.children[0].componentInstance as UiFormBuilder;

  it('mostra un campo per ogni voce dello schema', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('ui-input-text')).not.toBeNull();
    expect(el.querySelector('ui-input-number')).not.toBeNull();
    expect(el.querySelector('ui-checkbox')).not.toBeNull();
    expect(el.querySelector('ui-select')).not.toBeNull();
  });

  it('non emette submitted se il form non e valido, e marca i campi toccati', async () => {
    fixture.nativeElement.querySelector('.invia').click();
    await settle(fixture);
    expect(host.sent.length).toBe(0);
    expect(builder().form().controls['nome'].touched).toBe(true);
  });

  it('emette submitted con il valore quando il form e valido', async () => {
    builder().form().patchValue({ nome: 'Mario', privacy: true });
    await settle(fixture);
    fixture.nativeElement.querySelector('.invia').click();
    await settle(fixture);
    expect(host.sent.length).toBe(1);
    expect(host.sent[0]).toEqual({ nome: 'Mario', eta: null, privacy: true, ruolo: 'admin' });
  });

  it('reset riporta i valori iniziali', () => {
    builder().form().patchValue({ nome: 'Mario' });
    builder().reset();
    expect(builder().form().controls['nome'].value).toBeNull();
  });
});
