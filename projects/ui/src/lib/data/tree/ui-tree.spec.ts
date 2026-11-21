import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiTree } from './ui-tree';
import { UiTreeNode } from './ui-tree.model';

const NODES: UiTreeNode<{ code: string }>[] = [
  {
    key: 'it',
    label: 'Italia',
    data: { code: 'IT' },
    children: [
      { key: 'lo', label: 'Lombardia', data: { code: 'LO' }, leaf: true },
      { key: 'la', label: 'Lazio', data: { code: 'LA' }, leaf: true }
    ]
  },
  { key: 'fr', label: 'Francia', data: { code: 'FR' }, leaf: true }
];

@Component({
  imports: [UiTree],
  template: `
    <ui-tree
      [value]="nodes"
      [selectionMode]="mode()"
      [(selection)]="selected"
      (nodeExpand)="expanded.push($event.key)"
      (nodeSelect)="selectedKeys.push($event.key)"
    />
  `
})
class HostComponent {
  readonly nodes = NODES;
  readonly mode = signal<'single' | 'multiple' | 'checkbox' | null>('single');
  readonly selected = signal<unknown>(null);
  readonly expanded: string[] = [];
  readonly selectedKeys: string[] = [];
}

describe('UiTree', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const labels = (): string[] =>
    Array.from(root().querySelectorAll<HTMLElement>('.p-tree-node-label')).map((el) => (el.textContent ?? '').trim());

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra i nodi radice', () => {
    expect(labels()).toContain('Italia');
    expect(labels()).toContain('Francia');
  });

  it('non mostra i figli finché il nodo non è espanso', () => {
    expect(labels()).not.toContain('Lombardia');
  });

  it('espande un nodo con il toggler e mostra i figli', async () => {
    const toggler = root().querySelector<HTMLElement>('.p-tree-node-toggle-button');
    toggler?.click();
    await settle(fixture);
    expect(labels()).toContain('Lombardia');
    expect(host.expanded).toContain('it');
  });

  it('seleziona un nodo e aggiorna il model selection', async () => {
    const content = Array.from(root().querySelectorAll<HTMLElement>('.p-tree-node-content')).find((el) =>
      (el.textContent ?? '').includes('Francia')
    );
    content?.click();
    // In modalità single PrimeNG emette onNodeSelect in un setTimeout: attendere il tick.
    await new Promise((resolve) => setTimeout(resolve, 10));
    await settle(fixture);
    expect(host.selectedKeys).toContain('fr');
    expect((host.selected() as UiTreeNode<{ code: string }>).key).toBe('fr');
  });
});
