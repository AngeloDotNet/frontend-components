import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiMessage } from './ui-message';

const meta: Meta<UiMessage> = {
  title: 'Feedback/UiMessage',
  component: UiMessage,
  tags: ['autodocs'],
  argTypes: {
    severity: { control: 'select', options: ['info', 'success', 'warn', 'error'] }
  },
  args: { severity: 'info', closable: false }
};

export default meta;
type Story = StoryObj<UiMessage>;

export const Info: Story = {
  render: (args) => ({ props: args, template: `<ui-message [severity]="severity" [closable]="closable">Informazione di sistema</ui-message>` })
};
export const Success: Story = {
  args: { severity: 'success' },
  render: (args) => ({ props: args, template: `<ui-message [severity]="severity" [closable]="closable">Salvataggio completato</ui-message>` })
};
export const Error: Story = {
  args: { severity: 'error', closable: true },
  render: (args) => ({ props: args, template: `<ui-message [severity]="severity" [closable]="closable">Operazione non riuscita</ui-message>` })
};
