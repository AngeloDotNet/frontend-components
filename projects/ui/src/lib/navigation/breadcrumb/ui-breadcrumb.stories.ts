import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiBreadcrumb } from './ui-breadcrumb';

const meta: Meta<UiBreadcrumb> = {
  title: 'Navigazione/UiBreadcrumb',
  component: UiBreadcrumb,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiBreadcrumb] })],
  args: {
    home: { icon: 'pi pi-home' },
    items: [{ label: 'Clienti' }, { label: 'Mario Rossi' }, { label: 'Ordini' }]
  }
};

export default meta;
type Story = StoryObj<UiBreadcrumb>;

export const Default: Story = {};
