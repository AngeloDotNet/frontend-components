import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { UiDataView } from './ui-data-view';
import { UiItemDirective } from './ui-item.directive';

interface Member {
  name: string;
  role: string;
}

const members: Member[] = [
  { name: 'Carla', role: 'Designer' },
  { name: 'Anna', role: 'Sviluppatrice' },
  { name: 'Marco', role: 'Project manager' },
  { name: 'Luca', role: 'QA' }
];

const meta: Meta<UiDataView<Member>> = {
  title: 'Data/UiDataView',
  component: UiDataView,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [UiDataView, UiItemDirective] })],
  argTypes: {
    layout: { control: 'select', options: ['list', 'grid'] }
  },
  args: { value: members, layout: 'list', paginator: true, rows: 2, labelField: 'name' }
};

export default meta;
type Story = StoryObj<UiDataView<Member>>;

export const Default: Story = {};
export const Grid: Story = { args: { layout: 'grid' } };
export const CustomItem: Story = {
  render: (args) => ({
    props: { ...args },
    template: `
      <ui-data-view [value]="value" [layout]="layout" [paginator]="paginator" [rows]="rows">
        <ng-template uiItem let-item>
          <div><strong>{{ item.name }}</strong> <span>{{ item.role }}</span></div>
        </ng-template>
      </ui-data-view>
    `
  })
};
