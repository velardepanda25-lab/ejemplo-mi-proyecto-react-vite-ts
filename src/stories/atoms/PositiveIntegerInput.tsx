import React, { useState } from 'react';
import './PositiveIntegerInput.css';

interface PositiveIntegerInputProps {
  /** Texto de la etiqueta visible sobre el input */
  label?: string;
  /** Valor controlado del input (número o cadena vacía) */
  value?: number | '';
  /** Callback llamado con (value: number | '', error: string) cuando cambia */
  onChange?: (value: number | '', error: string) => void;
  /** Placeholder del input */
  placeholder?: string;
  /** Deshabilita el input */
  disabled?: boolean;
  /** Valor mínimo permitido (default: 1) */
  min?: number;
  /** Valor máximo permitido (opcional) */
  max?: number;
  /** ID HTML del input (se genera automáticamente si no se pasa) */
  id?: string;
}

/**
 * Input numérico que solo acepta enteros positivos (≥ 1).
 */
export const PositiveIntegerInput = ({
  label = 'Edad',
  value,
  onChange,
  placeholder = '',
  disabled = false,
  min = 1,
  max,
  id,
}: PositiveIntegerInputProps) => {
  const [error, setError] = useState('');

  const inputId = id ?? `positive-integer-${label.toLowerCase().replace(/\s+/g, '-')}`;

  const validate = (raw: string): string => {
    if (raw === '') return '';
    const num = Number(raw);
    if (!Number.isInteger(num)) return 'Solo se permiten números enteros.';
    if (num < min) return `El valor mínimo permitido es ${min}.`;
    if (max !== undefined && num > max) return `El valor máximo permitido es ${max}.`;
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw !== '' && !/^\d+$/.test(raw)) return;
    const errorMsg = validate(raw);
    setError(errorMsg);
    onChange?.(raw === '' ? '' : Number(raw), errorMsg);
  };

  const hasError = error.length > 0;

  return (
    <div className="positive-integer-input-wrapper">
      <label className="positive-integer-input-label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        type="number"
        inputMode="numeric"
        pattern="\d*"
        className={`positive-integer-input-field${hasError ? ' has-error' : ''}`}
        value={value ?? ''}
        onChange={handleChange}
        placeholder={placeholder || `Ej. ${min}`}
        disabled={disabled}
        min={min}
        max={max}
        aria-label={label}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${inputId}-error` : undefined}
      />
      {hasError && (
        <span id={`${inputId}-error`} className="positive-integer-input-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default PositiveIntegerInput;
