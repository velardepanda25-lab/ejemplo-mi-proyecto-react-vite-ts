import React, { useState } from 'react';
import './TextInput.css';

interface TextInputProps {
  /** Texto de la etiqueta visible sobre el input */
  label?: string;
  /** Valor controlado del input */
  value?: string;
  /** Callback llamado con (value: string, error: string) cuando cambia */
  onChange?: (value: string, error: string) => void;
  /** Placeholder del input */
  placeholder?: string;
  /** Deshabilita el input */
  disabled?: boolean;
  /** Longitud máxima permitida (default: 30) */
  maxLength?: number;
  /** ID HTML del input (se genera automáticamente si no se pasa) */
  id?: string;
}

/**
 * Input de texto libre — acepta cualquier carácter, con límite de longitud configurable.
 */
export const TextInput = ({
  label = 'Texto',
  value = '',
  onChange,
  placeholder = '',
  disabled = false,
  maxLength = 30,
  id,
}: TextInputProps) => {
  const [error, setError] = useState('');

  const inputId = id ?? `text-${label.toLowerCase().replace(/\s+/g, '-')}`;

  const validate = (raw: string): string => {
    if (raw.length > maxLength) return `No deben ser más de ${maxLength} caracteres`;
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const errorMsg = validate(raw);
    setError(errorMsg);
    onChange?.(raw, errorMsg);
  };

  const hasError = error.length > 0;

  return (
    <div className="text-input-wrapper">
      <label className="text-input-label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        type="text"
        inputMode="text"
        className={`text-input-field${hasError ? ' has-error' : ''}`}
        value={value ?? ''}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={label}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${inputId}-error` : undefined}
      />
      {hasError && (
        <span id={`${inputId}-error`} className="text-input-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default TextInput;
