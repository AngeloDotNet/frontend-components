import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiCheckbox } from './ui-checkbox';

const meta: Meta<UiCheckbox> = {
  title: 'Form/UiCheckbox',
  component: UiCheckbox,
  tags: ['autodocs'],
  args: { label: 'Accetto i termini' }
};

export default meta;
type Story = StoryObj<UiCheckbox>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'Obbligatorio per procedere' } };
