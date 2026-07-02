import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { TextInput } from './TextInput';

const meta: Meta<typeof TextInput> = {
  title: 'Atoms/TextInput',
  component: TextInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    maxLength: { control: { type: 'number', min: 1 } },
  },
};
export default meta;
type Story = StoryObj<typeof TextInput>;

const WithState = (args: React.ComponentProps<typeof TextInput>) => {
  const [val, setVal] = useState(args.value ?? '');
  return <TextInput {...args} value={val} onChange={(v) => setVal(v)} />;
};

export const Default: Story = {
  render: (args) => <WithState {...args} />,
  args: { label: 'Tipo Default - Nombre' },
};

export const DefaultConValor: Story = {
  render: (args) => <WithState {...args} />,
  args: { label: 'Tipo Default con valor- Nombre', value: 'valor default'},
};

export const ConPlaceholder: Story = {
  render: (args) => <WithState {...args} />,
  args: { label: 'Apodo:', placeholder: 'Escribe aquí...' },
};

export const LimiteCorto: Story = {
  render: (args) => <WithState {...args} />,
  args: { label: 'Código:', maxLength: 6, placeholder: 'Máx. 6 caracteres' },
};

export const Deshabilitado: Story = {
  args: { label: 'Nombre:', value: 'No editable', disabled: true },
};
