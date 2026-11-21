import type { Meta, StoryObj } from '@storybook/angular-vite';
import { UiSkeleton } from './ui-skeleton';

const meta: Meta<UiSkeleton> = {
  title: 'Feedback/UiSkeleton',
  component: UiSkeleton,
  tags: ['autodocs'],
  argTypes: {
    shape: { control: 'select', options: ['rectangle', 'circle'] },
    animation: { control: 'select', options: ['wave', 'none'] }
  },
  args: { shape: 'rectangle', animation: 'wave', width: '100%', height: '1rem' }
};

export default meta;
type Story = StoryObj<UiSkeleton>;

export const Line: Story = {};
export const Avatar: Story = { args: { shape: 'circle', width: '3rem', height: '3rem' } };
export const NoAnimation: Story = { args: { animation: 'none' } };
