import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiRadioGroup } from './ui-radio-group';

const meta: Meta<UiRadioGroup> = {
  title: 'Form/UiRadioGroup',
  component: UiRadioGroup,
  tags: ['autodocs'],
  args: {
    label: 'Piano',
    options: [
      { label: 'Base', value: 'base' },
      { label: 'Pro', value: 'pro' },
      { label: 'Team', value: 'team', disabled: true }
    ]
  }
};

export default meta;
type Story = StoryObj<UiRadioGroup>;

export const Default: Story = {};
