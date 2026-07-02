import React, { useState, useCallback } from 'react';
import { Button } from './stories/atoms/Button';
import { Label } from './stories/atoms/Label';
import { PositiveIntegerInput } from './stories/atoms/PositiveIntegerInput';
import { CheckboxDropdown, DropdownRow } from './stories/molecules/CheckboxDropdown';
import { DemoToolbar } from './stories/organisms/DemoToolbar';

const fetchFrutas = (): Promise<{ id: number; text: string }[]> =>
  new Promise((resolve) =>
    setTimeout(() => resolve([
      { id: 1, text: 'Manzana' },
      { id: 2, text: 'Plátano' },
      { id: 3, text: 'Naranja' },
      { id: 4, text: 'Mango' },
      { id: 5, text: 'Fresa' },
    ]), 800)
  );

export default function DemoPage() {
  const [edad, setEdad] = useState<number | ''>('');
  const [cantidad, setCantidad] = useState<number | ''>('');
  const [edadError, setEdadError] = useState('');
  const [cantidadError, setCantidadError] = useState('');
  const [dropRows, setDropRows] = useState<DropdownRow[]>([]);
  const fetchItems = useCallback(fetchFrutas, []);

  const handleAceptar = () => {
    if (edadError || cantidadError) { alert('Por favor corrige los errores antes de continuar.'); return; }
    if (edad === '' || cantidad === '') { alert('Por favor completa ambos campos.'); return; }
    alert(`✅ Valores ingresados:\n\nEdad: ${edad}\nCantidad: ${cantidad}`);
  };

  const handleMostrarDrop = () => {
    if (dropRows.length === 0) { alert('La lista aún no ha cargado o está vacía.'); return; }
    const resumen = dropRows.map((r) => `• ${r.text}: ${r.checked ? '✅ Seleccionado' : '❌ No seleccionado'}`).join('\n');
    alert(`📋 Estado de la lista:\n\n${resumen}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7ff] font-sans">

      {/* ── Header ── */}
      <header className="flex items-center justify-between px-8 h-16 bg-gradient-to-r from-[#a07ed8] to-[#c9a8f0] shadow-[0_2px_8px_rgba(120,80,200,0.2)]">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="none" className="w-8 h-8">
            <path d="M10 0h12a10 10 0 0110 10v12a10 10 0 01-10 10H10A10 10 0 010 22V10A10 10 0 0110 0z" fill="#fff" fillOpacity="0.3" />
            <path d="M5.3 10.6l10.4 6v11.1l-10.4-6v-11zm11.4-6.2l9.7 5.5-9.7 5.6V4.4z" fill="#fff" />
            <path d="M27.2 10.6v11.2l-10.5 6V16.5l10.5-6zM15.7 4.4v11L6 10l9.7-5.5z" fill="#ffffffaa" />
          </svg>
          <Label text="Acme — Demo" size="lg" color="#ffffff" fontFamily="'Nunito', sans-serif" />
        </div>
        <nav className="flex gap-2">
          <Button size="small" label="Inicio" onClick={() => {}} />
          <Button size="small" primary label="Documentación" onClick={() => {}} />
        </nav>
      </header>

      {/* ── Organismo Toolbar ── */}
      <DemoToolbar />

      {/* ── Contenido principal ── */}
      <main className="flex-1 flex items-center justify-center p-12">
        <div className="bg-white rounded-2xl p-10 shadow-[0_4px_24px_rgba(160,126,216,0.15)] flex flex-col gap-7 w-full max-w-md">

          <div className="flex flex-col gap-1 text-center">
            <Label text="Registro de datos" size="xl" color="#5a5070" fontFamily="'Nunito', sans-serif" />
            <Label text="Ingresa valores enteros positivos" size="sm" color="#9a8aaa" />
          </div>

          <div className="flex flex-col gap-5">
            <PositiveIntegerInput label="Edad" value={edad} max={120}
              onChange={(val, err) => { setEdad(val); setEdadError(err); }} />
            <PositiveIntegerInput label="Cantidad de productos" value={cantidad}
              onChange={(val, err) => { setCantidad(val); setCantidadError(err); }} />
          </div>

          <div className="flex justify-end">
            <Button primary size="large" label="Aceptar" onClick={handleAceptar} />
          </div>

          <hr className="border-0 border-t border-[#ede8f8]" />

          <Label text="Selección de frutas" size="md" color="#5a5070" fontFamily="'Nunito', sans-serif" />

          <CheckboxDropdown
            label="Lista de frutas disponibles"
            placeholder="Ver frutas"
            checkLabel="Acepto"
            fetchItems={fetchItems}
            onChange={setDropRows}
          />

          <div className="flex justify-end">
            <Button size="large" label="Ver selección" onClick={handleMostrarDrop} />
          </div>
        </div>
      </main>
    </div>
  );
}
