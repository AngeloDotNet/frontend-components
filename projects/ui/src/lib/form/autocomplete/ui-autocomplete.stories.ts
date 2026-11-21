import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiAutocomplete } from './ui-autocomplete';

const cities = [
  { label: 'Milano', id: 1 },
  { label: 'Roma', id: 2 },
  { label: 'Napoli', id: 3 }
];

const meta: Meta<UiAutocomplete> = {
  title: 'Form/UiAutocomplete',
  component: UiAutocomplete,
  tags: ['autodocs'],
  args: { label: 'Città', placeholder: 'Cerca una città', suggestions: cities, optionLabel: 'label', minQueryLength: 1 }
};

export default meta;
type Story = StoryObj<UiAutocomplete>;

export const Default: Story = {};
export const WithDropdown: Story = { args: { dropdown: true } };
