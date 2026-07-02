import type { Meta, StoryObj } from '@storybook/react';
import { FormularioConDosInputs } from './FormularioConDosInputs';

const meta: Meta<typeof FormularioConDosInputs> = {
  title: 'Molecules/FormularioConDosInputs',
  component: FormularioConDosInputs,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof FormularioConDosInputs>;

/** Formulario con valores por defecto */
export const Default: Story = {};

/** Formulario con etiquetas y placeholders personalizados */
export const Personalizado: Story = {
  args: {
    label: 'Registro de usuario',
    labelText: 'Nombre completo',
    placeholderText: 'Ej. Juan Pérez',
    labelNumber: 'Edad',
    placeholderNumber: 'Ej. 25',
    submitLabel: 'Registrar',
  },
};

/** Formulario con botón personalizado */
export const BotonPersonalizado: Story = {
  args: {
    label: 'Datos del empleado',
    labelText: 'Nombre',
    labelNumber: 'Años de experiencia',
    submitLabel: 'Guardar datos',
  },
};

  /** Formulario con datos */
export const EjemploConDatos: Story = {
  args: {
    label: 'Datos del empleado',
    labelText: 'Nombre',
    valueText: 'Ejemplo 123',
    labelNumber: 'Años de experiencia',
    valueNumber: 123,
    submitLabel: 'Guardar datos',
  },
};
