import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiPaginator } from './ui-paginator';

const meta: Meta<UiPaginator> = {
  title: 'Data/UiPaginator',
  component: UiPaginator,
  tags: ['autodocs'],
  args: { totalRecords: 120, rows: 10, rowsPerPageOptions: [10, 20, 50], showCurrentPageReport: false }
};

export default meta;
type Story = StoryObj<UiPaginator>;

export const Default: Story = {};
export const WithReport: Story = { args: { showCurrentPageReport: true } };
