import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiProgressBar } from './ui-progress-bar';

const meta: Meta<UiProgressBar> = {
  title: 'Feedback/UiProgressBar',
  component: UiProgressBar,
  tags: ['autodocs'],
  argTypes: {
    mode: { control: 'select', options: ['determinate', 'indeterminate'] },
    value: { control: { type: 'range', min: 0, max: 100 } }
  },
  args: { value: 40, showValue: true, mode: 'determinate' }
};

export default meta;
type Story = StoryObj<UiProgressBar>;

export const Determinate: Story = {};
export const Indeterminate: Story = { args: { mode: 'indeterminate' } };
export const WithoutValue: Story = { args: { showValue: false } };
