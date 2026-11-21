import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiMenuItem } from '../menu-item';
import { UiMenu } from './ui-menu';

@Component({
  imports: [UiMenu],
  template: `<ui-menu [items]="items()" ariaLabel="Navigazione" />`
})
class HostComponent {
  readonly clicked = signal<string[]>([]);
  readonly items = signal<UiMenuItem[]>([
    { label: 'Apri', icon: 'pi pi-folder', command: () => this.clicked.update((c) => [...c, 'apri']) },
    { separator: true },
    { label: 'Gruppo', items: [{ label: 'Figlio', command: () => this.clicked.update((c) => [...c, 'figlio']) }] }
  ]);
}

describe('UiMenu', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra le voci del menu', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Apri');
    expect(text).toContain('Gruppo');
  });

  it('esegue il command della voce cliccata', async () => {
    // Una voce top-level con `items` è un gruppo (etichetta, come in p-menu): la voce cliccabile è il figlio.
    const link = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.p-menu-item-link')
    ).find((el) => el.textContent?.includes('Figlio')) as HTMLElement;
    link.click();
    await settle(fixture);
    expect(host.clicked()).toEqual(['figlio']);
  });
});
