import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CheckboxItem } from '../atoms/CheckboxItem';
import { Label } from '../atoms/Label';
import './CheckboxDropdown.css';

export interface DropdownRow {
  id: number | string;
  text: string;
  checked: boolean;
}

interface DropdownItem {
  id: number | string;
  text: string;
}

interface CheckboxDropdownProps {
  /** Etiqueta visible sobre el trigger */
  label?: string;
  /** Texto del botón trigger cuando no hay selección */
  placeholder?: string;
  /** Texto del CheckboxItem en cada fila */
  checkLabel?: string;
  /** Función async: () => Promise<DropdownItem[]> */
  fetchItems?: () => Promise<DropdownItem[]>;
  /** Callback con el array completo al cambiar un check */
  onChange?: (rows: DropdownRow[]) => void;
}

/**
 * Molécula CheckboxDropdown.
 * Cada fila combina un átomo Label + un átomo CheckboxItem.
 * La lista se renderiza en un portal para escapar cualquier overflow de ancestros.
 */
export const CheckboxDropdown = ({
  label = 'Selecciona opciones',
  placeholder = 'Abrir lista',
  checkLabel = 'Acepto',
  fetchItems,
  onChange,
}: CheckboxDropdownProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<DropdownRow[]>([]);
  const [listStyle, setListStyle] = useState<React.CSSProperties>({});

  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fetchItems) return;
    setLoading(true);
    fetchItems()
      .then((items) => setRows(items.map((item) => ({ ...item, checked: false }))))
      .finally(() => setLoading(false));
  }, [fetchItems]);

  const recalcPosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setListStyle({ position: 'fixed', top: rect.bottom + 2, left: rect.left, width: rect.width, zIndex: 9999 });
  };

  const handleToggle = () => {
    if (!open) recalcPosition();
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;
    const update = () => recalcPosition();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update, true); window.removeEventListener('resize', update); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!triggerRef.current?.contains(target) && !listRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const handleCheck = (id: number | string, checked: boolean) => {
    const updated = rows.map((row) => row.id === id ? { ...row, checked } : row);
    setRows(updated);
    onChange?.(updated);
  };

  const checkedCount = rows.filter((r) => r.checked).length;
  const triggerText = checkedCount > 0 ? `${checkedCount} seleccionado${checkedCount > 1 ? 's' : ''}` : placeholder;

  const listPortal = open
    ? createPortal(
        <div ref={listRef} className="cbdrop__list" style={listStyle} role="listbox">
          {loading ? (
            <div className="cbdrop__loading">Cargando…</div>
          ) : rows.length === 0 ? (
            <div className="cbdrop__empty">Sin elementos</div>
          ) : (
            rows.map((row) => (
              <div key={row.id} className="cbdrop__row" role="option">
                <Label text={row.text} size="sm" color="#c0c0e0" />
                <CheckboxItem
                  id={`cbdrop-check-${row.id}`}
                  label={checkLabel}
                  checked={row.checked}
                  onChange={(val) => handleCheck(row.id, val)}
                />
              </div>
            ))
          )}
        </div>,
        document.body
      )
    : null;

  return (
    <div className="cbdrop">
      {label && <Label text={label} size="sm" color="#7a6f8a" fontFamily="'Nunito', 'Segoe UI', sans-serif" />}
      <button ref={triggerRef} type="button" className="cbdrop__trigger" aria-expanded={open} aria-haspopup="listbox" onClick={handleToggle}>
        <span>{triggerText}</span>
        <span className="cbdrop__arrow">▼</span>
      </button>
      {listPortal}
    </div>
  );
};

export default CheckboxDropdown;
