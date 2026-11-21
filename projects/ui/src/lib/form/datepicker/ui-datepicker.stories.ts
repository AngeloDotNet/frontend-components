import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiDatePicker } from './ui-datepicker';

const meta: Meta<UiDatePicker> = {
  title: 'Form/UiDatePicker',
  component: UiDatePicker,
  tags: ['autodocs'],
  argTypes: {
    selectionMode: { control: 'select', options: ['single', 'multiple', 'range'] }
  },
  args: { label: 'Data', placeholder: 'gg/mm/aaaa', dateFormat: 'dd/mm/yy', selectionMode: 'single' }
};

export default meta;
type Story = StoryObj<UiDatePicker>;

export const Default: Story = {};
export const WithTime: Story = { args: { showTime: true, label: 'Appuntamento' } };
export const Range: Story = { args: { selectionMode: 'range', label: 'Periodo' } };
