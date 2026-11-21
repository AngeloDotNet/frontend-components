import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { settle } from '../../form/testing/settle';
import { UiPageHeader } from './ui-page-header';

@Component({
  imports: [UiPageHeader],
  template: `
    <ui-page-header title="Clienti" subtitle="Elenco completo">
      <button class="azione">Nuovo</button>
    </ui-page-header>
  `
})
class HostComponent {}

describe('UiPageHeader', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    await settle(fixture);
  });

  it('mostra titolo e sottotitolo', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.ui-page-header__title')?.textContent).toContain('Clienti');
    expect(el.querySelector('.ui-page-header__subtitle')?.textContent).toContain('Elenco completo');
  });

  it('proietta le azioni nell area dedicata', () => {
    expect(fixture.nativeElement.querySelector('.ui-page-header__actions .azione')).not.toBeNull();
  });

  it('non mostra il sottotitolo se assente', async () => {
    @Component({ imports: [UiPageHeader], template: `<ui-page-header title="Solo titolo" />` })
    class NoSubHost {}
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ imports: [NoSubHost] });
    const f = TestBed.createComponent(NoSubHost);
    await settle(f);
    expect(f.nativeElement.querySelector('.ui-page-header__subtitle')).toBeNull();
  });
});
