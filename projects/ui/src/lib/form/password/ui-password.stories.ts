import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiPassword } from './ui-password';

const meta: Meta<UiPassword> = {
  title: 'Form/UiPassword',
  component: UiPassword,
  tags: ['autodocs'],
  args: { label: 'Password', placeholder: 'Almeno 8 caratteri', showStrength: false }
};

export default meta;
type Story = StoryObj<UiPassword>;

export const Default: Story = {};
export const WithStrength: Story = { args: { showStrength: true } };
