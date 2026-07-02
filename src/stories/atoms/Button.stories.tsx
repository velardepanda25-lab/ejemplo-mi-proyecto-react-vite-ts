import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const PrimaryP: Story = { args: { primary: true, label: 'Button P' } };
export const Secondary: Story = { args: { label: 'Button S' } };
export const Large: Story = { args: { primary: true, size: 'large', label: 'Button L' } };
export const Small: Story = { args: { size: 'small', label: 'Button Sm' } };
