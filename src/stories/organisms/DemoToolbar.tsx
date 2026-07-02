import React, { useState, useCallback } from 'react';
import { Button } from '../atoms/Button';
import { Label } from '../atoms/Label';
import { PositiveIntegerInput } from '../atoms/PositiveIntegerInput';
import { CheckboxDropdown, DropdownRow } from '../molecules/CheckboxDropdown';

const fetchColores = (): Promise<{ id: number; text: string }[]> =>
  new Promise((resolve) =>
    setTimeout(() => resolve([
      { id: 1, text: 'Rojo' },
      { id: 2, text: 'Azul' },
      { id: 3, text: 'Verde' },
      { id: 4, text: 'Amarillo' },
      { id: 5, text: 'Violeta' },
      { id: 6, text: 'Naranja' },
    ]), 600)
  );

export function DemoToolbar() {
  const [cantidad, setCantidad] = useState<number | ''>('');
  const [cantidadError, setCantidadError] = useState('');
  const [dropRows, setDropRows] = useState<DropdownRow[]>([]);

  const fetchItems = useCallback(fetchColores, []);

  const handleMostrar = () => {
    const inputInfo =
      cantidad === '' ? 'Sin valor ingresado'
      : cantidadError ? `Valor inválido (${cantidadError})`
      : `${cantidad}`;

    const dropInfo =
      dropRows.length === 0
        ? 'La lista aún no ha cargado'
        : dropRows.map((r) => `  • ${r.text}: ${r.checked ? '✅' : '❌'}`).join('\n');

    alert(`🔧 Estado del Toolbar\n\n📌 Cantidad: ${inputInfo}\n\n🎨 Colores:\n${dropInfo}`);
  };

  return (
    <div
      role="toolbar"
      aria-label="Barra de herramientas"
      className="flex items-center gap-6 px-8 h-18 bg-[#1a1a2e] border-b-2 border-[#2a2a4a] shadow-[0_3px_12px_rgba(0,0,0,0.3)] overflow-x-auto flex-nowrap"
    >
      <Label text="Herramientas" size="sm" color="#6060a0" fontFamily="'Nunito', 'Segoe UI', sans-serif" />

      <div className="w-px h-9 bg-[#2e2e5a] shrink-0" aria-hidden="true" />

      {/* Overrides de estilo para PositiveIntegerInput en fondo oscuro */}
      <div className="[&_.positive-integer-input-label]:text-[#a0a0c8] [&_.positive-integer-input-field]:bg-[#12122a] [&_.positive-integer-input-field]:border-[#00e5ff] [&_.positive-integer-input-field]:text-[#e0e0ff] [&_.positive-integer-input-field]:w-28">
        <PositiveIntegerInput
          label="Cantidad"
          value={cantidad}
          max={999}
          placeholder="0"
          onChange={(val, err) => { setCantidad(val); setCantidadError(err); }}
        />
      </div>

      <div className="w-px h-9 bg-[#2e2e5a] shrink-0" aria-hidden="true" />

      <CheckboxDropdown
        label="Colores"
        placeholder="Seleccionar"
        checkLabel="Activo"
        fetchItems={fetchItems}
        onChange={setDropRows}
      />

      <div className="ml-auto shrink-0">
        <Button primary size="medium" label="Mostrar valores" onClick={handleMostrar} />
      </div>
    </div>
  );
}

export default DemoToolbar;
