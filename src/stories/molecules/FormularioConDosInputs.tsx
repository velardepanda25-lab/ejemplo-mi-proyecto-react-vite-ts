import { useState } from 'react';
import { Label } from '../atoms/Label';
import { TextInput } from '../atoms/TextInput';
import { PositiveIntegerInput } from '../atoms/PositiveIntegerInput';
import { Button } from '../atoms/Button';
import './FormularioConDosInputs.css';

interface FormularioConDosInputsProps {
  /** Título del formulario (opcional) */
  label?: string;
  /** Etiqueta del input de texto */
  labelText?: string;
  /** Placeholder del input de texto */
  placeholderText?: string;
  /** Value del input de texto */
  valueText?: string;
  /** Etiqueta del input numérico */
  labelNumber?: string;
  /** Placeholder del input numérico */
  placeholderNumber?: string;
  /** Value del input numerico */
  valueNumber?: number;
  /** Texto del botón de envío */
  submitLabel?: string;
}

/**
 * Molécula FormularioConDosInputs.
 * Combina un átomo Label como título, un átomo TextInput,
 * un átomo PositiveIntegerInput y un botón de envío.
 */
export const FormularioConDosInputs = ({
  label = 'Formulario',
  labelText = 'Nombre',
  placeholderText = 'Ingrese nombre...',
  valueText = '',
  labelNumber = 'Edad',
  placeholderNumber = 'Ingrese edad...',
  valueNumber = 0,
  submitLabel = 'Enviar',
}: FormularioConDosInputsProps) => {
  const [textValue, setTextValue] = useState(valueText);
  const [numberValue, setNumberValue] = useState<number | ''>(valueNumber);
  const [textError, setTextError] = useState('');
  const [numberError, setNumberError] = useState('');

  const hasErrors = textError.length > 0 || numberError.length > 0;

  const handleSubmit = () => {

    console.log("textError.length: ", textError.length);
    console.log("numberError.length: ", numberError.length);
    console.log("hasError: ", (textError.length > 0 || numberError.length > 0));

    if (hasErrors) {
      alert('Por favor corrige los errores antes de continuar.');
      return;
    }
    if (textValue === '' || numberValue === '') {
      alert('Por favor completa todos los campos.');
      return;
    }
    alert(`📋 Valores del formulario:\n\n${labelText}: ${textValue}\n${labelNumber}: ${numberValue}`);
  };

  return (
    <div className="formulario-wrapper">

      {/* Título del formulario */}
      {label && (
        <div className="formulario-title">
          <Label
            text={label}
            size="md"
            color="#7a6f8a"
            fontFamily="'Nunito', 'Segoe UI', sans-serif"
          />
        </div>
      )}

      {/* Campos */}
      <div className="formulario-fields">
        <TextInput
          label={labelText}
          placeholder={placeholderText}
          value={textValue}
          onChange={(val, err) => {
            setTextValue(val);
            setTextError(err);
          }}
        />

        <PositiveIntegerInput
          label={labelNumber}
          placeholder={placeholderNumber}
          value={numberValue}
          onChange={(val, err) => {
            setNumberValue(val);
            setNumberError(err);
          }}
        />
      </div>

      {/* Botón submit */}
      <button
        type="button"
        className="formulario-submit"
        onClick={handleSubmit}
        disabled={hasErrors}
      >
        {submitLabel}
      </button>
      <Button
        primary={true}
        size={'large'}
        label={submitLabel}
        onClick={handleSubmit}
        backgroundColor={'#28d5c0'}
      />
    </div>
  );
};

export default FormularioConDosInputs;
