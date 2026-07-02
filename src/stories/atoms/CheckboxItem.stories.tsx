import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CheckboxItem } from './CheckboxItem';

const meta: Meta<typeof CheckboxItem> = {
  title: 'Atoms/CheckboxItem',
  component: CheckboxItem,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof CheckboxItem>;

const WithState = (args: React.ComponentProps<typeof CheckboxItem>) => {
  const [checked, setChecked] = useState(false);
  return <CheckboxItem {...args} checked={checked} onChange={setChecked} />;
};

export const Default: Story = { render: (args) => <WithState {...args} />, args: { label: 'Acepto' } };
export const Deshabilitado: Story = { args: { label: 'No disponible', checked: false, disabled: true } };
