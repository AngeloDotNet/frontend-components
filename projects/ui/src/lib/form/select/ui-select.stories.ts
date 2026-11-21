import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiSelect } from './ui-select';

const meta: Meta<UiSelect> = {
  title: 'Form/UiSelect',
  component: UiSelect,
  tags: ['autodocs'],
  args: {
    label: 'Città',
    placeholder: 'Scegli una città',
    showClear: false,
    options: [
      { label: 'Milano', value: 'mi' },
      { label: 'Roma', value: 'rm' },
      { label: 'Napoli', value: 'na' }
    ]
  }
};

export default meta;
type Story = StoryObj<UiSelect>;

export const Default: Story = {};
export const Clearable: Story = { args: { showClear: true } };
