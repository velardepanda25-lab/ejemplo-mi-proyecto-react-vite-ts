import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Label } from './Label';

const meta: Meta<typeof Label> = {
  title: 'Atoms/Label',
  component: Label,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    color: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
};
export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = { args: { text: 'Etiqueta' } };
export const ColorTexto: Story = { args: { text: 'Color personalizado', size: 'lg', color: '#a07ed8' } };
export const ConFondo: Story = { args: { text: 'Con fondo pastel', color: '#5a5070', backgroundColor: '#f0e8ff' } };
export const Tamanios: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Label key={s} text={`Tamaño ${s}`} size={s} color="#5a5070" />
      ))}
    </div>
  ),
};
