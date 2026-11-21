import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from '../../actions/button/ui-button';
import { UiFieldSchema } from './field-schema';
import { UiFormBuilder } from './ui-form-builder';

const fields: UiFieldSchema[] = [
  { type: 'text', key: 'nome', label: 'Nome', required: true, placeholder: 'Mario Rossi' },
  { type: 'text', key: 'email', label: 'Email', inputType: 'email', required: true },
  { type: 'number', key: 'eta', label: 'Età', min: 18, max: 99 },
  { type: 'password', key: 'password', label: 'Password', required: true, showStrength: true },
  { type: 'select', key: 'ruolo', label: 'Ruolo', options: [{ label: 'Admin', value: 'admin' }, { label: 'Utente', value: 'user' }], initial: 'user' },
  { type: 'radio', key: 'piano', label: 'Piano', options: [{ label: 'Base', value: 'base' }, { label: 'Pro', value: 'pro' }], initial: 'base' },
  { type: 'datepicker', key: 'nascita', label: 'Data di nascita', maxDate: new Date() },
  { type: 'textarea', key: 'note', label: 'Note', rows: 3 },
  { type: 'toggle', key: 'newsletter', label: 'Newsletter' },
  { type: 'checkbox', key: 'privacy', label: 'Accetto l\'informativa privacy', required: true }
];

const meta: Meta<UiFormBuilder> = {
  title: 'Composite/UiFormBuilder',
  component: UiFormBuilder,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiFormBuilder, UiButton] })],
  args: { fields }
};

export default meta;
type Story = StoryObj<UiFormBuilder>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, onSubmit: (value: unknown) => console.log('submitted', value) },
    template: `
      <ui-form-builder [fields]="fields" (submitted)="onSubmit($event)">
        <ui-button label="Salva" type="submit" />
      </ui-form-builder>
    `
  })
};
