import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiFormField } from './ui-form-field';

const meta: Meta<UiFormField> = {
  title: 'Form/UiFormField',
  component: UiFormField,
  tags: ['autodocs'],
  args: {
    label: 'Email',
    labelFor: 'email-demo',
    hint: 'Usata per il login',
    error: null
  }
};

export default meta;
type Story = StoryObj<UiFormField>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'Indirizzo email non valido' } };
export const WithoutLabel: Story = { args: { label: undefined } };
