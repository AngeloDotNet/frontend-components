import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { settle } from '../../form/testing/settle';
import { UiAppShell } from './ui-app-shell';

@Component({
  imports: [UiAppShell],
  template: `
    <ui-app-shell [showSidebar]="sidebar()">
      <div uiShellHeader class="p-testata">Testata</div>
      <nav uiShellSidebar class="p-menu-laterale">Menu</nav>
      <p class="p-contenuto">Pagina</p>
    </ui-app-shell>
  `
})
class HostComponent {
  readonly sidebar = signal(true);
}

describe('UiAppShell', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('proietta testata, barra laterale e contenuto negli slot', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.ui-app-shell__header .p-testata')).not.toBeNull();
    expect(el.querySelector('.ui-app-shell__sidebar .p-menu-laterale')).not.toBeNull();
    expect(el.querySelector('.ui-app-shell__content .p-contenuto')).not.toBeNull();
  });

  it('la larghezza della sidebar viene da una variabile CSS, con default 16rem', () => {
    // jsdom non calcola la griglia: si controlla il CSS inserito dal componente.
    const css = Array.from(document.querySelectorAll('style'), (s) => s.textContent).join('');
    expect(css).toMatch(/var\(--ui-app-shell-sidebar-width,\s*16rem\)/);
  });

  it('nasconde la barra laterale con showSidebar false', async () => {
    host.sidebar.set(false);
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.ui-app-shell__sidebar')).toBeNull();
  });
});
