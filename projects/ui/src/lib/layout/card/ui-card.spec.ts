import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiCard } from './ui-card';

@Component({
  imports: [UiCard],
  template: `<ui-card header="Riepilogo" subheader="Ultimo mese"><p class="corpo">Contenuto</p></ui-card>`
})
class HostComponent {}

describe('UiCard', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    await settle(fixture);
  });

  it('mostra titolo, sottotitolo e contenuto proiettato', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Riepilogo');
    expect(text).toContain('Ultimo mese');
    expect(fixture.nativeElement.querySelector('.corpo')?.textContent).toContain('Contenuto');
  });
});
