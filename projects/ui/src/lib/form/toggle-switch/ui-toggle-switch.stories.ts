import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiToggleSwitch } from './ui-toggle-switch';

const meta: Meta<UiToggleSwitch> = {
  title: 'Form/UiToggleSwitch',
  component: UiToggleSwitch,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] }
  },
  args: { label: 'Notifiche', size: 'md' }
};

export default meta;
type Story = StoryObj<UiToggleSwitch>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'sm' } };
