import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  Directive,
  inject,
  input,
  model,
  numberAttribute,
  TemplateRef
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate } from 'primeng/api';
import { Step, StepList, StepPanel, StepPanels, Stepper } from 'primeng/stepper';

export interface UiStep {
  /** Numero del passo, a partire da 1. Usato da `value` e dalla direttiva `uiStepContent`. */
  value: number;
  label: string;
  disabled?: boolean;
}

/**
 * Contenuto di un passo. Uso: `<ng-template uiStepContent="1"> ... </ng-template>` dentro `<ui-stepper>`.
 */
@Directive({ selector: 'ng-template[uiStepContent]' })
export class UiStepContentDirective {
  /** Accetta anche la forma `uiStepContent="1"` (attributo statico, quindi stringa). */
  readonly uiStepContent = input.required({ transform: numberAttribute });
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/**
 * Procedura a passi su `p-stepper`. Navigazione (Avanti/Indietro) a carico dell'app,
 * tramite `value` two-way: `[(value)]="step"`.
 */
@Component({
  selector: 'ui-stepper',
  imports: [NgTemplateOutlet, Stepper, StepList, Step, StepPanels, StepPanel, PrimeTemplate],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-stepper.html'
})
export class UiStepper {
  readonly steps = input<UiStep[]>([]);
  readonly value = model<number>(1);
  /** Se true, i passi successivi non sono raggiungibili cliccando l'intestazione. */
  readonly linear = input(false);

  protected readonly contents = contentChildren(UiStepContentDirective);
  protected readonly templateByStep = computed(
    () => new Map(this.contents().map((c) => [c.uiStepContent(), c.template] as const))
  );
}
