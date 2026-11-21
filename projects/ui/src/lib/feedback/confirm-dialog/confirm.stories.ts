import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { ConfirmService } from './confirm.service';
import { UiConfirmDialog } from './ui-confirm-dialog';

/** Componente di demo: monta il dialog e chiede conferma con i bottoni. */
@Component({
  selector: 'ui-confirm-demo',
  imports: [UiConfirmDialog],
  template: `
    <ui-confirm-dialog />
    <button type="button" (click)="remove()">Elimina record</button>
    <p>{{ result }}</p>
  `
})
class UiConfirmDemo {
  private readonly confirm = inject(ConfirmService);
  result = '';

  async remove(): Promise<void> {
    const ok = await this.confirm.ask({
      message: 'Eliminare definitivamente il record?',
      header: 'Elimina',
      acceptLabel: 'Elimina',
      rejectLabel: 'Annulla',
      danger: true
    });
    this.result = ok ? 'Eliminato' : 'Annullato';
  }
}

const meta: Meta<UiConfirmDemo> = {
  title: 'Feedback/ConfirmService',
  component: UiConfirmDemo,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<UiConfirmDemo>;

export const Demo: Story = {};
