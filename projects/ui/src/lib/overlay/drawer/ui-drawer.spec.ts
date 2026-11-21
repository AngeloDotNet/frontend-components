import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiDrawer } from './ui-drawer';

@Component({
  imports: [UiDrawer],
  template: `
    <ui-drawer header="Menu" [(visible)]="open" [position]="position()">
      <p class="contenuto">Voci</p>
    </ui-drawer>
  `
})
class HostComponent {
  readonly open = signal(false);
  readonly position = signal<'left' | 'right'>('right');
}

describe('UiDrawer', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  afterEach(() => fixture.destroy());

  it('non mostra il contenuto quando visible è false', () => {
    expect(fixture.nativeElement.ownerDocument.querySelector('.p-drawer')).toBeNull();
  });

  it('mostra header e contenuto quando visible diventa true', async () => {
    host.open.set(true);
    await settle(fixture);
    const drawer = fixture.nativeElement.ownerDocument.querySelector('.p-drawer') as HTMLElement;
    expect(drawer).not.toBeNull();
    expect(drawer.textContent).toContain('Menu');
    expect(drawer.querySelector('.contenuto')?.textContent).toContain('Voci');
  });

  it('chiude con il pulsante di chiusura e aggiorna il model visible', async () => {
    host.open.set(true);
    await settle(fixture);
    // la classe sta sull'host di p-button: il click va sul <button> interno
    const closeEl = fixture.nativeElement.ownerDocument.querySelector('.p-drawer-close-button') as HTMLElement;
    (closeEl.querySelector('button') ?? closeEl).click();
    await settle(fixture);
    expect(host.open()).toBe(false);
  });

  it('applica la posizione passata', async () => {
    host.position.set('left');
    host.open.set(true);
    await settle(fixture);
    const drawer = fixture.nativeElement.ownerDocument.querySelector('.p-drawer') as HTMLElement;
    expect(drawer.className).toContain('p-drawer-left');
  });
});
