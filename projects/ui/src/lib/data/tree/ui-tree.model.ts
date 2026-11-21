/** Nodo dell'albero. Il tipo `T` descrive il dato associato al nodo. */
export interface UiTreeNode<T = unknown> {
  /** Chiave univoca del nodo. */
  key: string;
  label: string;
  data?: T;
  icon?: string;
  children?: UiTreeNode<T>[];
  leaf?: boolean;
  expanded?: boolean;
}

/** Modalità di selezione dei nodi. */
export type UiTreeSelectionMode = 'single' | 'multiple' | 'checkbox';
