import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiButton } from '../../actions/button/ui-button';
import { UiEmptyState } from './ui-empty-state';

const meta: Meta<UiEmptyState> = {
  title: 'Composite/UiEmptyState',
  component: UiEmptyState,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiEmptyState, UiButton] })],
  args: { title: 'Nessun cliente', description: 'Crea il primo cliente per iniziare.', icon: 'pi pi-users' }
};

export default meta;
type Story = StoryObj<UiEmptyState>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-empty-state [title]="title" [description]="description" [icon]="icon">
        <ui-button label="Nuovo cliente" />
      </ui-empty-state>
    `
  })
};

export const WithoutIcon: Story = {
  args: { icon: undefined, description: undefined },
  render: (args) => ({
    props: { ...args },
    template: `<ui-empty-state [title]="title" />`
  })
};
