import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiTextarea } from './ui-textarea';

const meta: Meta<UiTextarea> = {
  title: 'Form/UiTextarea',
  component: UiTextarea,
  tags: ['autodocs'],
  args: { label: 'Note', placeholder: 'Scrivi qui', rows: 3, autoResize: false }
};

export default meta;
type Story = StoryObj<UiTextarea>;

export const Default: Story = {};
export const AutoResize: Story = { args: { autoResize: true } };
