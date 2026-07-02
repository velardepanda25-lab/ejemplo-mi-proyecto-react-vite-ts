import type { Meta, StoryObj } from '@storybook/react';
import { DemoToolbar } from './DemoToolbar';

const meta: Meta<typeof DemoToolbar> = {
  title: 'Organisms/DemoToolbar',
  component: DemoToolbar,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof DemoToolbar>;

export const Default: Story = {};
