import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiCellDirective } from './ui-cell.directive';
import { UiTable } from './ui-table';
import { UiColumn } from './ui-table.model';

interface Person {
  id: number;
  name: string;
  city: string;
  age: number;
  active: boolean;
}

const people: Person[] = [
  { id: 1, name: 'Carla', city: 'Milano', age: 34, active: true },
  { id: 2, name: 'Anna', city: 'Roma', age: 28, active: false },
  { id: 3, name: 'Marco', city: 'Napoli', age: 45, active: true },
  { id: 4, name: 'Luca', city: 'Torino', age: 39, active: true },
  { id: 5, name: 'Sara', city: 'Bologna', age: 31, active: false }
];

const columns: UiColumn<Person>[] = [
  { id: 'name', header: 'Nome', field: 'name', sortable: true },
  { id: 'city', header: 'Città', field: 'city', sortable: true },
  { id: 'age', header: 'Età', field: 'age', sortable: true, align: 'right', format: (v) => `${v} anni` }
];

const meta: Meta<UiTable<Person>> = {
  title: 'Data/UiTable',
  component: UiTable,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiTable, UiCellDirective] })],
  argTypes: {
    selectionMode: { control: 'select', options: [null, 'single', 'multiple'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] }
  },
  args: {
    columns,
    value: people,
    paginator: true,
    rows: 3,
    rowsPerPageOptions: [3, 5],
    stripedRows: true,
    size: 'md'
  }
};

export default meta;
type Story = StoryObj<UiTable<Person>>;

export const Default: Story = {};

export const WithSelection: Story = { args: { selectionMode: 'multiple' } };

export const CustomCell: Story = {
  render: (args) => ({
    props: { ...args, columns: [...columns, { id: 'status', header: 'Stato' }] },
    template: `
      <ui-table [columns]="columns" [value]="value" [paginator]="paginator" [rows]="rows">
        <ng-template uiCell="status" let-row>
          <span [style.color]="row.active ? 'green' : 'gray'">{{ row.active ? 'Attivo' : 'Inattivo' }}</span>
        </ng-template>
      </ui-table>
    `
  })
};

export const Lazy: Story = {
  args: { lazy: true, totalRecords: 120, value: people.slice(0, 3) }
};

export const Exportable: Story = { args: { exportable: true } };
