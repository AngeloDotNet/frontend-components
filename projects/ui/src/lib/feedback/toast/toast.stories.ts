import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { NotificationService } from './notification.service';
import { UiToaster } from './ui-toaster';

/** Componente di demo: monta il toaster e invia e rimuove notifiche con i bottoni. */
@Component({
  selector: 'ui-toast-demo',
  imports: [UiToaster],
  template: `
    <ui-toaster />
    <button type="button" (click)="ok()">Successo</button>
    <button type="button" (click)="ko()">Errore</button>
    <button type="button" (click)="clear()">Rimuovi tutte</button>
  `
})
class UiToastDemo {
  private readonly notifications = inject(NotificationService);

  ok(): void {
    this.notifications.success('Salvato', 'Le modifiche sono state registrate');
  }

  ko(): void {
    this.notifications.error('Errore di rete', 'Riprova tra qualche secondo');
  }

  clear(): void {
    this.notifications.clear();
  }
}

const meta: Meta<UiToastDemo> = {
  title: 'Feedback/NotificationService',
  component: UiToastDemo,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<UiToastDemo>;

export const Demo: Story = {};
