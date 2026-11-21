import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { Tree } from 'primeng/tree';
import { UiTreeNode, UiTreeSelectionMode } from './ui-tree.model';

/**
 * Albero di nodi con selezione ed espansione.
 * I nodi sono dati puri (`UiTreeNode`): l'app non vede i tipi di PrimeNG.
 */
@Component({
  selector: 'ui-tree',
  imports: [Tree],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-tree.html'
})
export class UiTree<T = unknown> {
  readonly value = input<UiTreeNode<T>[]>([]);
  readonly selectionMode = input<UiTreeSelectionMode | null>(null);
  /** Nodi selezionati (two-way). In `single` un nodo, in `multiple`/`checkbox` un array. */
  readonly selection = model<UiTreeNode<T> | UiTreeNode<T>[] | null>(null);
  /** Mostra un campo di ricerca che filtra i nodi per etichetta. */
  readonly filter = input(false);
  readonly loading = input(false);

  /** Emesso quando un nodo viene selezionato. */
  readonly nodeSelect = output<UiTreeNode<T>>();
  /** Emesso quando un nodo viene espanso. */
  readonly nodeExpand = output<UiTreeNode<T>>();
  /** Emesso quando un nodo viene chiuso. */
  readonly nodeCollapse = output<UiTreeNode<T>>();
}
