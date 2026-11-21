import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from '../../actions/button/ui-button';
import { UiPageHeader } from './ui-page-header';

const meta: Meta<UiPageHeader> = {
  title: 'Layout/UiPageHeader',
  component: UiPageHeader,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiPageHeader, UiButton] })],
  args: { title: 'Clienti', subtitle: 'Elenco completo dei clienti' }
};

export default meta;
type Story = StoryObj<UiPageHeader>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-page-header [title]="title" [subtitle]="subtitle">
        <ui-button label="Nuovo cliente" />
      </ui-page-header>
    `
  })
};
