import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiFileUpload } from './ui-file-upload';

const meta: Meta<UiFileUpload> = {
  title: 'Form/UiFileUpload',
  component: UiFileUpload,
  tags: ['autodocs'],
  args: { label: 'Allegati', accept: 'application/pdf', multiple: true, chooseLabel: 'Scegli PDF' }
};

export default meta;
type Story = StoryObj<UiFileUpload>;

export const Default: Story = {};
export const Single: Story = { args: { multiple: false, label: 'Documento' } };
export const WithLimit: Story = { args: { fileLimit: 2, maxFileSize: 1000000 } };
