import React from 'react';

type LabelSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface LabelProps {
  /** Texto a mostrar */
  text?: string;
  /** Tamaño: preset (xs | sm | md | lg | xl) o valor CSS directo ('1.1rem', '14px') */
  size?: LabelSize | string;
  /** Familia tipográfica (opcional) */
  fontFamily?: string;
  /** Color del texto (cualquier valor CSS válido) */
  color?: string;
  /** Color de fondo (opcional; agrega padding automáticamente) */
  backgroundColor?: string;
  /** Si se pasa, renderiza un <label htmlFor="..."> semántico */
  htmlFor?: string;
}

const SIZE_MAP: Record<LabelSize, string> = {
  xs: '0.72rem',
  sm: '0.85rem',
  md: '1rem',
  lg: '1.2rem',
  xl: '1.5rem',
};

const PRESET_SIZES = new Set<string>(['xs', 'sm', 'md', 'lg', 'xl']);

/** Átomo Label — texto con tipografía, color y fondo configurables. */
export const Label = ({
  text = 'Etiqueta',
  size = 'md',
  fontFamily,
  color,
  backgroundColor,
  htmlFor,
}: LabelProps) => {
  const fontSize = PRESET_SIZES.has(size)
    ? SIZE_MAP[size as LabelSize]
    : size;

  const base = 'inline-block font-semibold leading-snug rounded';
  const padding = backgroundColor ? 'py-0.5 px-2.5' : 'py-0.5';

  const style: React.CSSProperties = {
    fontSize,
    ...(fontFamily && { fontFamily }),
    ...(color && { color }),
    ...(backgroundColor && { backgroundColor }),
  };

  return htmlFor ? (
    <label className={`${base} ${padding}`} htmlFor={htmlFor} style={style}>
      {text}
    </label>
  ) : (
    <span className={`${base} ${padding}`} style={style}>
      {text}
    </span>
  );
};

export default Label;
