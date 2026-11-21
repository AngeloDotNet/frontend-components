import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  Directive,
  inject,
  input,
  model,
  TemplateRef
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primeng/tabs';

export interface UiTab {
  /** Identificatore della scheda, usato da `value` e dalla direttiva `uiTabContent`. */
  value: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

/**
 * Contenuto di una scheda. Uso: `<ng-template uiTabContent="id"> ... </ng-template>` dentro `<ui-tabs>`.
 */
@Directive({ selector: 'ng-template[uiTabContent]' })
export class UiTabContentDirective {
  readonly uiTabContent = input.required<string>();
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/**
 * Schede su `p-tabs`. Il contenuto di ogni scheda si passa con `UiTabContentDirective`.
 * `value` è two-way: `[(value)]="current"`.
 */
@Component({
  selector: 'ui-tabs',
  imports: [NgTemplateOutlet, Tabs, TabList, Tab, TabPanels, TabPanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-tabs.html'
})
export class UiTabs {
  readonly tabs = input<UiTab[]>([]);
  readonly value = model<string>('');
  readonly scrollable = input(false);

  protected readonly contents = contentChildren(UiTabContentDirective);
  protected readonly templateById = computed(
    () => new Map(this.contents().map((c) => [c.uiTabContent(), c.template] as const))
  );
}
