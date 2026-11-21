import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiSearchBar } from './ui-search-bar';

const meta: Meta<UiSearchBar> = {
  title: 'Composite/UiSearchBar',
  component: UiSearchBar,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiSearchBar] })],
  args: { placeholder: 'Cerca clienti...' }
};

export default meta;
type Story = StoryObj<UiSearchBar>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, onQuery: (q: string) => console.log('queryChange', q) },
    template: `<ui-search-bar [placeholder]="placeholder" (queryChange)="onQuery($event)" />`
  })
};
