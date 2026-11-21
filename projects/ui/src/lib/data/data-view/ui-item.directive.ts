import { Directive, inject, TemplateRef } from '@angular/core';

/**
 * Template personalizzato per ogni elemento di `ui-data-view`.
 * Uso: `<ng-template uiItem let-item> ... </ng-template>`. Il contesto `$implicit` è l'elemento.
 */
@Directive({
  selector: 'ng-template[uiItem]'
})
export class UiItemDirective {
  readonly template = inject<TemplateRef<{ $implicit: unknown }>>(TemplateRef);
}
