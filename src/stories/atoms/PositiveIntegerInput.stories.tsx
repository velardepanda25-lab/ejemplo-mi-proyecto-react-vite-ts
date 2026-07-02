import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { PositiveIntegerInput } from './PositiveIntegerInput';

const meta: Meta<typeof PositiveIntegerInput> = {
  title: 'Atoms/PositiveIntegerInput',
  component: PositiveIntegerInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof PositiveIntegerInput>;

const WithState = (args: React.ComponentProps<typeof PositiveIntegerInput>) => {
  const [val, setVal] = useState<number | ''>('');
  return <PositiveIntegerInput {...args} value={val} onChange={(v) => setVal(v)} />;
};

export const Default: Story = { render: (args) => <WithState {...args} />, args: { label: 'Edad' } };
export const ConMaximo: Story = { render: (args) => <WithState {...args} />, args: { label: 'Edad', min: 1, max: 120 } };
export const Deshabilitado: Story = { args: { label: 'Edad', value: 25, disabled: true } };
