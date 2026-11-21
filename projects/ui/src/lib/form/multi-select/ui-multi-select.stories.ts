import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiMultiSelect } from './ui-multi-select';

const meta: Meta<UiMultiSelect> = {
  title: 'Form/UiMultiSelect',
  component: UiMultiSelect,
  tags: ['autodocs'],
  argTypes: {
    display: { control: 'select', options: ['comma', 'chip'] }
  },
  args: {
    label: 'Interessi',
    placeholder: 'Scegli',
    display: 'comma',
    filter: false,
    options: [
      { label: 'Sport', value: 'sport' },
      { label: 'Musica', value: 'music' },
      { label: 'Arte', value: 'art' }
    ]
  }
};

export default meta;
type Story = StoryObj<UiMultiSelect>;

export const Default: Story = {};
export const WithFilter: Story = { args: { filter: true } };
export const Chips: Story = { args: { display: 'chip' } };
