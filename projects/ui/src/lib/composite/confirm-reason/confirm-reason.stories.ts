import { Component, inject, signal } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from '../../actions/button/ui-button';
import { ConfirmReasonService } from './confirm-reason.service';

@Component({
  selector: 'ui-confirm-reason-demo',
  imports: [UiButton],
  template: `
    <ui-button label="Elimina cliente" variant="danger" (pressed)="ask()" />
    <p class="ui-confirm-reason-demo__result">{{ result() }}</p>
  `
})
class ConfirmReasonDemo {
  private readonly confirm = inject(ConfirmReasonService);
  readonly result = signal('');

  async ask(): Promise<void> {
    const res = await this.confirm.ask({
      message: 'Eliminare il cliente? L\'operazione non è reversibile.',
      header: 'Elimina cliente',
      acceptLabel: 'Elimina',
      danger: true,
      reasonLabel: 'Motivo',
      reasonRequired: true
    });
    this.result.set(res.confirmed ? `Confermato. Motivo: ${res.reason}` : 'Annullato');
  }
}

const meta: Meta<ConfirmReasonDemo> = {
  title: 'Composite/ConfirmReason',
  component: ConfirmReasonDemo,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [ConfirmReasonDemo] })]
};

export default meta;
type Story = StoryObj<ConfirmReasonDemo>;

export const Default: Story = {};
