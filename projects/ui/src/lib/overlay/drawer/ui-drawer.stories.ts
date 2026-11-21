import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from '../../actions/button/ui-button';
import { UiDrawer } from './ui-drawer';

const meta: Meta<UiDrawer> = {
  title: 'Overlay/UiDrawer',
  component: UiDrawer,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiDrawer, UiButton] })],
  argTypes: {
    position: { control: 'select', options: ['left', 'right', 'top', 'bottom', 'full'] }
  },
  args: { header: 'Menu', position: 'right', visible: false, modal: true, closeOnEscape: true, showCloseIcon: true }
};

export default meta;
type Story = StoryObj<UiDrawer>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, open: false },
    template: `
      <ui-button label="Apri drawer" (pressed)="open = true" />
      <ui-drawer [header]="header" [position]="position" [(visible)]="open" [modal]="modal">
        <p>Voci di navigazione o filtri.</p>
        <ui-button label="Chiudi" variant="secondary" (pressed)="open = false" />
      </ui-drawer>
    `
  })
};
