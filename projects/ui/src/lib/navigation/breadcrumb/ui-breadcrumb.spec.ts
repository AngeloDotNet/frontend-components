import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiMenuItem } from '../menu-item';
import { UiBreadcrumb } from './ui-breadcrumb';

@Component({
  imports: [UiBreadcrumb],
  template: `<ui-breadcrumb [items]="items()" [home]="home" (itemClick)="clicked.set($event.label ?? '')" />`
})
class HostComponent {
  readonly clicked = signal('');
  readonly home: UiMenuItem = { icon: 'pi pi-home' };
  readonly items = signal<UiMenuItem[]>([{ label: 'Clienti' }, { label: 'Dettaglio' }]);
}

describe('UiBreadcrumb', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra le voci del percorso', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Clienti');
    expect(text).toContain('Dettaglio');
  });

  it('emette itemClick con la voce della libreria cliccata', async () => {
    const link = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.p-breadcrumb-item-link')
    ).find((el) => el.textContent?.includes('Clienti')) as HTMLElement;
    link.click();
    await settle(fixture);
    expect(host.clicked()).toBe('Clienti');
  });
});
