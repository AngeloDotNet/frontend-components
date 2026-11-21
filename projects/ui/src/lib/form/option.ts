/** Opzione per i controlli a scelta (select, radio group). */
export interface UiOption<T = unknown> {
  label: string;
  value: T;
  disabled?: boolean;
}
