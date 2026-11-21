import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiInputText } from './ui-input-text';

const meta: Meta<UiInputText> = {
  title: 'Form/UiInputText',
  component: UiInputText,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'url', 'tel', 'password'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] }
  },
  args: { label: 'Nome', placeholder: 'Mario Rossi', size: 'md', type: 'text' }
};

export default meta;
type Story = StoryObj<UiInputText>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'Nome e cognome' } };
export const Email: Story = { args: { label: 'Email', type: 'email', placeholder: 'nome@dominio.it' } };
