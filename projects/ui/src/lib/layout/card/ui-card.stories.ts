import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiCard } from './ui-card';

const meta: Meta<UiCard> = {
  title: 'Layout/UiCard',
  component: UiCard,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiCard] })],
  args: { header: 'Riepilogo', subheader: 'Ultimo mese' }
};

export default meta;
type Story = StoryObj<UiCard>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `<ui-card [header]="header" [subheader]="subheader"><p>Ordini evasi: 128.</p></ui-card>`
  })
};
