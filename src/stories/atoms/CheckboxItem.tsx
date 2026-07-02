import React from 'react';
import './CheckboxItem.css';

interface CheckboxItemProps {
  /** Texto de la etiqueta del checkbox */
  label?: string;
  /** Estado controlado: true = marcado */
  checked?: boolean;
  /** Callback llamado con el nuevo booleano al cambiar */
  onChange?: (checked: boolean) => void;
  /** Deshabilita el checkbox */
  disabled?: boolean;
  /** ID HTML del input (se genera automáticamente si no se pasa) */
  id?: string;
}

/**
 * Checkbox accesible con estilos eléctricos.
 * Retorna un booleano via `onChange(checked)`.
 */
export const CheckboxItem = ({
  label = 'Acepto',
  checked = false,
  onChange,
  disabled = false,
  id,
}: CheckboxItemProps) => {
  const inputId = id ?? `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.checked);
  };

  return (
    <label className="checkbox-item" htmlFor={inputId}>
      <input
        id={inputId}
        type="checkbox"
        className="checkbox-item__input"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        aria-label={label}
      />
      <span className="checkbox-item__box" />
      <span className="checkbox-item__label">{label}</span>
    </label>
  );
};

export default CheckboxItem;
