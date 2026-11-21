import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiButton } from './ui-button';

const meta: Meta<UiButton> = {
  title: 'Actions/UiButton',
  component: UiButton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    iconPos: { control: 'select', options: ['left', 'right'] },
    type: { control: 'select', options: ['button', 'submit', 'reset'] }
  },
  args: {
    label: 'Salva',
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    fluid: false
  }
};

export default meta;
type Story = StoryObj<UiButton>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', label: 'Annulla' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Elimina' } };
export const Ghost: Story = { args: { variant: 'ghost', label: 'Dettagli' } };
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };
export const WithIcon: Story = { args: { icon: 'pi pi-check', label: 'Conferma' } };
