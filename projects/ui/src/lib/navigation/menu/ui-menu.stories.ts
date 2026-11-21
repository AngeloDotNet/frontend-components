import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiMenu } from './ui-menu';

const meta: Meta<UiMenu> = {
  title: 'Navigazione/UiMenu',
  component: UiMenu,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiMenu] })],
  args: {
    items: [
      { label: 'Dashboard', icon: 'pi pi-home' },
      { label: 'Clienti', icon: 'pi pi-users', items: [{ label: 'Elenco' }, { label: 'Nuovo' }] },
      { separator: true },
      { label: 'Esci', icon: 'pi pi-sign-out', disabled: true }
    ]
  }
};

export default meta;
type Story = StoryObj<UiMenu>;

export const Default: Story = {};
