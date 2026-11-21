import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiInputNumber } from './ui-input-number';

const meta: Meta<UiInputNumber> = {
  title: 'Form/UiInputNumber',
  component: UiInputNumber,
  tags: ['autodocs'],
  args: { label: 'Quantità', min: 0, max: 100, step: 1, showButtons: false }
};

export default meta;
type Story = StoryObj<UiInputNumber>;

export const Default: Story = {};
export const WithButtons: Story = { args: { showButtons: true } };
export const WithSuffix: Story = { args: { label: 'Peso', suffix: ' kg' } };
