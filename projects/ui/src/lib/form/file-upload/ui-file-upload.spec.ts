import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../testing/settle';
import { UiFileUpload } from './ui-file-upload';

@Component({
  imports: [UiFileUpload, ReactiveFormsModule],
  template: `<ui-file-upload [formControl]="ctrl" label="Allegati" accept="application/pdf" [multiple]="true" />`
})
class HostComponent {
  readonly ctrl = new FormControl<File[] | null>([], [Validators.required]);
}

describe('UiFileUpload', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let upload: UiFileUpload;

  const pdf = (name: string): File => new File(['x'], name, { type: 'application/pdf' });

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    const debug: DebugElement = fixture.debugElement.query(By.directive(UiFileUpload));
    upload = debug.componentInstance as UiFileUpload;
    await settle(fixture);
  });

  it('propaga al form i file selezionati', () => {
    const a = pdf('a.pdf');
    const b = pdf('b.pdf');
    upload.selectFiles([a, b]);
    expect(host.ctrl.value).toEqual([a, b]);
  });

  it('rimuove un file dalla selezione', () => {
    const a = pdf('a.pdf');
    const b = pdf('b.pdf');
    upload.selectFiles([a, b]);
    upload.removeFile(a);
    expect(host.ctrl.value).toEqual([b]);
  });

  it('svuota la selezione con selectFiles([])', () => {
    upload.selectFiles([pdf('a.pdf')]);
    upload.selectFiles([]);
    expect(host.ctrl.value).toEqual([]);
  });

  it('mostra l errore di obbligatorietà quando non ci sono file e il form è toccato', async () => {
    host.ctrl.markAsTouched();
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.ui-form-field__error')?.textContent?.trim()).toBe('Campo obbligatorio');
  });
});
