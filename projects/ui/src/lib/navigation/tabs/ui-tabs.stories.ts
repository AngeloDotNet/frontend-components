import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiTabContentDirective, UiTabs } from './ui-tabs';

const meta: Meta<UiTabs> = {
  title: 'Navigazione/UiTabs',
  component: UiTabs,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiTabs, UiTabContentDirective] })],
  args: {
    tabs: [
      { value: 'dati', label: 'Dati', icon: 'pi pi-user' },
      { value: 'indirizzi', label: 'Indirizzi' },
      { value: 'note', label: 'Note', disabled: true }
    ],
    value: 'dati'
  }
};

export default meta;
type Story = StoryObj<UiTabs>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-tabs [tabs]="tabs" [(value)]="value">
        <ng-template uiTabContent="dati"><p>Dati anagrafici.</p></ng-template>
        <ng-template uiTabContent="indirizzi"><p>Indirizzi di fatturazione e spedizione.</p></ng-template>
      </ui-tabs>
    `
  })
};
