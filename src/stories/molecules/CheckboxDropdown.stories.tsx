import React, { useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CheckboxDropdown } from './CheckboxDropdown';

const fetchEjemplo = () =>
  new Promise<{ id: number; text: string }[]>((resolve) =>
    setTimeout(() => resolve([
      { id: 1, text: 'Opción Alfa' },
      { id: 2, text: 'Opción Beta' },
      { id: 3, text: 'Opción Gamma' },
    ]), 500)
  );

const meta: Meta<typeof CheckboxDropdown> = {
  title: 'Molecules/CheckboxDropdown',
  component: CheckboxDropdown,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof CheckboxDropdown>;

export const Default: Story = {
  render: (args) => {
    const fetch = useCallback(fetchEjemplo, []);
    return <CheckboxDropdown {...args} fetchItems={fetch} />;
  },
  args: { label: 'Selecciona opciones aqui', placeholder: 'Abrir listado', checkLabel: 'Acepto 1dsdsdsdsdsdsd23' },
};
