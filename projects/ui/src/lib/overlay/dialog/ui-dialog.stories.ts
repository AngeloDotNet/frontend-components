import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from '../../actions/button/ui-button';
import { UiDialog } from './ui-dialog';

const meta: Meta<UiDialog> = {
  title: 'Overlay/UiDialog',
  component: UiDialog,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiDialog, UiButton] })],
  args: { header: 'Dettagli', width: '30rem', visible: false, modal: true, closable: true }
};

export default meta;
type Story = StoryObj<UiDialog>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, open: false },
    template: `
      <ui-button label="Apri dialog" (pressed)="open = true" />
      <ui-dialog [header]="header" [width]="width" [(visible)]="open" [closable]="closable" [modal]="modal">
        <p>Contenuto del dialog. Chiudi con X, con Esc o con il pulsante qui sotto.</p>
        <ui-button label="Chiudi" variant="secondary" (pressed)="open = false" />
      </ui-dialog>
    `
  })
};
