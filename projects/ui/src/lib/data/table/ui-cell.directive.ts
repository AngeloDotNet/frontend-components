import { Directive, inject, input, TemplateRef } from '@angular/core';

/**
 * Template personalizzato per la cella di una colonna.
 * Uso: `<ng-template uiCell="actions" let-row> ... </ng-template>` dentro `<ui-table>`.
 * Il contesto `$implicit` è la riga.
 */
@Directive({
  selector: 'ng-template[uiCell]'
})
export class UiCellDirective {
  /** Id della colonna (`UiColumn.id`) a cui il template si riferisce. */
  readonly uiCell = input.required<string>();
  readonly template = inject<TemplateRef<{ $implicit: unknown }>>(TemplateRef);
}
