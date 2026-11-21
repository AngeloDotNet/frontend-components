import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiTree } from './ui-tree';
import { UiTreeNode } from './ui-tree.model';

const nodes: UiTreeNode<{ code: string }>[] = [
  {
    key: 'it',
    label: 'Italia',
    data: { code: 'IT' },
    children: [
      {
        key: 'lo',
        label: 'Lombardia',
        data: { code: 'LO' },
        children: [{ key: 'mi', label: 'Milano', data: { code: 'MI' }, leaf: true }]
      },
      { key: 'la', label: 'Lazio', data: { code: 'LA' }, leaf: true }
    ]
  },
  { key: 'fr', label: 'Francia', data: { code: 'FR' }, leaf: true }
];

const meta: Meta<UiTree<{ code: string }>> = {
  title: 'Data/UiTree',
  component: UiTree,
  tags: ['autodocs'],
  argTypes: {
    selectionMode: { control: 'select', options: [null, 'single', 'multiple', 'checkbox'] }
  },
  args: { value: nodes, selectionMode: 'single', filter: false }
};

export default meta;
type Story = StoryObj<UiTree<{ code: string }>>;

export const Default: Story = {};
export const MultipleSelection: Story = { args: { selectionMode: 'multiple' } };
export const CheckboxSelection: Story = { args: { selectionMode: 'checkbox' } };
export const WithFilter: Story = { args: { filter: true } };
